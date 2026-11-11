import { createServer } from "node:http";
import { readFile, mkdir, stat, writeFile, rename } from "node:fs/promises";
import { extname, resolve, sep, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";

const root = fileURLToPath(new URL("./", import.meta.url));
const publicRoot = resolve(root, "public");
const upstreamOrigin = "https://shopify.supply";

async function loadDotEnv() {
  try {
    const contents = await readFile(resolve(root, ".env"), "utf8");
    for (const line of contents.split(/\r?\n/)) {
      const match = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (!match || process.env[match[1]] !== undefined) continue;
      let value = match[2].trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
      else value = value.replace(/\s+#.*$/, "");
      process.env[match[1]] = value;
    }
  } catch (error) { if (error?.code !== "ENOENT") throw error; }
}
await loadDotEnv();

const port = Number(process.env.PORT || 4173);
const productsPath = resolve(root, "data/products.json");
const adminPagePath = resolve(publicRoot, "admin/products.html");
const MAX_PRODUCT_IMAGE_BYTES = 8 * 1024 * 1024;
const isProduction = process.env.NODE_ENV === "production";
const supabaseUrl = process.env.SUPABASE_URL || "";
const supabasePublishableKey = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || "";
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const productImageBucket = process.env.SUPABASE_STORAGE_BUCKET || "c4c-products";
const authCallbackUrl = process.env.AUTH_CALLBACK_URL || (!isProduction ? `http://localhost:${port}/auth/callback` : "");
const bootstrapAdmins = new Set((process.env.SUPABASE_ADMIN_EMAILS || "").split(",").map((email) => email.trim().toLowerCase()).filter(Boolean));
let serviceClient;
const mime = {
  ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".html": "text/html; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp", ".avif": "image/avif", ".woff2": "font/woff2",
  ".woff": "font/woff", ".ttf": "font/ttf", ".glb": "model/gltf-binary", ".gltf": "model/gltf+json", ".bin": "application/octet-stream",
  ".wasm": "application/wasm", ".ktx2": "image/ktx2", ".hdr": "image/vnd.radiance",
};

function diskPath(urlPath) {
  const [pathname] = urlPath.split("?");
  const relative = pathname.replace(/^\/(?:__shopify|__external)\//, "");
  return resolve(publicRoot, urlPath.startsWith("/__external/") ? "__external" : "__shopify", relative);
}

function rewriteAssetOrigins(text) {
  return text
    .replaceAll("https://cdn.shopify.com/", `http://localhost:${port}/__shopify/`)
    .replaceAll("https://cdnjs.cloudflare.com/", `http://localhost:${port}/__external/cdnjs.cloudflare.com/`)
    .replaceAll("https://unpkg.com/", `http://localhost:${port}/__external/unpkg.com/`);
}

function parseCookies(request) {
  return (request.headers.cookie || "").split(";").flatMap((entry) => {
    const separator = entry.indexOf("=");
    if (separator < 0) return [];
    const name = entry.slice(0, separator).trim();
    if (!name) return [];
    try { return [{ name, value: decodeURIComponent(entry.slice(separator + 1).trim()) }]; }
    catch { return []; }
  });
}

function appendSetCookie(response, cookie) {
  const current = response.getHeader("set-cookie");
  response.setHeader("set-cookie", [...(Array.isArray(current) ? current : current ? [current] : []), cookie]);
}

function serializeCookie(name, value, options = {}) {
  const parts = [`${name}=${encodeURIComponent(value)}`, `Path=${options.path || "/"}`];
  if (options.maxAge !== undefined) parts.push(`Max-Age=${Math.floor(options.maxAge)}`);
  if (options.domain) parts.push(`Domain=${options.domain}`);
  if (options.httpOnly !== false) parts.push("HttpOnly");
  if (options.secure || isProduction) parts.push("Secure");
  if (options.sameSite) parts.push(`SameSite=${String(options.sameSite).replace(/^./, (c) => c.toUpperCase())}`);
  if (options.expires instanceof Date) parts.push(`Expires=${options.expires.toUTCString()}`);
  return parts.join("; ");
}

function supabaseConfigured() {
  return Boolean(supabaseUrl && supabasePublishableKey && supabaseSecretKey && authCallbackUrl);
}

function authConfigured() {
  return supabaseConfigured();
}

function createRequestSupabase(request, response) {
  if (!supabaseUrl || !supabasePublishableKey) throw new Error("ตั้งค่า SUPABASE_URL และ SUPABASE_PUBLISHABLE_KEY ก่อน");
  return createServerClient(supabaseUrl, supabasePublishableKey, {
    auth: { flowType: "pkce", autoRefreshToken: false, detectSessionInUrl: false, persistSession: true },
    cookieOptions: { path: "/", httpOnly: true, sameSite: "lax", secure: isProduction },
    cookies: {
      getAll: () => parseCookies(request),
      setAll: (cookies, headers) => {
        for (const cookie of cookies) appendSetCookie(response, serializeCookie(cookie.name, cookie.value, cookie.options));
        for (const [name, value] of Object.entries(headers)) response.setHeader(name, value);
      },
    },
  });
}

function getServiceClient() {
  if (!supabaseUrl || !supabaseSecretKey) throw new Error("ตั้งค่า SUPABASE_URL และ SUPABASE_SECRET_KEY ก่อน");
  serviceClient ||= createClient(supabaseUrl, supabaseSecretKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  return serviceClient;
}

async function currentAuthUser(request, response) {
  if (!supabaseConfigured()) {
    if (!isProduction && ["::1", "127.0.0.1", "::ffff:127.0.0.1"].includes(request.socket.remoteAddress || "")) {
      return { sub: "local-development", email: "local@localhost", name: "Local development", role: "admin", picture: "" };
    }
    return null;
  }
  const supabase = createRequestSupabase(request, response);
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return null;
  const { data: profile, error: profileError } = await getServiceClient().from("user_roles").select("role, display_name, picture_url, email").eq("user_id", user.id).maybeSingle();
  if (profileError) throw profileError;
  return {
    sub: user.id,
    email: user.email || profile?.email || "",
    name: profile?.display_name || user.user_metadata?.full_name || user.user_metadata?.name || user.email || "ผู้ใช้",
    picture: profile?.picture_url || user.user_metadata?.avatar_url || "",
    role: profile?.role === "admin" ? "admin" : "user",
  };
}

async function hasAdminAccess(request, response) {
  return (await currentAuthUser(request, response))?.role === "admin";
}

function sendHtml(response, status, html) {
  response.writeHead(status, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store, max-age=0", "content-length": Buffer.byteLength(html) });
  response.end(html);
}

function authErrorPage(message, status = 400) {
  return `<!doctype html><html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>เข้าสู่ระบบไม่สำเร็จ | C4C Store</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#090909;color:#f2f0e8;font:16px/1.6 system-ui,sans-serif"><main style="max-width:520px;padding:32px;text-align:center"><h1>เข้าสู่ระบบไม่สำเร็จ</h1><p>${String(message).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character])}</p><a style="color:#fc44a1" href="/account">กลับไปหน้าบัญชี</a></main></body></html>`;
}

async function readProductConfig() {
  if (supabaseConfigured()) {
    const admin = getServiceClient();
    const { data, error } = await admin.from("store_settings").select("value").eq("key", "products").maybeSingle();
    if (error) throw error;
    if (data?.value) return data.value;
    const initialConfig = JSON.parse(await readFile(productsPath, "utf8"));
    const { error: seedError } = await admin.from("store_settings").upsert({ key: "products", value: initialConfig }, { onConflict: "key" });
    if (seedError) throw seedError;
    return initialConfig;
  }
  return JSON.parse(await readFile(productsPath, "utf8"));
}

function validateProductConfig(data) {
  if (!data || !Array.isArray(data.products) || data.products.length > 60) throw new Error("Expected up to 60 products.");
  const handles = new Set();
  const products = data.products.map((product) => {
    const handle = String(product.handle || "").trim().toLowerCase();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(handle)) throw new Error(`Invalid product handle: ${handle}`);
    if (handles.has(handle)) throw new Error(`Duplicate product handle: ${handle}`);
    handles.add(handle);
    const price = Number(product.price);
    if (!Number.isFinite(price) || price < 0 || price > 10000000) throw new Error(`Invalid price for ${handle}`);
    const currency = String(product.currency || data.currency || "THB").toUpperCase();
    if (!/^[A-Z]{3}$/.test(currency)) throw new Error(`Invalid currency for ${handle}`);
    const images = (Array.isArray(product.images) ? product.images : []).slice(0, 12).map((image) => {
      const url = String(image.url || "").trim();
      if (!isAllowedProductImageUrl(url)) throw new Error(`Images must use a local /c4c/ or configured Supabase Storage path (${handle}).`);
      return { url, alt: String(image.alt || "").slice(0, 180) };
    });
    if (!images.length) throw new Error(`Add at least one image to ${handle}.`);
    const configurableImage = (image, fallback, label) => {
      const value = image || fallback;
      const url = String(value?.url || "").trim();
      if (!isAllowedProductImageUrl(url)) throw new Error(`${label} must use a local /c4c/ or configured Supabase Storage path (${handle}).`);
      return { url, alt: String(value.alt || product.name || "").slice(0, 180) };
    };
    return {
      handle,
      name: String(product.name || "").trim().slice(0, 160),
      description: String(product.description || "").trim().slice(0, 4000),
      price,
      currency,
      color: String(product.color || "").trim().slice(0, 60),
      sku: String(product.sku || "").trim().slice(0, 80),
      available: Boolean(product.available),
      visible: Boolean(product.visible),
      featured: Boolean(product.featured),
      frameImage: configurableImage(product.frameImage, images[0], "Frame image"),
      sideImage: configurableImage(product.sideImage, images[0], "Side image"),
      sizes: [...new Set((Array.isArray(product.sizes) ? product.sizes : []).map((size) => String(size).trim()).filter(Boolean))].slice(0, 20),
      images,
      details: {
        material: String(product.details?.material || "").slice(0, 300),
        fit: String(product.details?.fit || "").slice(0, 300),
        care: String(product.details?.care || "").slice(0, 500),
      },
    };
  });
  if (products.some((product) => !product.name)) throw new Error("Every product needs a name.");
  return { schemaVersion: 1, currency: String(data.currency || "THB").toUpperCase(), products };
}

async function saveProductConfig(data) {
  const config = validateProductConfig(data);
  if (supabaseConfigured()) {
    const { error } = await getServiceClient().from("store_settings").upsert({ key: "products", value: config }, { onConflict: "key" });
    if (error) throw error;
    return config;
  }
  const temporaryPath = `${productsPath}.${randomUUID()}.tmp`;
  await writeFile(temporaryPath, `${JSON.stringify(config, null, 2)}\n`, "utf8");
  await rename(temporaryPath, productsPath);
  return config;
}

function isAllowedProductImageUrl(value) {
  const url = String(value || "").trim();
  if (url.startsWith("/c4c/")) return true;
  if (!supabaseUrl) return false;
  try {
    const candidate = new URL(url);
    const project = new URL(supabaseUrl);
    return candidate.origin === project.origin && candidate.pathname.startsWith(`/storage/v1/object/public/${productImageBucket}/`);
  } catch { return false; }
}

function graphProduct(product) {
  const images = product.images.map((item, index) => ({
    id: `c4c-${product.handle}-${index + 1}`,
    url: item.url,
    altText: item.alt || product.name,
    width: 1080,
    height: 1440,
  }));
  const variants = product.sizes.map((size, index) => ({
    id: `gid://c4c/ProductVariant/${product.handle}-${size}`,
    title: size,
    availableForSale: product.available,
    price: { amount: String(product.price), currencyCode: product.currency },
    image: images[0],
    selectedOptions: [{ name: "Size", value: size }],
  }));
  return {
    id: `gid://c4c/Product/${product.handle}`,
    handle: product.handle,
    title: product.name,
    description: product.description,
    descriptionHtml: `<p>${product.description.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\n", "<br>")}</p>`,
    availableForSale: product.available,
    featuredImage: images[0],
    images: { nodes: images },
    media: { nodes: images.map((image) => ({ id: image.id, mediaContentType: "IMAGE", image, alt: image.altText })) },
    options: [{ name: "Size", values: product.sizes }],
    variants: { nodes: variants },
    selectedVariant: variants[0] || null,
    metafields: product.details,
  };
}

function sendJson(response, status, data) {
  const body = JSON.stringify(data);
  response.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store, max-age=0", "content-length": Buffer.byteLength(body) });
  response.end(body);
}

function localNotFoundPage() {
  return `<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ไม่พบหน้านี้ | C4C Store</title><style>
    *{box-sizing:border-box}html,body{margin:0;min-height:100%;font-family:Arial,"Noto Sans Thai",sans-serif}body{min-height:100vh;overflow:hidden;display:grid;place-items:center;text-align:center;color:#090909;background:radial-gradient(75.74% 75.74% at center,#eccEff 0,#da9dff 100%)}
    .page{position:relative;width:100%;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px}.word{position:absolute;top:8%;left:0;width:100%;overflow:hidden;white-space:nowrap;font-size:clamp(92px,18vw,220px);font-weight:900;color:#f2dfff;line-height:.8;pointer-events:none}.character{position:relative;width:min(420px,78vw);height:min(420px,78vw);object-fit:contain;margin-top:20px}.message{position:relative;margin:0 0 18px;font-size:clamp(20px,2.5vw,28px)}.home{position:relative;display:inline-block;padding:15px 32px;border-radius:999px;background:#050505;color:#fff;text-decoration:none;font-size:18px;font-weight:600}.home:hover{background:#ecceff;color:#090909}
  </style></head><body><main class="page"><div class="word" aria-hidden="true">404&nbsp; 404&nbsp; 404&nbsp; 404</div><img class="character" src="/c4c/c4c-error-computer.gif" alt="คอมพิวเตอร์ C4C กำลังเดิน"><h1 class="message">ไม่พบหน้าที่คุณกำลังหา</h1><a class="home" href="/">กลับหน้าแรก</a></main></body></html>`;
}

async function proxyToShopify(request, response, upstreamUrl) {
  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.delete("connection");
  headers.set("origin", upstreamOrigin);
  headers.set("referer", `${upstreamOrigin}${new URL(upstreamUrl).pathname}`);
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  const body = chunks.length ? Buffer.concat(chunks) : undefined;
  const upstream = await fetch(upstreamUrl, {
    method: request.method,
    headers,
    body: ["GET", "HEAD"].includes(request.method || "GET") ? undefined : body,
    redirect: "manual",
  });
  const responseHeaders = new Headers(upstream.headers);
  responseHeaders.delete("content-length");
  responseHeaders.delete("content-encoding");
  responseHeaders.delete("transfer-encoding");
  responseHeaders.set("cache-control", "no-store, max-age=0");
  const location = responseHeaders.get("location");
  if (location) responseHeaders.set("location", location.replaceAll(upstreamOrigin, `http://localhost:${port}`));
  const cookies = upstream.headers.getSetCookie?.().map((cookie) => cookie
    .replace(/;\s*domain=[^;]+/i, "")
    .replace(/;\s*secure(?=;|$)/i, ""));
  const outgoing = Object.fromEntries(responseHeaders);
  if (cookies?.length) outgoing["set-cookie"] = cookies;
  let payload = Buffer.from(await upstream.arrayBuffer());
  const contentType = upstream.headers.get("content-type") || "";
  if (upstream.status === 404 && contentType.includes("text/html")) {
    const notFound = Buffer.from(localNotFoundPage());
    response.writeHead(404, {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store, max-age=0",
      "content-length": notFound.length,
    });
    response.end(request.method === "HEAD" ? undefined : notFound);
    return;
  }
  if (contentType.includes("text/html")) payload = Buffer.from(rewriteAssetOrigins(payload.toString("utf8")));
  response.writeHead(upstream.status, outgoing);
  response.end(request.method === "HEAD" ? undefined : payload);
}

async function handleRequest(request, response) {
  const url = new URL(request.url || "/", `http://localhost:${port}`);
  if (url.pathname === "/health") {
    response.writeHead(200, { "content-type": "text/plain" });
    response.end("ok");
    return;
  }

  if (url.pathname === "/account" && request.method === "GET") {
    sendHtml(response, 200, await readFile(resolve(publicRoot, "account.html"), "utf8"));
    return;
  }

  if (url.pathname === "/account.js" && request.method === "GET") {
    const script = await readFile(resolve(publicRoot, "account.js"));
    response.writeHead(200, { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store, max-age=0", "content-length": script.length });
    response.end(request.method === "HEAD" ? undefined : script);
    return;
  }

  if (url.pathname === "/api/auth/session" && request.method === "GET") {
    const user = await currentAuthUser(request, response);
    sendJson(response, 200, { authenticated: Boolean(user), authConfigured: authConfigured(), user });
    return;
  }

  if (url.pathname === "/api/auth/logout" && request.method === "POST") {
    if (supabaseConfigured()) {
      const supabase = createRequestSupabase(request, response);
      await supabase.auth.signOut();
    }
    sendJson(response, 200, { ok: true });
    return;
  }

  if (url.pathname === "/auth/google" && request.method === "GET") {
    if (!authConfigured()) { sendHtml(response, 503, authErrorPage("ยังไม่ได้ตั้งค่า Supabase Auth บนเซิร์ฟเวอร์", 503)); return; }
    try {
      const supabase = createRequestSupabase(request, response);
      const { data, error } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: authCallbackUrl, queryParams: { prompt: "select_account" } } });
      if (error || !data.url) throw error || new Error("Supabase ไม่สามารถเริ่ม Google login ได้");
      response.writeHead(302, { location: data.url, "cache-control": "private, no-store, max-age=0" });
      response.end();
    } catch (error) {
      console.error("Supabase OAuth start failed:", error);
      sendHtml(response, 503, authErrorPage(error instanceof Error ? error.message : "เริ่มล็อกอินไม่สำเร็จ", 503));
    }
    return;
  }

  if (url.pathname === "/auth/callback" && request.method === "GET") {
    if (!authConfigured()) { sendHtml(response, 503, authErrorPage("ยังไม่ได้ตั้งค่า Supabase Auth บนเซิร์ฟเวอร์", 503)); return; }
    if (url.searchParams.has("error")) { sendHtml(response, 400, authErrorPage(url.searchParams.get("error_description") || "ยกเลิกการเข้าสู่ระบบ Google แล้ว")); return; }
    const code = url.searchParams.get("code");
    if (!code) { sendHtml(response, 400, authErrorPage("ไม่พบรหัสยืนยันตัวตน กรุณาเริ่มล็อกอินใหม่")); return; }
    try {
      const supabase = createRequestSupabase(request, response);
      const { data: exchange, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
      if (exchangeError || !exchange.session) throw exchangeError || new Error("ยืนยันรหัสล็อกอินไม่สำเร็จ");
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user || !user.email || !user.email_confirmed_at) throw userError || new Error("บัญชี Supabase ไม่มีอีเมลที่ยืนยันแล้ว");
      const email = user.email.toLowerCase();
      const admin = getServiceClient();
      const { data: existing, error: roleReadError } = await admin.from("user_roles").select("role, created_at").eq("user_id", user.id).maybeSingle();
      if (roleReadError) throw roleReadError;
      const now = new Date().toISOString();
      const role = bootstrapAdmins.has(email) || existing?.role === "admin" ? "admin" : "user";
      const { error: saveRoleError } = await admin.from("user_roles").upsert({
        user_id: user.id,
        email,
        display_name: user.user_metadata?.full_name || user.user_metadata?.name || email,
        picture_url: user.user_metadata?.avatar_url || "",
        role,
        created_at: existing?.created_at || now,
        last_sign_in_at: now,
      }, { onConflict: "user_id" });
      if (saveRoleError) throw saveRoleError;
      response.writeHead(302, { location: "/account", "cache-control": "private, no-store, max-age=0" });
      response.end();
    } catch (error) {
      console.error("Supabase OAuth callback failed:", error);
      sendHtml(response, 401, authErrorPage(error instanceof Error ? error.message : "ยืนยันตัวตนไม่สำเร็จ"));
    }
    return;
  }

  if (url.pathname === "/admin" || url.pathname === "/admin/products") {
    if (!(await hasAdminAccess(request, response))) { response.writeHead(302, { location: "/account?admin=required", "cache-control": "no-store" }); response.end(); return; }
    const page = await readFile(adminPagePath);
    response.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store, max-age=0", "content-length": page.length });
    response.end(request.method === "HEAD" ? undefined : page);
    return;
  }

  if (url.pathname === "/admin/users" && request.method === "GET") {
    if (!supabaseConfigured()) { sendHtml(response, 503, authErrorPage("ต้องตั้งค่า Supabase ก่อนจัดการ role ผู้ใช้", 503)); return; }
    if (!(await hasAdminAccess(request, response))) { response.writeHead(302, { location: "/account?admin=required", "cache-control": "no-store" }); response.end(); return; }
    sendHtml(response, 200, await readFile(resolve(publicRoot, "admin/users.html"), "utf8"));
    return;
  }

  if (url.pathname === "/admin/products.js" && request.method === "GET") {
    if (!(await hasAdminAccess(request, response))) { response.writeHead(302, { location: "/account?admin=required", "cache-control": "no-store" }); response.end(); return; }
    const script = await readFile(resolve(publicRoot, "admin/products.js"));
    response.writeHead(200, { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store, max-age=0", "content-length": script.length });
    response.end(request.method === "HEAD" ? undefined : script);
    return;
  }

  if (url.pathname === "/admin/users.js" && request.method === "GET") {
    if (!supabaseConfigured()) { sendHtml(response, 503, authErrorPage("ต้องตั้งค่า Supabase ก่อนจัดการ role ผู้ใช้", 503)); return; }
    if (!(await hasAdminAccess(request, response))) { response.writeHead(302, { location: "/account?admin=required", "cache-control": "no-store" }); response.end(); return; }
    const script = await readFile(resolve(publicRoot, "admin/users.js"));
    response.writeHead(200, { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store, max-age=0", "content-length": script.length });
    response.end(request.method === "HEAD" ? undefined : script);
    return;
  }

  if (url.pathname === "/api/products" && request.method === "GET") {
    try { sendJson(response, 200, await readProductConfig()); }
    catch (error) { console.error("Product config read failed:", error); sendJson(response, 500, { error: "อ่าน config สินค้าไม่สำเร็จ" }); }
    return;
  }

  if (url.pathname.startsWith("/api/admin/")) {
    if (url.pathname === "/api/admin/users" && !supabaseConfigured()) { sendJson(response, 503, { error: "ต้องตั้งค่า Supabase ก่อนจัดการ role ผู้ใช้" }); return; }
    if (!(await hasAdminAccess(request, response))) { sendJson(response, 403, { error: "ต้องเข้าสู่ระบบด้วยบัญชีแอดมินก่อน" }); return; }
    if (url.pathname === "/api/admin/products" && request.method === "PUT") {
      try {
        const chunks = [];
        let bytes = 0;
        for await (const chunk of request) { bytes += chunk.length; if (bytes > 1024 * 1024) throw new Error("Config ใหญ่เกิน 1 MB"); chunks.push(chunk); }
        const config = await saveProductConfig(JSON.parse(Buffer.concat(chunks).toString("utf8")));
        sendJson(response, 200, { ok: true, config });
      } catch (error) { sendJson(response, 400, { error: error instanceof Error ? error.message : "บันทึก config ไม่สำเร็จ" }); }
      return;
    }
    if (url.pathname === "/api/admin/upload" && request.method === "POST") {
      try {
        const chunks = [];
        let bytes = 0;
        for await (const chunk of request) { bytes += chunk.length; if (bytes > MAX_PRODUCT_IMAGE_BYTES * 1.5) throw new Error("ไฟล์ใหญ่เกิน 8 MB"); chunks.push(chunk); }
        const payload = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        const allowed = new Map([["image/png", ".png"], ["image/jpeg", ".jpg"], ["image/webp", ".webp"], ["image/avif", ".avif"]]);
        const extension = allowed.get(payload.type);
        if (!extension || typeof payload.data !== "string") throw new Error("รองรับไฟล์ PNG, JPG, WEBP หรือ AVIF เท่านั้น");
        const data = Buffer.from(payload.data, "base64");
        if (!data.length || data.length > MAX_PRODUCT_IMAGE_BYTES) throw new Error("ไฟล์ต้องมีขนาดไม่เกิน 8 MB");
        const originalName = basename(String(payload.name || "image")).replace(/[^a-z0-9._-]/gi, "-").slice(-60);
        const fileName = `${Date.now()}-${randomUUID().slice(0, 8)}-${originalName.replace(/\.[^.]+$/, "")}${extension}`;
        let imageUrl;
        if (supabaseConfigured()) {
          const storage = getServiceClient().storage.from(productImageBucket);
          const { error } = await storage.upload(fileName, data, { contentType: payload.type, cacheControl: "3600", upsert: false });
          if (error) throw error;
          imageUrl = storage.getPublicUrl(fileName).data.publicUrl;
        } else {
          const assetsDir = resolve(publicRoot, "c4c/products");
          await mkdir(assetsDir, { recursive: true });
          await writeFile(resolve(assetsDir, fileName), data, { flag: "wx" });
          imageUrl = `/c4c/products/${fileName}`;
        }
        sendJson(response, 201, { ok: true, image: { url: imageUrl, alt: originalName } });
      } catch (error) { sendJson(response, 400, { error: error instanceof Error ? error.message : "อัปโหลดไม่สำเร็จ" }); }
      return;
    }
    if (url.pathname === "/api/admin/users" && request.method === "GET") {
      const { data, error } = await getServiceClient().from("user_roles").select("user_id, email, display_name, picture_url, role, created_at, last_sign_in_at").order("created_at", { ascending: false });
      if (error) { sendJson(response, 500, { error: "อ่านรายชื่อผู้ใช้จาก Supabase ไม่สำเร็จ" }); return; }
      sendJson(response, 200, { users: data.map(({ user_id, email, display_name, picture_url, role, created_at, last_sign_in_at }) => ({ sub: user_id, email, name: display_name, picture: picture_url, role, createdAt: created_at, lastLoginAt: last_sign_in_at })) });
      return;
    }
    if (url.pathname === "/api/admin/users" && request.method === "PUT") {
      try {
        const chunks = [];
        let bytes = 0;
        for await (const chunk of request) { bytes += chunk.length; if (bytes > 16 * 1024) throw new Error("คำขอใหญ่เกินกำหนด"); chunks.push(chunk); }
        const payload = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        if (typeof payload.sub !== "string" || !["user", "admin"].includes(payload.role)) throw new Error("ข้อมูล role ไม่ถูกต้อง");
        const admin = getServiceClient();
        const { data: target, error: readError } = await admin.from("user_roles").select("user_id, email, role").eq("user_id", payload.sub).maybeSingle();
        if (readError) throw readError;
        if (!target) { sendJson(response, 404, { error: "ไม่พบบัญชีผู้ใช้" }); return; }
        if (bootstrapAdmins.has(target.email) && payload.role !== "admin") throw new Error("บัญชีแอดมินหลักที่กำหนดในเซิร์ฟเวอร์ถอดสิทธิ์จากหน้านี้ไม่ได้");
        if (target.role === "admin" && payload.role === "user") {
          const { data: admins, error: countError } = await admin.from("user_roles").select("user_id").eq("role", "admin");
          if (countError) throw countError;
          if ((admins || []).length <= 1) throw new Error("ต้องมีแอดมินอย่างน้อยหนึ่งบัญชี");
        }
        const { error: updateError } = await admin.from("user_roles").update({ role: payload.role }).eq("user_id", payload.sub);
        if (updateError) throw updateError;
        sendJson(response, 200, { ok: true, user: { sub: target.user_id, email: target.email, role: payload.role } });
      } catch (error) { sendJson(response, 400, { error: error instanceof Error ? error.message : "เปลี่ยนสิทธิ์ไม่สำเร็จ" }); }
      return;
    }
    sendJson(response, 405, { error: "ไม่รองรับคำขอนี้" });
    return;
  }

  if (url.pathname === "/favicon.ico") {
    const data = await readFile(resolve(publicRoot, "favicon.ico"));
    response.writeHead(200, {
      "content-type": "image/x-icon",
      "cache-control": "no-store, max-age=0",
      "content-length": data.length,
    });
    response.end(request.method === "HEAD" ? undefined : data);
    return;
  }

  try {
    if (url.pathname.startsWith("/c4c/")) {
      const file = resolve(publicRoot, url.pathname.slice(1));
      if (!file.startsWith(publicRoot + sep)) throw new Error("Invalid local asset path");
      const data = await readFile(file);
      response.writeHead(200, {
        "content-type": mime[extname(file).toLowerCase()] || "application/octet-stream",
        "cache-control": "no-store",
        "content-length": data.length,
      });
      response.end(request.method === "HEAD" ? undefined : data);
      return;
    }

    const quickViewMatch = url.pathname.match(/^\/api\/products\/([a-z0-9-]+)$/i);
    if (quickViewMatch && request.method === "GET") {
      const config = await readProductConfig();
      const product = config.products.find((item) => item.handle === quickViewMatch[1]);
      if (!product) { sendJson(response, 404, { error: "ไม่พบสินค้า" }); return; }
      sendJson(response, 200, { product: graphProduct(product) });
      return;
    }

    if (url.pathname.startsWith("/__shopify/") || url.pathname.startsWith("/__external/")) {
      let file = diskPath(url.pathname);
      if (!file.startsWith(publicRoot + sep)) throw new Error("Invalid asset path");
      try {
        await stat(file);
      } catch {
        const base = url.pathname.startsWith("/__shopify/") ? "https://cdn.shopify.com/" : "https://";
        const relative = url.pathname.replace(/^\/(?:__shopify|__external)\//, "");
        const upstreamAsset = base + relative + url.search;
        await mkdir(resolve(file, ".."), { recursive: true });
        const asset = await fetch(upstreamAsset);
        if (!asset.ok) {
          response.writeHead(asset.status);
          response.end();
          return;
        }
        const data = Buffer.from(await asset.arrayBuffer());
        await writeFile(file, data);
      }
      const data = await readFile(file);
      response.writeHead(200, {
        "content-type": mime[extname(file).toLowerCase()] || "application/octet-stream",
        "cache-control": "no-store, max-age=0",
        "content-length": data.length,
      });
      response.end(request.method === "HEAD" ? undefined : data);
      return;
    }

    if (url.pathname === "/collections/performance-pack" && request.method === "GET") {
      response.writeHead(308, { location: "/", "cache-control": "no-store" });
      response.end();
      return;
    }

    if (url.pathname === "/" && request.method === "GET") {
      const html = await readFile(resolve(publicRoot, "index.html"));
      response.writeHead(200, {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store, max-age=0",
        "content-length": html.length,
      });
      response.end(html);
      return;
    }

    await proxyToShopify(request, response, new URL(`${url.pathname}${url.search}`, upstreamOrigin));
  } catch (error) {
    console.error("Bundle runner request failed:", error);
    response.writeHead(502, { "content-type": "text/plain; charset=utf-8" });
    response.end("Unable to load the local Shopify Supply bundle or its route data.");
  }
}

createServer((request, response) => {
  handleRequest(request, response).catch((error) => {
    console.error("Request handler failed:", error);
    if (response.headersSent) { response.end(); return; }
    sendJson(response, 500, { error: "เกิดข้อผิดพลาดระหว่างประมวลผลคำขอ" });
  });
}).listen(port, "0.0.0.0", () => {
  console.log(`C4C Store local preview: http://localhost:${port}/`);
});
