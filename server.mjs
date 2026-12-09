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
const storefrontSettingsPath = resolve(root, "data/storefront.json");
const ordersPath = resolve(root, "data/orders.json");
const paymentSlipsPath = resolve(root, "data/payment-slips");
const adminPagePath = resolve(publicRoot, "admin/products.html");
const isProduction = process.env.NODE_ENV === "production";
const supabaseUrl = process.env.SUPABASE_URL || "";
const supabasePublishableKey = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || "";
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const productImageBucket = process.env.SUPABASE_STORAGE_BUCKET || "c4c-products";
const authCallbackUrl = process.env.AUTH_CALLBACK_URL || (!isProduction ? `http://localhost:${port}/auth/callback` : "");
const resendApiKey = (process.env.RESEND_API_KEY || "").trim();
const resendFromEmail = (process.env.RESEND_FROM_EMAIL || "C4C Store <noreply@store.c4c2026.xyz>").trim();
const storeBaseUrl = (process.env.STORE_BASE_URL || "https://store.c4c2026.xyz").trim().replace(/\/+$/, "");
const discordWebhookUrl = (process.env.DISCORD_WEBHOOK_URL || "").trim();
const SUPABASE_FETCH_TIMEOUT_MS = 8000;
const CATALOG_CACHE_TTL_MS = 30000;
const bootstrapAdmins = new Set((process.env.SUPABASE_ADMIN_EMAILS || "").split(",").map((email) => email.trim().toLowerCase()).filter(Boolean));
let serviceClient;
let paymentSlipBucketReady;
let storefrontRealtimeChannel;
let productCatalogCache;
let productCatalogCacheUntil = 0;
let productCatalogRequest;
let storefrontSettingsCache;
let storefrontSettingsCacheUntil = 0;
let storefrontSettingsRequest;
let cachedIndexHtml;
const storefrontEventClients = new Set();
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

function supabaseFetch(input, init = {}) {
  const timeoutSignal = AbortSignal.timeout(SUPABASE_FETCH_TIMEOUT_MS);
  const signal = init.signal ? AbortSignal.any([init.signal, timeoutSignal]) : timeoutSignal;
  return fetch(input, { ...init, signal });
}

function createRequestSupabase(request, response) {
  if (!supabaseUrl || !supabasePublishableKey) throw new Error("ตั้งค่า SUPABASE_URL และ SUPABASE_PUBLISHABLE_KEY ก่อน");
  return createServerClient(supabaseUrl, supabasePublishableKey, {
    global: { fetch: supabaseFetch },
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
  serviceClient ||= createClient(supabaseUrl, supabaseSecretKey, { global: { fetch: supabaseFetch }, auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  return serviceClient;
}

async function ensurePaymentSlipBucket() {
  if (!paymentSlipBucketReady) {
    paymentSlipBucketReady = (async () => {
      const storage = getServiceClient().storage;
      const bucketName = "c4c-payment-slips";
      const { data: buckets, error: listError } = await storage.listBuckets();
      if (listError) throw listError;
      if (buckets?.some((bucket) => bucket.name === bucketName)) return;

      const { error: createError } = await storage.createBucket(bucketName, {
        public: false,
        fileSizeLimit: 8 * 1024 * 1024,
        allowedMimeTypes: ["image/jpeg", "image/png", "image/webp", "image/gif", "image/bmp", "image/heic", "image/heif", "image/avif", "application/pdf"],
      });
      if (createError) {
        const { data: refreshedBuckets, error: refreshError } = await storage.listBuckets();
        if (refreshError || !refreshedBuckets?.some((bucket) => bucket.name === bucketName)) throw createError;
      }
    })().catch((error) => {
      paymentSlipBucketReady = undefined;
      throw error;
    });
  }
  return paymentSlipBucketReady;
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
  if (error) {
    if (error.status === 401 || error.name === "AuthSessionMissingError") return null;
    throw error;
  }
  if (!user) return null;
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

const AUTH_NEXT_COOKIE = "c4c_auth_next";

function isGoogleAuthenticatedUser(user) {
  return Boolean(user && user.sub && user.sub !== "local-development");
}

function sanitizeNextPath(value, fallback = "/account") {
  const raw = String(value || "").trim();
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || /[\x00-\x1f\x7f\\]/.test(raw)) return fallback;
  try {
    const parsed = new URL(raw, "http://c4c.local");
    if (parsed.origin !== "http://c4c.local" || !parsed.pathname.startsWith("/") || parsed.pathname.startsWith("//")) return fallback;
    const decodedPathname = decodeURIComponent(parsed.pathname);
    if (!decodedPathname.startsWith("/") || decodedPathname.startsWith("//") || decodedPathname.includes("\\")) return fallback;
    if (parsed.pathname === "/auth/google" || parsed.pathname === "/auth/callback" || parsed.pathname.startsWith("/api/")) return fallback;
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return fallback;
  }
}

function setAuthNextCookie(response, nextPath) {
  appendSetCookie(response, serializeCookie(AUTH_NEXT_COOKIE, nextPath, { path: "/", maxAge: 600, httpOnly: true, sameSite: "lax", secure: isProduction }));
}

function clearAuthNextCookie(response) {
  appendSetCookie(response, serializeCookie(AUTH_NEXT_COOKIE, "", { path: "/", maxAge: 0, httpOnly: true, sameSite: "lax", secure: isProduction }));
}

function readAuthNextCookie(request) {
  return parseCookies(request).find((cookie) => cookie.name === AUTH_NEXT_COOKIE)?.value || "";
}

function sendHtml(response, status, html) {
  response.writeHead(status, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store, max-age=0", "content-length": Buffer.byteLength(html) });
  response.end(html);
}

function authErrorPage(message, status = 400) {
  return `<!doctype html><html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>เข้าสู่ระบบไม่สำเร็จ | C4C Store</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#090909;color:#f2f0e8;font:16px/1.6 system-ui,sans-serif"><main style="max-width:520px;padding:32px;text-align:center"><h1>เข้าสู่ระบบไม่สำเร็จ</h1><p>${String(message).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character])}</p><p style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap"><a style="color:#fc44a1" href="/account">กลับไปหน้าบัญชี</a><a style="color:#f2f0e8" href="/">กลับหน้าหลัก</a></p></main></body></html>`;
}

function useOptimizedProductImages(config) {
  return {
    ...config,
    products: (config.products || []).map((product) => {
      const sideImage = product.sideImage;
      if (!sideImage?.url || !/^\/c4c\/products\/c4c-tee-side-[a-z-]+\.png$/i.test(sideImage.url)) return product;
      return { ...product, sideImage: { ...sideImage, url: sideImage.url.replace(/\.png$/i, ".webp") } };
    }),
  };
}

async function loadProductConfigFromSource() {
  const normalize = (config) => useOptimizedProductImages({
    ...config,
    sizeSets: Array.isArray(config.sizeSets) ? config.sizeSets : [],
    products: (config.products || []).map((product) => ({ ...product, sizeSetId: product.sizeSetId || "" })),
  });
  if (supabaseConfigured()) {
    const admin = getServiceClient();
    let [productsResult, setsResult, rowsResult] = await Promise.all([
      admin.from("products").select("handle, name, sku, color, price, currency, available, visible, featured, images, frame_image, side_image, sizes, size_set_id, addon, sort_order").order("sort_order"),
      admin.from("product_size_sets").select("id, name, unit, description, material, fit, care, tags, notes, sort_order").order("sort_order"),
      admin.from("product_size_set_rows").select("size_set_id, size, chest, length, price_adjustment, sort_order").order("sort_order"),
    ]);
    if (productsResult.error && ["42703", "PGRST204"].includes(productsResult.error.code) && /addon/i.test(`${productsResult.error.message} ${productsResult.error.details || ""}`)) {
      productsResult = await admin.from("products").select("handle, name, sku, color, price, currency, available, visible, featured, images, frame_image, side_image, sizes, size_set_id, sort_order").order("sort_order");
    }
    if (rowsResult.error && ["42703", "PGRST204"].includes(rowsResult.error.code) && /price_adjustment/i.test(`${rowsResult.error.message} ${rowsResult.error.details || ""}`)) {
      rowsResult = await admin.from("product_size_set_rows").select("size_set_id, size, chest, length, sort_order").order("sort_order");
    }
    const catalogErrors = [productsResult.error, setsResult.error, rowsResult.error].filter(Boolean);
    if (catalogErrors.some((error) => error.code === "42P01" || error.code === "PGRST205")) {
      const { data, error } = await admin.from("store_settings").select("value").eq("key", "products").maybeSingle();
      if (error && error.code !== "42P01" && error.code !== "PGRST205") throw error;
      if (data?.value) return normalize(data.value);
      return normalize(JSON.parse(await readFile(productsPath, "utf8")));
    }
    if (catalogErrors.length) throw catalogErrors[0];
    const rowsBySet = new Map();
    for (const row of rowsResult.data || []) {
      const rows = rowsBySet.get(row.size_set_id) || [];
      rows.push({ size: row.size, chest: row.chest, length: row.length, priceAdjustment: Number(row.price_adjustment || 0) });
      rowsBySet.set(row.size_set_id, rows);
    }
    return normalize({
      schemaVersion: 1,
      currency: productsResult.data?.[0]?.currency || "THB",
      sizeSets: (setsResult.data || []).map((set) => ({ ...set, rows: rowsBySet.get(set.id) || [] })),
      products: (productsResult.data || []).map((product) => ({
        handle: product.handle, name: product.name, sku: product.sku, color: product.color,
        price: Number(product.price), currency: product.currency, available: product.available,
        visible: product.visible, featured: product.featured, images: product.images || [],
        frameImage: product.frame_image || {}, sideImage: product.side_image || {},
        sizes: product.sizes || [], sizeSetId: product.size_set_id || "", addon: product.addon || {},
      })),
    });
  }
  return normalize(JSON.parse(await readFile(productsPath, "utf8")));
}

async function readProductConfig() {
  if (productCatalogCache && Date.now() < productCatalogCacheUntil) return productCatalogCache;
  if (productCatalogRequest) return productCatalogRequest;
  productCatalogRequest = loadProductConfigFromSource();
  try {
    productCatalogCache = await productCatalogRequest;
    productCatalogCacheUntil = Date.now() + CATALOG_CACHE_TTL_MS;
    return productCatalogCache;
  } finally {
    productCatalogRequest = null;
  }
}

function invalidateProductConfigCache() {
  productCatalogCache = undefined;
  productCatalogCacheUntil = 0;
}

function validateProductConfig(data) {
  if (!data || !Array.isArray(data.products) || data.products.length > 60) throw new Error("Expected up to 60 products.");
  const sizeSets = (Array.isArray(data.sizeSets) ? data.sizeSets : []).slice(0, 50).map((set) => {
    const id = String(set.id || "").trim().toLowerCase();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new Error("Invalid size set ID.");
    const rows = (Array.isArray(set.rows) ? set.rows : []).slice(0, 30).map((row) => ({
      size: String(row.size || "").trim().slice(0, 24),
      chest: String(row.chest ?? "").trim().slice(0, 20),
      length: String(row.length ?? "").trim().slice(0, 20),
      priceAdjustment: Number(row.priceAdjustment || 0),
    })).filter((row) => row.size);
    if (rows.some((row) => !Number.isFinite(row.priceAdjustment) || row.priceAdjustment < 0 || row.priceAdjustment > 10000000)) throw new Error(`Invalid size price adjustment in ${set.name || "size set"}.`);
    return {
      id,
      name: String(set.name || "").trim().slice(0, 100),
      unit: set.unit === "ซม." ? "ซม." : "นิ้ว",
      rows,
      description: String(set.description || "").trim().slice(0, 1000),
      material: String(set.material || "").trim().slice(0, 300),
      fit: String(set.fit || "").trim().slice(0, 300),
      care: String(set.care || "").trim().slice(0, 500),
      tags: [...new Set((Array.isArray(set.tags) ? set.tags : []).map((tag) => String(tag).trim().slice(0, 60)).filter(Boolean))].slice(0, 20),
      notes: String(set.notes || "").trim().slice(0, 1000),
    };
  });
  if (new Set(sizeSets.map((set) => set.id)).size !== sizeSets.length) throw new Error("Duplicate size set IDs.");
  if (sizeSets.some((set) => !set.name)) throw new Error("Every size set needs a name.");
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
      if (!isAllowedProductImageUrl(url)) throw new Error(`Images must use /c4c/, HTTPS, or configured Supabase Storage (${handle}).`);
      return { url, alt: String(image.alt || "").slice(0, 180) };
    });
    if (!images.length) throw new Error(`Add at least one image to ${handle}.`);
    const configurableImage = (image, fallback, label) => {
      const value = image || fallback;
      const url = String(value?.url || "").trim();
      if (!isAllowedProductImageUrl(url)) throw new Error(`${label} must use /c4c/, HTTPS, or configured Supabase Storage (${handle}).`);
      return { url, alt: String(value.alt || product.name || "").slice(0, 180) };
    };
    const sizeSetId = String(product.sizeSetId || "").trim();
    const sizeSet = sizeSets.find((set) => set.id === sizeSetId);
    if (sizeSetId && !sizeSet) throw new Error(`Unknown size set for ${handle}.`);
    const addonInput = product.addon && typeof product.addon === "object" ? product.addon : {};
    const addonPrice = Number(addonInput.price || 0);
    if (!Number.isFinite(addonPrice) || addonPrice < 0 || addonPrice > 10000000) throw new Error(`Invalid add-on price for ${handle}`);
    const addonImage = String(addonInput.image || "/c4c/addons/c4c-code-bracelet.webp").trim();
    if (!isAllowedProductImageUrl(addonImage)) throw new Error(`Add-on image must use /c4c/, HTTPS, or configured Supabase Storage (${handle}).`);
    return {
      handle,
      name: String(product.name || "").trim().slice(0, 160),
      price,
      currency,
      color: String(product.color || "").trim().slice(0, 60),
      sku: String(product.sku || "").trim().slice(0, 80),
      available: Boolean(product.available),
      visible: Boolean(product.visible),
      featured: Boolean(product.featured),
      frameImage: configurableImage(product.frameImage, images[0], "Frame image"),
      sideImage: configurableImage(product.sideImage, images[0], "Side image"),
      sizes: sizeSet ? [...new Set(sizeSet.rows.map((row) => row.size))].slice(0, 20) : [...new Set((Array.isArray(product.sizes) ? product.sizes : []).map((size) => String(size).trim()).filter(Boolean))].slice(0, 20),
      sizeSetId,
      addon: { enabled: Boolean(addonInput.enabled), name: String(addonInput.name || "ริสแบนด์ C4C").trim().slice(0, 100), price: addonPrice, image: addonImage, imageAlt: String(addonInput.imageAlt || "ริสแบนด์ C4C ลายวิทยาการคอมพิวเตอร์").trim().slice(0, 180) },
      images,
    };
  });
  if (products.some((product) => !product.name)) throw new Error("Every product needs a name.");
  return { schemaVersion: 1, currency: String(data.currency || "THB").toUpperCase(), sizeSets, products };
}

async function saveProductConfig(data) {
  if (!Array.isArray(data?.sizeSets)) data = { ...data, sizeSets: (await readProductConfig()).sizeSets || [] };
  const config = validateProductConfig(data);
  if (supabaseConfigured()) {
    const client = getServiceClient();
    const { error: addonColumnError } = await client.from("products").select("addon").limit(1);
    if (addonColumnError) throw new Error("ก่อนบันทึกแอดออน ให้รัน supabase/add-product-addon.sql ใน Supabase SQL Editor ก่อน");
    if (config.sizeSets.some((set) => set.rows.some((row) => row.priceAdjustment > 0))) {
      const { error: adjustmentColumnError } = await client.from("product_size_set_rows").select("price_adjustment").limit(1);
      if (adjustmentColumnError) throw new Error("ก่อนบันทึกราคาที่เพิ่มตามไซซ์ ให้รัน supabase/add-size-price-adjustments.sql ใน Supabase SQL Editor ก่อน");
    }
    const { error } = await client.rpc("replace_product_catalog", { p_config: config });
    if (error && (error.code === "PGRST202" || error.code === "PGRST205" || error.code === "42883" || error.code === "42P01")) {
      throw new Error("ยังไม่ได้สร้างตารางสินค้าใน Supabase กรุณารันไฟล์ supabase/schema.sql ใน SQL Editor ก่อน");
    }
    if (error) throw error;
    productCatalogCache = config;
    productCatalogCacheUntil = Date.now() + 5000;
    void broadcastStorefrontUpdate();
    return config;
  }
  const temporaryPath = `${productsPath}.${randomUUID()}.tmp`;
  await writeFile(temporaryPath, `${JSON.stringify(config, null, 2)}\n`, "utf8");
  await rename(temporaryPath, productsPath);
  productCatalogCache = config;
  productCatalogCacheUntil = Date.now() + 5000;
  void broadcastStorefrontUpdate();
  return config;
}

const defaultStorefrontSettings = {
  announcement: "C4C 2026 COMING SOON",
  heroTitle: "คอลเลกชันเสื้อผ้า",
  heroCopy: "เสื้อตัวนี้ใส่แล้ว อาจไม่เก่งคอม แต่ช่วยให้เด็กเก่งคอมได้",
  slogan: "เขียนโค้ด • สร้างสรรค์ • แก้ปัญหา",
  about: "เสื้อหนึ่งตัว อาจเป็นจุดเริ่มต้นของโอกาสอีกมากมาย\nC4C 2026 ไม่ได้เป็นเพียงเสื้อค่าย แต่เป็นส่วนหนึ่งของการส่งต่อความรู้ด้านคอมพิวเตอร์จากพี่ ๆ นิสิตสู่น้อง ๆ ในชุมชน เพราะเราเชื่อว่าทุกการสนับสนุนสามารถสร้างการเปลี่ยนแปลงได้",
  socialText: "ติดตาม C4C ได้ทาง Facebook และ Instagram",
  bankName: "ธนาคารกรุงไทย",
  bankAccountName: "นายศุภกร ศรีบรัมย์และนายศุภโชค นิกาญจน์กูล",
  bankAccountNumber: "663-8-64425-4",
  shippingFee: 50,
  sellingEnabled: true,
};

async function loadStorefrontSettingsFromSource() {
  let saved = {};
  if (supabaseConfigured()) {
    const { data, error } = await getServiceClient().from("store_settings").select("value").eq("key", "storefront").maybeSingle();
    if (error) throw error;
    saved = data?.value || {};
  } else {
    try { saved = JSON.parse(await readFile(storefrontSettingsPath, "utf8")); }
    catch (error) { if (error?.code !== "ENOENT") throw error; }
  }
  const settings = { ...defaultStorefrontSettings, ...saved };
  delete settings.tickerTitle;
  return settings;
}

async function readStorefrontSettings() {
  if (storefrontSettingsCache && Date.now() < storefrontSettingsCacheUntil) return storefrontSettingsCache;
  if (storefrontSettingsRequest) return storefrontSettingsRequest;
  storefrontSettingsRequest = loadStorefrontSettingsFromSource();
  try {
    storefrontSettingsCache = await storefrontSettingsRequest;
    storefrontSettingsCacheUntil = Date.now() + CATALOG_CACHE_TTL_MS;
    return storefrontSettingsCache;
  } finally {
    storefrontSettingsRequest = null;
  }
}

function invalidateStorefrontSettingsCache() {
  storefrontSettingsCache = undefined;
  storefrontSettingsCacheUntil = 0;
}

async function saveStorefrontSettings(payload) {
  const previous = await readStorefrontSettings();
  const next = { ...previous };
  for (const key of ["announcement", "heroTitle", "heroCopy", "slogan", "about", "socialText", "bankName", "bankAccountName", "bankAccountNumber"]) {
    if (payload[key] !== undefined) next[key] = String(payload[key] || "").trim().slice(0, key === "about" || key === "heroCopy" ? 1000 : 180);
  }
  if (payload.shippingFee !== undefined) next.shippingFee = Math.max(0, Math.min(10000, Number(payload.shippingFee) || 0));
  if (payload.sellingEnabled !== undefined) next.sellingEnabled = Boolean(payload.sellingEnabled);
  if (supabaseConfigured()) {
    const { error } = await getServiceClient().from("store_settings").upsert({ key: "storefront", value: next }, { onConflict: "key" });
    if (error) throw error;
  } else {
    const temporaryPath = `${storefrontSettingsPath}.${randomUUID()}.tmp`;
    await writeFile(temporaryPath, `${JSON.stringify(next, null, 2)}\n`, "utf8");
    await rename(temporaryPath, storefrontSettingsPath);
  }
  storefrontSettingsCache = next;
  storefrontSettingsCacheUntil = Date.now() + 5000;
  void broadcastStorefrontUpdate();
  return next;
}

async function broadcastStorefrontUpdate() {
  if (!storefrontEventClients.size) return;
  try {
    const update = { ...await readProductConfig(), storefront: await readStorefrontSettings() };
    const event = `data: ${JSON.stringify(update)}\n\n`;
    for (const client of storefrontEventClients) {
      try { client.write(event); } catch { storefrontEventClients.delete(client); }
    }
  } catch (error) { console.error("Storefront live update failed:", error); }
}

let storefrontBroadcastTimer;
function scheduleStorefrontBroadcast() {
  invalidateProductConfigCache();
  invalidateStorefrontSettingsCache();
  clearTimeout(storefrontBroadcastTimer);
  storefrontBroadcastTimer = setTimeout(() => { void broadcastStorefrontUpdate(); }, 120);
}

function startStorefrontRealtime() {
  if (!supabaseConfigured() || storefrontRealtimeChannel) return;
  storefrontRealtimeChannel = getServiceClient().channel("c4c-catalog-live")
    .on("postgres_changes", { event: "*", schema: "public", table: "products" }, scheduleStorefrontBroadcast)
    .on("postgres_changes", { event: "*", schema: "public", table: "product_size_sets" }, scheduleStorefrontBroadcast)
    .on("postgres_changes", { event: "*", schema: "public", table: "product_size_set_rows" }, scheduleStorefrontBroadcast)
    .on("postgres_changes", { event: "*", schema: "public", table: "store_settings", filter: "key=eq.storefront" }, scheduleStorefrontBroadcast)
    .subscribe((status, error) => {
      if (status === "SUBSCRIBED") console.log("Supabase Realtime connected: catalog tables and storefront settings");
      else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") console.error("Supabase Realtime connection failed:", error?.message || status);
    });
}

async function readJsonBody(request, limit = 64 * 1024) {
  const chunks = [];
  let bytes = 0;
  for await (const chunk of request) { bytes += chunk.length; if (bytes > limit) throw new Error("คำขอใหญ่เกินกำหนด"); chunks.push(chunk); }
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
}

function orderNumber() {
  const date = new Date();
  const day = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
  return `C4C-${day}-${randomUUID().slice(0, 6).toUpperCase()}`;
}

function escEmailHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[char]));
}

function buildOrderNotificationEmail(order, statusOverride) {
  const status = String(statusOverride || order?.status || "pending").toLowerCase();
  const orderNum = String(order?.order_number || order?.orderNumber || "C4C-ORDER");
  const isPickup = order?.fulfillment_method !== "shipping";
  const items = Array.isArray(order?.items) ? order.items : [];
  const shippingFee = Number(order?.shipping_fee || 0);
  const itemsSubtotal = items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1), 0);
  const total = Number(order?.total ?? (itemsSubtotal + shippingFee));
  const ordersUrl = `${storeBaseUrl}/account/orders`;

  const tr = (label, val, bold = false) => `<tr><td style="padding:10px 0;color:#a2a2a9;font-size:14px;border-bottom:1px solid #29292d">${label}</td><td style="padding:10px 0;text-align:right;color:${bold ? "#ff258b" : "#f2f2f3"};font-weight:${bold ? "700" : "500"};font-size:${bold ? "21px" : "14px"};border-bottom:1px solid #29292d">${val}</td></tr>`;
  const callout = (label, val) => `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-left:3px solid #ff258b;background:#21121b;margin:23px 0"><tr><td style="padding:15px 18px"><div style="color:#e9a5c7;font-size:12px;margin-bottom:5px">${label}</div><div style="font-weight:700;color:#fff;font-size:17px">${val}</div></td></tr></table>`;
  const button = (label, url = ordersUrl) => `<table role="presentation" cellspacing="0" cellpadding="0" width="100%" style="margin:25px 0 8px"><tr><td bgcolor="#ff258b" style="text-align:center"><a href="${escEmailHtml(url)}" style="display:block;padding:15px 20px;font-size:15px;font-weight:700;text-decoration:none;color:#09090b">${label} &nbsp; →</a></td></tr></table>`;

  const itemRowsHtml = items.map((item) => {
    const qty = Number(item.quantity || 1);
    const lineTotal = Number(item.price || 0) * qty;
    const addonLine = item.addon?.name
      ? `<div style="font-size:13px;color:#a3a3aa;margin-top:3px">ของแถม: ${escEmailHtml(item.addon.name)} × ${qty}</div>`
      : "";
    return `<tr><td style="padding:0 0 14px"><b>${escEmailHtml(item.name || "สินค้า C4C")}</b><div style="font-size:13px;color:#a3a3aa;margin-top:5px">ไซซ์ ${escEmailHtml(item.size || "-")} × ${qty}</div>${addonLine}</td><td style="text-align:right;vertical-align:top;font-weight:600;padding:0 0 14px">฿${lineTotal.toFixed(2)}</td></tr>`;
  }).join("");

  const summaryTable = () => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:22px 0 0;border-top:1px solid #414146"><tr><td colspan="2" style="padding:20px 0 14px;font-weight:700;font-size:16px">สรุปรายการสินค้า</td></tr>${itemRowsHtml}${tr("ยอดสินค้า", `฿${itemsSubtotal.toFixed(2)}`)}${tr("ค่าจัดส่ง", isPickup || shippingFee <= 0 ? "ฟรี" : `฿${shippingFee.toFixed(2)}`)}${tr("ยอดรวม", `฿${total.toFixed(2)}`, true)}</table>`;

  const pickupQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=12&data=${encodeURIComponent(orderNum)}`;
  const itemCodesLine = items.map((item) => `${escEmailHtml(item.sku || item.handle || "-")} · ${escEmailHtml(item.name || "สินค้า")} (${escEmailHtml(item.size || "-")} ×${Number(item.quantity || 1)})`).join("<br>");
  const pickupQrBlock = isPickup && status !== "cancelled"
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:22px 0;border:1px solid #493242;background:#120d12"><tr><td align="center" style="padding:20px 18px"><div style="color:#ff258b;font-size:11px;font-weight:700;letter-spacing:2px;margin-bottom:6px">// PICKUP QR CODE · รับสินค้าที่คณะ</div><div style="color:#fff;font-size:15px;font-weight:700;margin-bottom:14px">${status === "completed" ? "รับสินค้าเรียบร้อยแล้ว ✓" : "แสดง QR Code หรือรหัสนี้ให้ทีมงานสแกนรับสินค้า"}</div><img src="${escEmailHtml(pickupQrUrl)}" width="176" height="176" alt="QR Code รับสินค้า ${escEmailHtml(orderNum)}" style="display:block;margin:0 auto 14px;background:#ffffff;padding:8px;border:2px solid #ff258b"><div style="display:inline-block;padding:8px 16px;background:#0a0a0c;border:1px solid #44434c;color:#fff;font-family:monospace;font-size:17px;font-weight:700;letter-spacing:1.5px">${escEmailHtml(orderNum)}</div><div style="color:#b4b4bc;font-size:12px;line-height:1.7;margin-top:12px;text-align:left;border-top:1px solid #2b2730;padding-top:10px"><strong style="color:#fff">รหัสสินค้า / รายการรับ:</strong><br>${itemCodesLine || "—"}</div></td></tr></table>`
    : "";

  let subject = `[C4C Store] ได้รับคำสั่งซื้อ ${orderNum}`;
  let top = "เราได้รับคำสั่งซื้อของคุณแล้ว";
  let stateBadge = status.toUpperCase();
  let bodyContent = "";

  if (status === "pending") {
    subject = `[C4C Store] ได้รับคำสั่งซื้อ ${orderNum}`;
    top = "เราได้รับคำสั่งซื้อของคุณแล้ว";
    bodyContent = `<p style="margin:0 0 14px">ขอบคุณที่สนับสนุน <b>C4C 2026</b>! เราได้รับคำสั่งซื้อของคุณเรียบร้อยแล้ว</p>${callout("สถานะคำสั่งซื้อ", "ได้รับสลิปแล้ว กำลังรอแอดมินตรวจสอบยอดเงิน")}${summaryTable()}${pickupQrBlock}<p style="margin:20px 0 0;color:#bcbcc1;font-size:13px">เมื่อยืนยันการชำระเงินแล้ว เราจะแจ้งความคืบหน้าทางอีเมลอีกครั้ง</p>${button("ดูรายละเอียดคำสั่งซื้อ")}`;
  } else if (status === "paid" || status === "processing") {
    subject = status === "processing"
      ? `[C4C Store] กำลังจัดเตรียมสินค้า ${orderNum}`
      : `[C4C Store] ยืนยันการชำระเงิน ${orderNum}`;
    top = status === "processing" ? "กำลังจัดเตรียมสินค้า" : "ชำระเงินเรียบร้อย";
    bodyContent = `<p>เราตรวจสอบหลักฐานการโอนเงินของคุณแล้ว</p>${callout("สถานะการชำระเงิน", status === "processing" ? "ตรวจสอบยอดแล้ว · กำลังจัดเตรียมสินค้า" : "ตรวจสอบการชำระเงินเรียบร้อยแล้ว")}<p>คำสั่งซื้อของคุณกำลังเข้าสู่ขั้นตอน <b>จัดเตรียมสินค้า / สกรีนเสื้อ</b> ทีมงานจะแจ้งอีกครั้งเมื่อสินค้าพร้อมส่งหรือพร้อมรับ</p><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${tr("เลขที่คำสั่งซื้อ", escEmailHtml(orderNum))}${tr("ยอดชำระที่ยืนยัน", `฿${total.toFixed(2)}`)}</table>${pickupQrBlock}${button("ดูสถานะคำสั่งซื้อ")}`;
  } else if (status === "shipped" || status === "completed") {
    subject = status === "completed"
      ? `[C4C Store] คำสั่งซื้อเสร็จสมบูรณ์ ${orderNum}`
      : `[C4C Store] สินค้าพร้อมส่ง / พร้อมรับ ${orderNum}`;
    top = status === "completed"
      ? "คำสั่งซื้อเสร็จสมบูรณ์"
      : (isPickup ? "พร้อมรับสินค้าแล้ว" : "สินค้ากำลังจัดส่ง");
    if (isPickup) {
      const pickupPlace = "หน้าค่าย C4C คณะวิทยาการคอมพิวเตอร์";
      const pickupTime = String(order?.admin_note || "").trim() || "วันและเวลารับสินค้า — รอประกาศจากทีมงาน";
      bodyContent = `<p>สินค้าของคุณ${status === "completed" ? "รับเรียบร้อยแล้ว ขอบคุณที่ร่วมสนับสนุน C4C 2026" : "พร้อมรับที่คณะแล้ว"}!</p>${callout("วิธีรับสินค้า", "รับเองที่คณะ")}<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${tr("สถานที่รับสินค้า", escEmailHtml(pickupPlace))}${tr("ช่วงวันเวลารับ", escEmailHtml(pickupTime))}</table>${pickupQrBlock}<p style="font-size:13px;color:#aaa">โปรดนำ QR Code หรือเลขคำสั่งซื้อมาแสดงต่อทีมงานเมื่อรับสินค้า</p>${button("ดูรายละเอียดการรับสินค้า")}`;
    } else {
      const tracking = String(order?.tracking_number || "").trim() || "กำลังอัปเดตเลขพัสดุ";
      bodyContent = `<p>สินค้าของคุณ${status === "completed" ? "จัดส่งสำเร็จแล้ว ขอบคุณที่ร่วมสนับสนุน C4C 2026" : "ถูกจัดส่งเรียบร้อยแล้ว"}!</p>${callout("สถานะการจัดส่ง", "จัดส่งไปรษณีย์")}<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${tr("เลขพัสดุ", escEmailHtml(tracking))}${tr("เลขคำสั่งซื้อ", escEmailHtml(orderNum))}</table><p style="font-size:13px;color:#bdbdc3;margin:17px 0 0">สามารถใช้เลขพัสดุด้านบนเพื่อตรวจสอบสถานะกับผู้ให้บริการขนส่งได้</p>${button("ดูสถานะคำสั่งซื้อ")}`;
    }
  } else {
    subject = `[C4C Store] แจ้งการยกเลิกคำสั่งซื้อ ${orderNum}`;
    top = "คำสั่งซื้อถูกยกเลิก";
    stateBadge = "CANCELLED";
    const adminNote = String(order?.admin_note || "").trim() || "กรุณาติดต่อทีมงานเพื่อตรวจสอบข้อมูลเพิ่มเติม";
    bodyContent = `<p>เราขอแจ้งว่าคำสั่งซื้อของคุณถูกยกเลิกแล้ว โปรดตรวจสอบรายละเอียดด้านล่าง</p>${callout("สถานะคำสั่งซื้อ", "ยกเลิกคำสั่งซื้อแล้ว")}<div style="border:1px solid #434349;padding:16px;margin:20px 0"><div style="font-size:12px;color:#a6a6af;margin-bottom:7px">หมายเหตุจากแอดมิน</div><div style="color:#fff;font-size:14px">${escEmailHtml(adminNote)}</div></div><p style="font-size:13px;color:#bbb">หากต้องการสอบถามหรือแจ้งแก้ไข กรุณาติดต่อทีมงาน C4C</p>${button("ดูคำสั่งซื้อ / ติดต่อทีมงาน")}`;
  }

  const html = `<!DOCTYPE html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escEmailHtml(subject)}</title></head><body style="margin:0;padding:0;background:#101013;color:#fff;font-family:Arial,Tahoma,sans-serif;-webkit-text-size-adjust:100%"><div style="display:none;max-height:0;overflow:hidden;opacity:0">${escEmailHtml(top)} — ${escEmailHtml(orderNum)}</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#101013"><tr><td align="center" style="padding:26px 10px 35px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;background:#171719;border:1px solid #36363a"><tr><td style="padding:22px 30px;border-bottom:1px solid #333;background:#0a0a0c"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="vertical-align:middle"><span style="font-size:29px;font-weight:800;font-style:italic;letter-spacing:-1px;color:white">C<span style="color:#ff258b">4</span>C Store</span><div style="color:#999;font-size:10px;letter-spacing:3px;margin-top:4px">COMSCI MSU CLUB</div></td><td align="right" style="vertical-align:middle"><span style="color:#ff258b;font-size:22px;font-weight:800;letter-spacing:-4px">///</span><div style="font-size:9px;letter-spacing:1px;color:#777;margin-top:3px">EST. 2026</div></td></tr></table></td></tr><tr><td style="background:#ff258b;height:3px;font-size:1px;line-height:3px">&nbsp;</td></tr><tr><td style="padding:32px 30px 28px"><table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:14px"><tr><td style="color:#ff258b;letter-spacing:2px;font-size:11px;font-weight:700">// ORDER UPDATE &nbsp; ${escEmailHtml(stateBadge)}</td><td align="right" style="font-size:10px;color:#707078;letter-spacing:2px">C4C / 26</td></tr></table><h1 style="font-size:26px;line-height:1.4;margin:0 0 12px;color:#fff;font-weight:700">${escEmailHtml(top)}<span style="color:#ff258b"> /</span></h1><div style="color:#aaa;font-size:13px;margin-bottom:25px">คำสั่งซื้อ <span style="color:white;font-weight:700">${escEmailHtml(orderNum)}</span></div><div style="color:#e5e5e8;font-size:14px;line-height:1.9">${bodyContent}</div></td></tr><tr><td style="padding:20px 30px 26px;background:#101012;border-top:1px solid #303035"><div style="color:#fff;font-weight:700;font-size:13px">C4C STORE</div><div style="color:#83838b;font-size:11px;line-height:1.8;margin-top:6px">ขอบคุณที่สนับสนุนชมรมวิทยาการคอมพิวเตอร์ มมส<br>อีเมลฉบับนี้ส่งอัตโนมัติเพื่อแจ้งสถานะคำสั่งซื้อ</div><div style="color:#ff258b;font-size:10px;letter-spacing:2px;margin-top:13px;border-top:1px solid #34343a;padding-top:13px">/// &nbsp; EAT · SLEEP · CODE · REPEAT</div></td></tr></table></td></tr></table></body></html>`;

  return { subject, html };
}

async function sendOrderNotificationEmail(order, statusOverride) {
  const recipient = String(order?.customer_email || "").trim();
  if (!recipient || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
    return { sent: false, reason: "invalid_recipient" };
  }
  const apiKey = (process.env.RESEND_API_KEY || resendApiKey).trim();
  const fromEmail = (process.env.RESEND_FROM_EMAIL || resendFromEmail).trim();
  if (!apiKey) {
    return { sent: false, reason: "missing_api_key" };
  }
  try {
    const { subject, html } = buildOrderNotificationEmail(order, statusOverride);
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipient],
        subject,
        html,
      }),
      signal: AbortSignal.timeout(8000),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      const errMsg = body?.message || body?.error || `HTTP ${res.status}`;
      console.warn(`Resend email failed for ${order?.order_number || recipient}:`, errMsg);
      return { sent: false, reason: errMsg };
    }
    return { sent: true, id: body?.id || "" };
  } catch (error) {
    console.warn("Resend email exception:", error instanceof Error ? error.message : error);
    return { sent: false, reason: error instanceof Error ? error.message : "network_error" };
  }
}

const ORDER_STATUS_META = {
  pending: { label: "รอตรวจสลิป", emoji: "⏳", color: 0xffd27a },
  paid: { label: "ตรวจสอบแล้ว (ชำระเงินเรียบร้อย)", emoji: "✅", color: 0x67e6a3 },
  processing: { label: "กำลังจัดเตรียมสินค้า", emoji: "📦", color: 0x58a6ff },
  shipped: { label: "จัดส่งแล้ว / พร้อมรับสินค้า", emoji: "🚚", color: 0x38bdf8 },
  completed: { label: "เสร็จสมบูรณ์", emoji: "🎉", color: 0x22c55e },
  cancelled: { label: "ยกเลิกคำสั่งซื้อ", emoji: "❌", color: 0xff5555 },
};

function truncateField(text, max = 1000) {
  const value = String(text ?? "").trim();
  if (!value) return "—";
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}

async function sendDiscordOrderLog(eventType, order, meta = {}) {
  const webhookUrl = (process.env.DISCORD_WEBHOOK_URL || discordWebhookUrl).trim();
  if (!webhookUrl) return { sent: false, reason: "missing_webhook_url" };
  try {
    const status = String(order?.status || "pending").toLowerCase();
    const statusInfo = ORDER_STATUS_META[status] || { label: status, emoji: "🔔", color: 0xfc44a1 };
    const isNew = eventType === "created";
    const orderNum = String(order?.order_number || order?.orderNumber || "C4C-ORDER");
    const items = Array.isArray(order?.items) ? order.items : [];
    const itemsText = items.length
      ? items.map((item, idx) => {
          const qty = Number(item.quantity || 1);
          const price = Number(item.price || 0);
          const lineTotal = (price * qty).toFixed(2);
          const addon = item.addon?.name ? ` + ${item.addon.name}` : "";
          return `${idx + 1}. **${item.name || "สินค้า C4C"}** (${item.sku || item.handle || "-"})\n   ไซซ์ \`${item.size || "-"}\` × ${qty}${addon} — **฿${lineTotal}**`;
        }).join("\n")
      : "—";

    const isShipping = order?.fulfillment_method === "shipping";
    const addr = order?.shipping_address || {};
    const addressText = isShipping
      ? ([addr.address1, addr.address2, addr.district, addr.province, addr.postalCode].filter(Boolean).join(", ") || "—")
      : "รับเองที่คณะ (หน้าค่าย C4C คณะวิทยาการคอมพิวเตอร์ มมส)";

    const shippingFee = Number(order?.shipping_fee || 0);
    const total = Number(order?.total || 0);
    const totalQty = items.reduce((sum, item) => sum + Number(item.quantity || 1), 0);
    const prevStatus = meta.previousStatus ? String(meta.previousStatus).toLowerCase() : "";
    const prevInfo = prevStatus ? (ORDER_STATUS_META[prevStatus] || { label: prevStatus }) : null;
    const statusText = prevStatus && prevStatus !== status
      ? `${prevInfo.label} (\`${prevStatus}\`) → **${statusInfo.label}** (\`${status}\`)`
      : `**${statusInfo.label}** (\`${status}\`)`;

    const slipLink = order?.payment_slip_path && order?.id
      ? `[เปิดดูสลิปการโอนเงิน](${storeBaseUrl}/api/admin/orders/${encodeURIComponent(order.id)}/slip)`
      : "ไม่มีสลิป";

    const emailNote = meta.emailResult
      ? (meta.emailResult.sent ? "✅ ส่งอีเมลสำเร็จ" : meta.emailResult.reason === "skipped" ? "⏭️ ข้ามการส่งอีเมล" : `⚠️ ส่งไม่สำเร็จ (${meta.emailResult.reason || "unknown"})`)
      : "—";

    const fields = [
      { name: "หมายเลขคำสั่งซื้อ", value: `\`${orderNum}\``, inline: true },
      { name: "สถานะ", value: statusText, inline: true },
      { name: "ยอดรวมทั้งหมด", value: `**฿${total.toFixed(2)}** (${totalQty} ชิ้น · ค่าส่ง ${isShipping && shippingFee > 0 ? `฿${shippingFee.toFixed(2)}` : "ฟรี"})`, inline: true },
      { name: "ชื่อลูกค้า", value: truncateField(order?.customer_name, 256), inline: true },
      { name: "อีเมล (Google)", value: truncateField(order?.customer_email, 256), inline: true },
      { name: "เบอร์โทรศัพท์", value: truncateField(order?.phone, 64), inline: true },
      { name: "วิธีรับสินค้า", value: isShipping ? "🚚 ส่งไปรษณีย์" : "🏫 รับเองที่คณะ", inline: true },
      { name: "ช่องทางติดต่ออื่น", value: truncateField(order?.additional_contact, 256), inline: true },
      { name: "สลิปโอนเงิน", value: slipLink, inline: true },
      { name: isShipping ? "ที่อยู่จัดส่ง" : "สถานที่รับสินค้า", value: truncateField(addressText, 1000), inline: false },
      { name: "รายการสินค้า", value: truncateField(itemsText, 1000), inline: false },
    ];

    if (order?.tracking_number) {
      fields.push({ name: "เลขพัสดุ (Tracking)", value: `\`${truncateField(order.tracking_number, 200)}\``, inline: true });
    }
    if (order?.admin_note) {
      fields.push({ name: "หมายเหตุแอดมิน", value: truncateField(order.admin_note, 1000), inline: false });
    }
    if (!isNew && meta.actorEmail) {
      fields.push({ name: "ผู้ดำเนินการ (Admin)", value: truncateField(meta.actorEmail, 256), inline: true });
    }
    fields.push({ name: "การแจ้งเตือนอีเมล", value: emailNote, inline: true });

    const embed = {
      title: isNew ? `🛒 สั่งซื้อสำเร็จ · ${orderNum}` : `${statusInfo.emoji} อัปเดตสถานะ · ${orderNum}`,
      url: `${storeBaseUrl}/admin?tab=orders`,
      color: isNew ? 0xfc44a1 : statusInfo.color,
      fields,
      footer: { text: `C4C Store · Order ID: ${order?.id || "-"}` },
      timestamp: new Date().toISOString(),
    };

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "C4C Store Logs",
        embeds: [embed],
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.warn(`Discord webhook failed (${res.status}):`, text.slice(0, 200));
      return { sent: false, reason: `HTTP ${res.status}` };
    }
    return { sent: true };
  } catch (error) {
    console.warn("Discord webhook exception:", error instanceof Error ? error.message : error);
    return { sent: false, reason: error instanceof Error ? error.message : "network_error" };
  }
}

async function readLocalOrders() {
  try { const orders = JSON.parse(await readFile(ordersPath, "utf8")); return Array.isArray(orders) ? orders : []; }
  catch (error) { if (error?.code === "ENOENT") return []; throw error; }
}

async function saveLocalOrders(orders) {
  const temporaryPath = `${ordersPath}.${randomUUID()}.tmp`;
  await writeFile(temporaryPath, `${JSON.stringify(orders, null, 2)}\n`, "utf8");
  await rename(temporaryPath, ordersPath);
}

function isAllowedProductImageUrl(value) {
  const url = String(value || "").trim();
  if (url.startsWith("/c4c/")) return true;
  try {
    const candidate = new URL(url);
    if (candidate.protocol !== "https:" || candidate.username || candidate.password) return false;
    if (supabaseUrl) {
      const project = new URL(supabaseUrl);
      if (candidate.origin === project.origin && candidate.pathname.startsWith(`/storage/v1/object/public/${productImageBucket}/`)) return true;
    }
    return true;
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

function sendJson(response, status, data, cacheControl = "no-store, max-age=0") {
  const body = JSON.stringify(data);
  response.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": cacheControl, "content-length": Buffer.byteLength(body) });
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

  if (url.pathname === "/__manifest" && ["GET", "HEAD"].includes(request.method || "GET")) {
    sendJson(response, 200, {}, "public, max-age=3600, s-maxage=3600");
    return;
  }

  if (url.pathname === "/account" && request.method === "GET") {
    const requestedNext = url.searchParams.has("next") ? sanitizeNextPath(url.searchParams.get("next"), "") : "";
    if (requestedNext && requestedNext !== "/account") {
      try {
        const user = await currentAuthUser(request, response);
        if (isGoogleAuthenticatedUser(user)) {
          clearAuthNextCookie(response);
          response.writeHead(302, { location: requestedNext, "cache-control": "private, no-store, max-age=0" });
          response.end();
          return;
        }
      } catch {
        // Proceed to render the account login page if session lookup fails.
      }
      setAuthNextCookie(response, requestedNext);
    } else {
      clearAuthNextCookie(response);
    }
    sendHtml(response, 200, await readFile(resolve(publicRoot, "account.html"), "utf8"));
    return;
  }

  if (url.pathname === "/account/orders" && request.method === "GET") {
    sendHtml(response, 200, await readFile(resolve(publicRoot, "order-history.html"), "utf8"));
    return;
  }

  if (url.pathname === "/order-history.js" && request.method === "GET") {
    const script = await readFile(resolve(publicRoot, "order-history.js"));
    response.writeHead(200, { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store, max-age=0", "content-length": script.length });
    response.end(request.method === "HEAD" ? undefined : script);
    return;
  }

  if (url.pathname === "/account.js" && request.method === "GET") {
    const script = await readFile(resolve(publicRoot, "account.js"));
    response.writeHead(200, { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store, max-age=0", "content-length": script.length });
    response.end(request.method === "HEAD" ? undefined : script);
    return;
  }

  if (url.pathname === "/api/auth/session" && request.method === "GET") {
    try {
      const user = await currentAuthUser(request, response);
      sendJson(response, 200, { authenticated: Boolean(user), authConfigured: authConfigured(), user });
    } catch (error) {
      console.warn("Account session lookup temporarily failed:", error?.name || "Error");
      sendJson(response, 503, { error: "ระบบบัญชีตอบสนองช้า กรุณาลองใหม่อีกครั้ง", temporary: true });
    }
    return;
  }

  if (url.pathname === "/api/account/orders" && request.method === "GET") {
    try {
      const user = await currentAuthUser(request, response);
      if (!user || user.sub === "local-development") { sendJson(response, 401, { error: "กรุณาเข้าสู่ระบบเพื่อดูประวัติการสั่งซื้อ" }); return; }
      const fields = "id, order_number, customer_id, customer_name, customer_email, phone, shipping_address, fulfillment_method, shipping_fee, additional_contact, items, total, currency, status, tracking_number, admin_note, created_at";
      if (supabaseConfigured()) {
        const { data, error } = await getServiceClient().from("orders").select(fields).eq("customer_id", user.sub).order("created_at", { ascending: false }).limit(200);
        if (error) throw error;
        sendJson(response, 200, { orders: data || [] });
        return;
      }
      const orders = (await readLocalOrders()).filter((order) => order.customer_id === user.sub).slice(0, 200);
      sendJson(response, 200, { orders });
    } catch (error) {
      console.error("Customer order history read failed:", error);
      sendJson(response, 503, { error: "โหลดประวัติการสั่งซื้อไม่สำเร็จ กรุณาลองใหม่" });
    }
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
      const nextFromQuery = url.searchParams.has("next") ? sanitizeNextPath(url.searchParams.get("next"), "/account") : "";
      const nextFromCookie = sanitizeNextPath(readAuthNextCookie(request), "/account");
      const nextTarget = nextFromQuery || nextFromCookie || "/account";
      if (nextTarget && nextTarget !== "/account") setAuthNextCookie(response, nextTarget);
      else clearAuthNextCookie(response);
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
      const redirectLocation = sanitizeNextPath(url.searchParams.get("next") || readAuthNextCookie(request), "/account");
      clearAuthNextCookie(response);
      response.writeHead(302, { location: redirectLocation, "cache-control": "private, no-store, max-age=0" });
      response.end();
    } catch (error) {
      console.error("Supabase OAuth callback failed:", error);
      sendHtml(response, 401, authErrorPage(error instanceof Error ? error.message : "ยืนยันตัวตนไม่สำเร็จ"));
    }
    return;
  }

  if (["/admin", "/admin/products", "/admin/users", "/admin/orders", "/admin/content", "/admin/pickup", "/admin/analytics", "/admin/summary"].includes(url.pathname)) {
    if (!(await hasAdminAccess(request, response))) { response.writeHead(302, { location: "/account?admin=required", "cache-control": "no-store" }); response.end(); return; }
    const tab = { "/admin/products": "products", "/admin/users": "users", "/admin/orders": "orders", "/admin/content": "content", "/admin/pickup": "pickup", "/admin/analytics": "analytics", "/admin/summary": "summary" }[url.pathname];
    if (tab) { response.writeHead(302, { location: `/admin?tab=${tab}`, "cache-control": "no-store, max-age=0" }); response.end(); return; }
    sendHtml(response, 200, await readFile(resolve(publicRoot, "admin/index.html"), "utf8"));
    return;
  }

  if (url.pathname === "/admin/emails" && request.method === "GET") {
    if (!(await hasAdminAccess(request, response))) { response.writeHead(302, { location: "/account?admin=required", "cache-control": "no-store" }); response.end(); return; }
    sendHtml(response, 200, await readFile(resolve(publicRoot, "admin/email-preview.html"), "utf8"));
    return;
  }

  if (["/admin/admin.js", "/admin/admin.css"].includes(url.pathname) && request.method === "GET") {
    if (!(await hasAdminAccess(request, response))) { response.writeHead(302, { location: "/account?admin=required", "cache-control": "no-store" }); response.end(); return; }
    const file = resolve(publicRoot, url.pathname.slice(1));
    const content = await readFile(file);
    response.writeHead(200, { "content-type": mime[extname(file).toLowerCase()], "cache-control": "no-store, max-age=0", "content-length": content.length });
    response.end(content);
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
    try {
      const [config, storefront] = await Promise.all([readProductConfig(), readStorefrontSettings()]);
      sendJson(response, 200, { ...config, storefront }, "public, max-age=0, s-maxage=30, stale-while-revalidate=120");
    }
    catch (error) { console.error("Product config read failed:", error); sendJson(response, 500, { error: "อ่าน config สินค้าไม่สำเร็จ" }); }
    return;
  }

  if (url.pathname === "/api/storefront" && request.method === "GET") {
    try { sendJson(response, 200, { settings: await readStorefrontSettings() }, "public, max-age=0, s-maxage=30, stale-while-revalidate=120"); }
    catch (error) { console.error("Storefront config read failed:", error); sendJson(response, 500, { error: "อ่านการตั้งค่าหน้าร้านไม่สำเร็จ" }); }
    return;
  }

  if (url.pathname === "/api/storefront/events" && request.method === "GET") {
    // On Vercel Serverless / Fluid Compute, long-lived SSE connections hold the function open
    // until maxDuration timeout and trigger infinite browser reconnect loops. Returning 204
    // instructs EventSource (per WHATWG spec) to stop reconnecting immediately.
    if (process.env.VERCEL) {
      response.writeHead(204, { "cache-control": "public, max-age=300, s-maxage=300" });
      response.end();
      return;
    }
    response.writeHead(200, { "content-type": "text/event-stream; charset=utf-8", "cache-control": "no-cache, no-transform", connection: "keep-alive", "x-accel-buffering": "no" });
    response.socket?.setTimeout(0);
    storefrontEventClients.add(response);
    const heartbeat = setInterval(() => { if (!response.destroyed) response.write(": keepalive\n\n"); }, 25000);
    request.on("close", () => { clearInterval(heartbeat); storefrontEventClients.delete(response); });
    response.on("close", () => { clearInterval(heartbeat); storefrontEventClients.delete(response); });
    try { response.write(`data: ${JSON.stringify({ ...await readProductConfig(), storefront: await readStorefrontSettings() })}\n\n`); }
    catch (error) { console.error("Storefront live connection bootstrap failed:", error); }
    return;
  }

  if (url.pathname === "/api/orders" && request.method === "POST") {
    try {
      let authUser = null;
      try { authUser = await currentAuthUser(request, response); } catch { authUser = null; }
      if (!isGoogleAuthenticatedUser(authUser)) {
        sendJson(response, 401, { error: "กรุณาเข้าสู่ระบบด้วย Google ก่อนดำเนินการชำระเงิน", loginUrl: "/account?next=/checkout" });
        return;
      }
      const payload = await readJsonBody(request, 12 * 1024 * 1024);
      const customerName = String(payload.customerName || "").trim().slice(0, 160);
      const googleEmail = String(authUser.email || "").trim().toLowerCase().slice(0, 254);
      const customerEmail = googleEmail || String(payload.customerEmail || "").trim().toLowerCase().slice(0, 254);
      const phone = String(payload.phone || "").trim().slice(0, 32);
      const shippingAddress = Object.fromEntries(["address1", "address2", "district", "province", "postalCode"].map((key) => [key, String(payload.shippingAddress?.[key] || "").trim().slice(0, 180)]));
      if (customerName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail) || phone.length < 8) throw new Error("กรุณากรอกชื่อและเบอร์โทรให้ครบ");
      const storefront = await readStorefrontSettings();
      if (!storefront.sellingEnabled) { sendJson(response, 409, { error: "ร้านปิดรับคำสั่งซื้อชั่วคราว" }); return; }
      if (!storefront.bankName || !storefront.bankAccountName || !storefront.bankAccountNumber) { sendJson(response, 409, { error: "ร้านยังไม่ได้ตั้งค่าบัญชีรับโอน กรุณาติดต่อร้านค้า" }); return; }
      if (!payload.paymentSlip?.data) throw new Error("กรุณาแนบสลิปโอนเงิน");
      const fulfillmentMethod = payload.fulfillmentMethod === "shipping" ? "shipping" : "pickup";
      const shippingFee = fulfillmentMethod === "shipping" ? Number(storefront.shippingFee || 0) : 0;
      if (fulfillmentMethod === "shipping" && (!shippingAddress.address1 || !shippingAddress.province || !shippingAddress.postalCode)) throw new Error("กรุณากรอกที่อยู่จัดส่ง จังหวัด และรหัสไปรษณีย์ให้ครบ");
      const config = await readProductConfig();
      if (!Array.isArray(payload.items) || !payload.items.length || payload.items.length > 40) throw new Error("ไม่พบสินค้าในตะกร้า");
      const orderItems = payload.items.map((item) => {
        const product = config.products.find((candidate) => candidate.handle === item.handle && candidate.visible && candidate.available);
        const quantity = Number(item.quantity);
        if (!product || !product.sizes.includes(item.size) || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) throw new Error("มีสินค้าในตะกร้าที่ไม่พร้อมขาย กรุณาตรวจรายการอีกครั้ง");
        const addon = Boolean(item.addon) && Boolean(product.addon?.enabled);
        const addonPrice = addon ? Number(product.addon.price || 0) : 0;
        const sizeSet = config.sizeSets.find((set) => set.id === product.sizeSetId);
        const sizePriceAdjustment = Number(sizeSet?.rows.find((row) => row.size === item.size)?.priceAdjustment || 0);
        return { handle: product.handle, name: product.name, sku: product.sku, size: item.size, quantity, price: Number(product.price) + addonPrice + sizePriceAdjustment, sizePriceAdjustment, addon: addon ? { name: product.addon.name || "ริสแบนด์ C4C", price: addonPrice, image: product.addon.image } : null, image: product.images[0]?.url || "" };
      });
      const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0) + shippingFee;
      let paymentSlipPath = "";
      if (payload.paymentSlip?.data) {
        if (typeof payload.paymentSlip.data !== "string") throw new Error("รูปแบบไฟล์สลิปไม่ถูกต้อง");
        const slipData = Buffer.from(payload.paymentSlip.data, "base64");
        if (!slipData.length || slipData.length > 8 * 1024 * 1024) throw new Error("สลิปต้องมีขนาดไม่เกิน 8 MB");
        let detected = null;
        if (slipData.length >= 3 && slipData.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) {
          detected = { ext: ".jpg", mime: "image/jpeg" };
        } else if (slipData.length >= 8 && slipData.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
          detected = { ext: ".png", mime: "image/png" };
        } else if (slipData.length >= 12 && slipData.toString("ascii", 0, 4) === "RIFF" && slipData.toString("ascii", 8, 12) === "WEBP") {
          detected = { ext: ".webp", mime: "image/webp" };
        } else if (slipData.length >= 6 && (slipData.toString("ascii", 0, 6) === "GIF87a" || slipData.toString("ascii", 0, 6) === "GIF89a")) {
          detected = { ext: ".gif", mime: "image/gif" };
        } else if (slipData.length >= 2 && slipData.toString("ascii", 0, 2) === "BM") {
          detected = { ext: ".bmp", mime: "image/bmp" };
        } else if (slipData.length >= 12 && slipData.toString("ascii", 4, 8) === "ftyp") {
          const brand = slipData.toString("ascii", 8, 12);
          if (["avif", "avis"].includes(brand)) detected = { ext: ".avif", mime: "image/avif" };
          else if (["heic", "heix", "hevc", "hevx", "heim", "heis", "mif1", "msf1"].includes(brand)) detected = { ext: ".heic", mime: "image/heic" };
        } else if (slipData.length >= 5 && slipData.toString("ascii", 0, 5) === "%PDF-") {
          detected = { ext: ".pdf", mime: "application/pdf" };
        }
        if (!detected) throw new Error("รูปแบบไฟล์สลิปไม่ถูกต้อง (รองรับ JPG, PNG, WEBP, HEIC, AVIF, GIF, BMP, PDF)");
        paymentSlipPath = `${randomUUID()}${detected.ext}`;
        if (supabaseConfigured()) {
          await ensurePaymentSlipBucket();
          const { error } = await getServiceClient().storage.from("c4c-payment-slips").upload(paymentSlipPath, slipData, { contentType: detected.mime, upsert: false });
          if (error) throw error;
        } else {
          await mkdir(paymentSlipsPath, { recursive: true });
          await writeFile(resolve(paymentSlipsPath, paymentSlipPath), slipData, { flag: "wx" });
        }
      }
      const customerId = authUser.sub;
      const order = { id: randomUUID(), order_number: orderNumber(), customer_id: customerId, customer_name: customerName, customer_email: customerEmail, phone, shipping_address: shippingAddress, fulfillment_method: fulfillmentMethod, shipping_fee: shippingFee, additional_contact: String(payload.additionalContact || "").trim().slice(0, 180), payment_slip_path: paymentSlipPath, items: orderItems, total, currency: config.currency || "THB", status: "pending", tracking_number: "", admin_note: "", created_at: new Date().toISOString() };
      if (supabaseConfigured()) {
        const { error } = await getServiceClient().from("orders").insert(order);
        if (error) throw error;
      } else {
        const orders = await readLocalOrders();
        orders.unshift(order);
        await saveLocalOrders(orders);
      }
      const emailResult = await sendOrderNotificationEmail(order, "pending");
      await sendDiscordOrderLog("created", order, { emailResult });
      sendJson(response, 201, { ok: true, order: { id: order.id, orderNumber: order.order_number, status: order.status, total: order.total, currency: order.currency }, email: emailResult });
    } catch (error) { console.error("Order creation failed:", error); sendJson(response, 400, { error: error instanceof Error ? error.message : "บันทึกคำสั่งซื้อไม่สำเร็จ" }); }
    return;
  }

  if (url.pathname.startsWith("/api/admin/")) {
    if (url.pathname === "/api/admin/users" && !supabaseConfigured()) { sendJson(response, 503, { error: "ต้องตั้งค่า Supabase ก่อนจัดการ role ผู้ใช้" }); return; }
    let adminUser = null;
    try { adminUser = await currentAuthUser(request, response); }
    catch (error) {
      console.error("Admin authentication check failed:", error);
      sendJson(response, 503, { error: "ตรวจสอบสิทธิ์แอดมินกับ Supabase ไม่สำเร็จ การบันทึกยังไม่เกิดขึ้น กรุณาลองอีกครั้ง" });
      return;
    }
    if (adminUser?.role !== "admin") { sendJson(response, 403, { error: "ต้องเข้าสู่ระบบด้วยบัญชีแอดมินก่อน" }); return; }
    if (url.pathname === "/api/admin/storefront" && request.method === "GET") {
      try { sendJson(response, 200, { settings: await readStorefrontSettings() }); }
      catch (error) { sendJson(response, 500, { error: error instanceof Error ? error.message : "อ่านค่าหน้าร้านไม่สำเร็จ" }); }
      return;
    }
    if (url.pathname === "/api/admin/storefront" && request.method === "PUT") {
      try { const settings = await saveStorefrontSettings(await readJsonBody(request, 16 * 1024)); sendJson(response, 200, { ok: true, settings }); }
      catch (error) { sendJson(response, 400, { error: error instanceof Error ? error.message : "บันทึกค่าหน้าร้านไม่สำเร็จ" }); }
      return;
    }
    if (url.pathname === "/api/admin/pickup/lookup" && request.method === "GET") {
      try {
        const rawCode = String(url.searchParams.get("code") || "").trim().replace(/^#/, "").replace(/^C4C-PICKUP:/i, "").trim();
        if (rawCode.length < 4 || rawCode.length > 64) { sendJson(response, 400, { error: "กรุณากรอกรหัสคำสั่งซื้ออย่างน้อย 4 ตัวอักษร" }); return; }
        const upperCode = rawCode.toUpperCase();
        let matched = null;
        if (supabaseConfigured()) {
          const { data: exact, error: exactErr } = await getServiceClient().from("orders").select("*").ilike("order_number", upperCode).maybeSingle();
          if (exactErr) throw exactErr;
          if (exact) matched = exact;
          else {
            const { data: suffixRows, error: suffixErr } = await getServiceClient().from("orders").select("*").ilike("order_number", `%${upperCode}`).order("created_at", { ascending: false }).limit(2);
            if (suffixErr) throw suffixErr;
            if ((suffixRows || []).length === 1) matched = suffixRows[0];
            else if ((suffixRows || []).length > 1) { sendJson(response, 409, { error: "พบหลายคำสั่งซื้อที่ตรงกับรหัสนี้ กรุณากรอกรหัสให้ครบถ้วน" }); return; }
          }
        } else {
          const orders = await readLocalOrders();
          matched = orders.find((o) => String(o.order_number || "").toUpperCase() === upperCode)
            || orders.find((o) => String(o.order_number || "").toUpperCase().endsWith(upperCode)) || null;
        }
        if (!matched) { sendJson(response, 404, { error: `ไม่พบคำสั่งซื้อรหัส "${rawCode}"` }); return; }
        sendJson(response, 200, { ok: true, order: matched });
      } catch (error) { sendJson(response, 500, { error: error instanceof Error ? error.message : "ค้นหาคำสั่งซื้อไม่สำเร็จ" }); }
      return;
    }
    if (url.pathname === "/api/admin/orders" && request.method === "GET") {
      if (!supabaseConfigured()) { sendJson(response, 200, { orders: await readLocalOrders(), storage: "local" }); return; }
      const { data, error } = await getServiceClient().from("orders").select("*").order("created_at", { ascending: false }).limit(1000);
      if (error) { sendJson(response, 503, { error: "อ่านคำสั่งซื้อไม่ได้ ตรวจว่ารันไฟล์ supabase/orders.sql แล้ว" }); return; }
      const orders = data || [];
      const slipPaths = [...new Set(orders.map((o) => o.payment_slip_path).filter(Boolean))];
      if (slipPaths.length) {
        try {
          const { data: signedList } = await getServiceClient().storage.from("c4c-payment-slips").createSignedUrls(slipPaths, 3600);
          const urlMap = new Map((signedList || []).filter((item) => item?.path && item?.signedUrl).map((item) => [item.path, item.signedUrl]));
          for (const order of orders) {
            if (order.payment_slip_path && urlMap.has(order.payment_slip_path)) {
              order.payment_slip_url = urlMap.get(order.payment_slip_path);
            }
          }
        } catch (signError) {
          console.warn("Batch slip signed URL generation failed:", signError instanceof Error ? signError.message : signError);
        }
      }
      sendJson(response, 200, { orders, storage: "supabase" });
      return;
    }
    const slipRoute = url.pathname.match(/^\/api\/admin\/orders\/([0-9a-f-]{36})\/slip$/i);
    if (slipRoute && request.method === "GET") {
      try {
        let order;
        if (supabaseConfigured()) {
          const { data, error } = await getServiceClient().from("orders").select("payment_slip_path").eq("id", slipRoute[1]).maybeSingle();
          if (error) throw error;
          order = data;
        } else order = (await readLocalOrders()).find((entry) => entry.id === slipRoute[1]);
        if (!order?.payment_slip_path) { response.writeHead(404); response.end("ไม่พบสลิป"); return; }
        if (supabaseConfigured()) {
          const { data, error } = await getServiceClient().storage.from("c4c-payment-slips").createSignedUrl(order.payment_slip_path, 600);
          if (error) throw error;
          response.writeHead(302, { location: data.signedUrl, "cache-control": "private, max-age=300" }); response.end(); return;
        }
        const filePath = resolve(paymentSlipsPath, basename(order.payment_slip_path));
        if (!filePath.startsWith(paymentSlipsPath + sep)) throw new Error("เส้นทางไฟล์ไม่ถูกต้อง");
        const data = await readFile(filePath);
        const contentType = filePath.endsWith(".png") ? "image/png" : filePath.endsWith(".webp") ? "image/webp" : "image/jpeg";
        response.writeHead(200, { "content-type": contentType, "cache-control": "private, no-store", "content-length": data.length }); response.end(data); return;
      } catch (error) { sendJson(response, 500, { error: error instanceof Error ? error.message : "เปิดสลิปไม่สำเร็จ" }); return; }
    }
    const orderUpdate = url.pathname.match(/^\/api\/admin\/orders\/([0-9a-f-]{36})$/i);
    if (orderUpdate && request.method === "PATCH") {
      try {
        const payload = await readJsonBody(request, 8 * 1024);
        const allowedStatuses = ["pending", "paid", "processing", "shipped", "completed", "cancelled"];
        if (!allowedStatuses.includes(payload.status)) throw new Error("สถานะคำสั่งซื้อไม่ถูกต้อง");
        const patch = { status: payload.status, tracking_number: String(payload.trackingNumber || "").trim().slice(0, 120), admin_note: String(payload.adminNote || "").trim().slice(0, 1000), updated_at: new Date().toISOString() };
        let data;
        let previousStatus = "";
        if (supabaseConfigured()) {
          const { data: existing } = await getServiceClient().from("orders").select("status").eq("id", orderUpdate[1]).maybeSingle();
          previousStatus = existing?.status || "";
          const { data: updated, error } = await getServiceClient().from("orders").update(patch).eq("id", orderUpdate[1]).select("*").maybeSingle();
          if (error) throw error;
          data = updated;
        } else {
          const orders = await readLocalOrders();
          const index = orders.findIndex((order) => order.id === orderUpdate[1]);
          if (index >= 0) { previousStatus = orders[index].status || ""; orders[index] = { ...orders[index], ...patch }; await saveLocalOrders(orders); data = orders[index]; }
        }
        if (!data) { sendJson(response, 404, { error: "ไม่พบคำสั่งซื้อ" }); return; }
        const emailResult = payload.sendEmail === false ? { sent: false, reason: "skipped" } : await sendOrderNotificationEmail(data, data.status);
        await sendDiscordOrderLog("status_updated", data, { previousStatus, actorEmail: adminUser?.email || "", emailResult });
        sendJson(response, 200, { ok: true, order: data, email: emailResult });
      } catch (error) { sendJson(response, 400, { error: error instanceof Error ? error.message : "อัปเดตคำสั่งซื้อไม่สำเร็จ" }); }
      return;
    }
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

  if (url.pathname === "/favicon.svg") {
    const data = await readFile(resolve(publicRoot, "favicon.svg"));
    response.writeHead(200, {
      "content-type": "image/svg+xml; charset=utf-8",
      "cache-control": "no-store, max-age=0",
      "content-length": data.length,
    });
    response.end(request.method === "HEAD" ? undefined : data);
    return;
  }

  try {
    if ((url.pathname === "/checkout" || url.pathname === "/checkout.html") && ["GET", "HEAD"].includes(request.method || "GET")) {
      let authUser = null;
      try { authUser = await currentAuthUser(request, response); } catch { authUser = null; }
      const nextTarget = sanitizeNextPath(url.search ? `/checkout${url.search}` : "/checkout", "/checkout");
      if (!isGoogleAuthenticatedUser(authUser)) {
        setAuthNextCookie(response, nextTarget);
        const loginLocation = nextTarget === "/checkout" ? "/account?next=/checkout" : `/account?next=${encodeURIComponent(nextTarget)}`;
        response.writeHead(302, { location: loginLocation, "cache-control": "private, no-store, max-age=0" });
        response.end();
        return;
      }
      const html = await readFile(resolve(publicRoot, "checkout.html"));
      response.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "private, no-store, max-age=0", "content-length": html.length });
      response.end(request.method === "HEAD" ? undefined : html); return;
    }
    if (url.pathname.startsWith("/c4c/")) {
      const file = resolve(publicRoot, url.pathname.slice(1));
      if (!file.startsWith(publicRoot + sep)) throw new Error("Invalid local asset path");
      const data = await readFile(file);
      const isCode = /\.(?:js|css)$/i.test(file);
      response.writeHead(200, {
        "content-type": mime[extname(file).toLowerCase()] || "application/octet-stream",
        "cache-control": isCode ? "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400" : "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
        "content-length": data.length,
      });
      response.end(request.method === "HEAD" ? undefined : data);
      return;
    }

    const quickViewMatch = url.pathname.match(/^\/api\/products\/([a-z0-9-]+)$/i);
    if (quickViewMatch && request.method === "GET") {
      const config = await readProductConfig();
      const product = config.products.find((item) => item.handle === quickViewMatch[1] && item.visible);
      if (!product) { sendJson(response, 404, { error: "ไม่พบสินค้า" }); return; }
      sendJson(response, 200, { product: graphProduct(product) }, "public, max-age=0, s-maxage=30, stale-while-revalidate=120");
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
        "cache-control": "public, max-age=31536000, immutable",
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

    if (url.pathname === "/" && ["GET", "HEAD"].includes(request.method || "GET")) {
      if (!cachedIndexHtml || !isProduction) cachedIndexHtml = await readFile(resolve(publicRoot, "index.html"));
      response.writeHead(200, {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300",
        "content-length": cachedIndexHtml.length,
      });
      response.end(request.method === "HEAD" ? undefined : cachedIndexHtml);
      return;
    }

    if (url.pathname.startsWith("/api/") || (!String(request.headers.accept || "").includes("text/html") && String(request.headers.accept || "").includes("application/json"))) {
      response.writeHead(404, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
      response.end(request.method === "HEAD" ? undefined : JSON.stringify({ error: "ไม่พบหน้าที่ต้องการ" }));
      return;
    }

    const notFoundHtml = Buffer.from(localNotFoundPage());
    response.writeHead(404, { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=0, s-maxage=60", "content-length": notFoundHtml.length });
    response.end(request.method === "HEAD" ? undefined : notFoundHtml);
  } catch (error) {
    console.error("Bundle runner request failed:", error);
    response.writeHead(502, { "content-type": "text/plain; charset=utf-8" });
    response.end("Unable to load the local Shopify Supply bundle or its route data.");
  }
}

export { handleRequest };

if (!process.env.VERCEL) {
  createServer((request, response) => {
    handleRequest(request, response).catch((error) => {
      console.error("Request handler failed:", error);
      if (response.headersSent) { response.end(); return; }
      sendJson(response, 500, { error: "เกิดข้อผิดพลาดระหว่างประมวลผลคำขอ" });
    });
  }).listen(port, "0.0.0.0", () => {
    console.log(`C4C Store local preview: http://localhost:${port}/`);
    startStorefrontRealtime();
  });
}
