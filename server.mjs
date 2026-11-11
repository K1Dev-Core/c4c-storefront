import { createServer } from "node:http";
import { readFile, mkdir, stat, writeFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("./", import.meta.url));
const publicRoot = resolve(root, "public");
const upstreamOrigin = "https://shopify.supply";
const port = Number(process.env.PORT || 4173);
const c4cQuickViewProducts = {
  "the-mvp-crew": ["เสื้อยืด C4C Club — สีดำ", "/c4c/black.png", "45.00"],
  "sprint-quarter-zip": ["เสื้อยืด C4C Club — สีขาว", "/c4c/white.png", "50.00"],
  "velocity-long-sleeve-tee": ["เสื้อยืด C4C Club — สีเลือดหมู", "/c4c/burgundy.png", "30.00"],
  "front-runner-tee": ["เสื้อยืด C4C Club — สีชมพู", "/c4c/pink.png", "25.00"],
  "power-on-tee": ["เสื้อยืด C4C Club — สีน้ำเงินกรมท่า", "/c4c/navy.png", "25.00"],
  "commerce-champion-tee": ["เสื้อยืด C4C Club — สีเหลือง", "/c4c/yellow.png", "25.00"],
  "shopify-moves-hat": ["เสื้อยืด C4C Club — สีดำ", "/c4c/black.png", "20.00"],
  "power-moves-duffel": ["เสื้อยืด C4C Club — สีขาว", "/c4c/white.png", "40.00"],
  "launch-pads": ["เสื้อยืด C4C Club — สีเลือดหมู", "/c4c/burgundy.png", "10.00"],
};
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

createServer(async (request, response) => {
  const url = new URL(request.url || "/", `http://localhost:${port}`);
  if (url.pathname === "/health") {
    response.writeHead(200, { "content-type": "text/plain" });
    response.end("ok");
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
      const handle = quickViewMatch[1];
      const item = c4cQuickViewProducts[handle];
      if (!item) {
        response.writeHead(404, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
        response.end(JSON.stringify({ error: "Product not found" }));
        return;
      }
      const [title, imageUrl, amount] = item;
      const [width, height] = imageUrl.endsWith("burgundy.png") || imageUrl.endsWith("yellow.png")
        ? [1086, 1448]
        : [1024, 1536];
      const image = { id: `c4c-${handle}`, url: imageUrl, altText: title, width, height };
      const sizes = ["S", "M", "L", "XL"];
      const variants = sizes.map((size) => ({
        id: `gid://shopify/ProductVariant/C4C-${handle}-${size}`,
        title: size,
        availableForSale: true,
        price: { amount, currencyCode: "USD" },
        image,
        selectedOptions: [{ name: "Size", value: size }],
      }));
      const requestedSize = url.searchParams.get("Size");
      const product = {
        id: `gid://shopify/Product/C4C-${handle}`,
        handle,
        title,
        descriptionHtml: "<p>เสื้อยืดชมรมวิทยาการคอมพิวเตอร์ มมส. C4C</p>",
        availableForSale: true,
        featuredImage: image,
        images: { nodes: [image] },
        media: { nodes: [{ id: image.id, mediaContentType: "IMAGE", image, alt: title }] },
        options: [{ name: "Size", values: sizes }],
        variants: { nodes: variants },
        selectedVariant: variants.find((variant) => variant.selectedOptions[0].value === requestedSize) || variants[0],
      };
      response.writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
      response.end(JSON.stringify({ product }));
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
}).listen(port, "0.0.0.0", () => {
  console.log(`C4C Store local preview: http://localhost:${port}/`);
});
