(() => {
  window.C4CStorefrontSettings ||= { sellingEnabled: true };
  const listRoot = () => document.querySelector(".overflow-auto .flex.w-max.h-full.overflow-y-hidden");
  const getMoney = (product) => product.currency === "THB" ? `฿${Number(product.price).toFixed(2)}` : new Intl.NumberFormat("th-TH", { style: "currency", currency: product.currency }).format(Number(product.price));
  const setText = (node, value) => { if (node && node.textContent !== value) node.textContent = value; };

  function createSlide(product) {
    const slide = document.createElement("section");
    slide.className = "c4c-config-product-slide";
    slide.dataset.c4cConfigHandle = product.handle;
    slide.dataset.configSignature = JSON.stringify(product);
    const image = document.createElement("img"); image.src = product.images[0]?.url || ""; image.alt = product.images[0]?.alt || product.name;
    const info = document.createElement("div");
    const eyebrow = document.createElement("p"); eyebrow.textContent = product.color || "C4C Store";
    const title = document.createElement("h2"); title.textContent = product.name;
    const price = document.createElement("p"); price.className = "c4c-config-product-price"; price.textContent = getMoney(product);
    const description = document.createElement("p"); description.textContent = product.description;
    const sizes = document.createElement("p"); sizes.textContent = `ไซซ์ ${product.sizes.join(" · ")}`;
    const button = document.createElement("button"); button.type = "button"; button.textContent = "ดูสินค้า"; button.dataset.c4cHandle = product.handle;
    info.append(eyebrow, title, price, description, sizes, button); slide.append(image, info);
    return slide;
  }

  function installStyles() {
    if (document.getElementById("c4c-config-product-styles")) return;
    const style = document.createElement("style");
    style.id = "c4c-config-product-styles";
    style.textContent = `.c4c-config-product-slide{width:100vw;min-width:100vw;height:100%;padding:clamp(24px,7vw,100px);display:grid;grid-template-columns:minmax(0,1.1fr) minmax(260px,.9fr);align-items:center;gap:clamp(20px,5vw,80px);background:radial-gradient(ellipse at 18% 55%,#242424,#080808 70%);color:#f1efe7}.c4c-config-product-slide>img{width:100%;height:min(72vh,760px);object-fit:contain}.c4c-config-product-slide h2{font-size:clamp(28px,5vw,72px);line-height:1.15;margin:8px 0}.c4c-config-product-slide p{font-size:clamp(16px,1.7vw,22px);max-width:35ch}.c4c-config-product-slide .c4c-config-product-price{font-size:clamp(22px,2.8vw,38px)}.c4c-config-product-slide button{margin-top:20px;padding:14px 28px;border:0;background:#f1efe7;color:#080808;font:inherit;font-size:20px;cursor:pointer}.c4c-config-product-slide button:hover{background:#fc44a1}@media(max-width:640px){.c4c-config-product-slide{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto;gap:8px;padding:20px}.c4c-config-product-slide>img{height:45vh}.c4c-config-product-slide h2{font-size:28px}.c4c-config-product-slide p{margin:8px 0}}`;
    document.head.append(style);
  }

  function applyConfig(config) {
    if (!config || !Array.isArray(config.products) || config.products.filter((product) => product.visible).length === 0) throw new Error("Product catalog is empty");
    window.C4CProducts = config.products || [];
    window.C4CProductConfig = config;
    window.C4CStorefrontSettings = { sellingEnabled: true, ...(config.storefront || {}) };
    installStyles();
    const productMap = new Map(config.products.map((product) => [product.handle, product]));
    const handled = new Set();
    const grids = [...document.querySelectorAll(".performance-pack__grid-apparel-template-1,.performance-pack__grid-apparel-template-2,.performance-pack__grid-apparel-template-3")];
    const assigned = new Map();
    grids.forEach((grid, index) => {
      // The original bundle has nine Shopify cards and no C4C handles for three
      // of our colors. Treat its first eight card slots as the configurable catalog.
      const model = grid.querySelector("[data-model-handle]");
      const product = config.products[index];
      if (!product || !product.visible || !model) { grid.hidden = true; return; }
      const handle = product.handle;
      assigned.set(handle, { model, grid });
      grid.hidden = false;
      handled.add(handle);
      if (model.dataset.modelHandle !== handle) model.dataset.modelHandle = handle;
      const name = product.name;
      const amount = getMoney(product);
      const frontImage = product.frameImage || product.images[0];
      const sideImage = product.sideImage || product.images[0];
      const modelImage = model.querySelector("img");
      if (modelImage && frontImage) {
        if (modelImage.getAttribute("src") !== frontImage.url) modelImage.setAttribute("src", frontImage.url);
        if (modelImage.getAttribute("srcset") && modelImage.getAttribute("srcset") !== frontImage.url) modelImage.setAttribute("srcset", frontImage.url);
        if (modelImage.alt !== (frontImage.alt || name)) modelImage.alt = frontImage.alt || name;
      }
      grid.querySelectorAll(".image-placeholder > img").forEach((image) => {
        if (frontImage && image.getAttribute("src") !== frontImage.url) image.setAttribute("src", frontImage.url);
        if (image.alt !== (frontImage?.alt || name)) image.alt = frontImage?.alt || name;
      });
      grid.querySelectorAll(".performance-pack__product-name").forEach((node) => { setText(node, name); node.dataset.productName = name; });
      grid.querySelectorAll(".performance-pack__product-name-and-price").forEach((card) => {
        const title = card.querySelector(".performance-pack__product-name");
        const price = title?.nextElementSibling;
        if (price) setText(price, amount);
        const button = card.querySelector("button");
        if (button) { if (button.dataset.c4cHandle !== handle) button.dataset.c4cHandle = handle; setText(button, window.C4CStorefrontSettings.sellingEnabled === false ? "ปิดรับออเดอร์" : product.available ? "ดูสินค้า" : "สินค้าหมด"); button.disabled = window.C4CStorefrontSettings.sellingEnabled === false || !product.available; }
      });
      grid.querySelectorAll(".md\\:hidden").forEach((card) => {
        const title = card.querySelector(".mb-1"); setText(title, name);
        const price = title?.nextElementSibling; if (price) setText(price, amount);
        const button = card.querySelector("button");
        if (button) { if (button.dataset.c4cHandle !== handle) button.dataset.c4cHandle = handle; setText(button, window.C4CStorefrontSettings.sellingEnabled === false ? "ปิดรับออเดอร์" : product.available ? "ดูสินค้า" : "สินค้าหมด"); button.disabled = window.C4CStorefrontSettings.sellingEnabled === false || !product.available; }
      });
      grid.querySelectorAll(".performance-pack__shoppable-image").forEach((image) => {
        if (sideImage && image.getAttribute("src") !== sideImage.url) image.setAttribute("src", sideImage.url);
        image.alt = sideImage?.alt || name;
        image.closest("picture")?.querySelectorAll("source").forEach((source) => source.setAttribute("srcset", sideImage?.url || ""));
      });
    });

    // Do not append unrelated cards beside the original horizontal product scene.
    // The source bundle already provides nine slots; use eight for the catalog and
    // hide the rest so the configured items retain the existing interaction.
    window.dispatchEvent(new CustomEvent("c4c:products-updated", { detail: config }));
    window.dispatchEvent(new CustomEvent("c4c:storefront-updated", { detail: config.storefront || {} }));
    document.documentElement.classList.add("c4c-catalog-ready");
    document.querySelector(".c4c-catalog-error")?.remove();
  }

  const productConfigRequest = window.C4CProductConfigPromise || (window.C4CProductConfigPromise = fetch("/api/products", { signal: AbortSignal.timeout(8000) }).then((response) => {
    if (!response.ok) throw new Error("Product config request failed");
    return response.json();
  }));
  let reactHydrated = Boolean(window.__c4cReactHydrated);
  let pendingConfig = null;
  const applyWhenHydrated = (config) => {
    if (!config) return;
    if (!reactHydrated) { pendingConfig = config; return; }
    requestAnimationFrame(() => {
      try { applyConfig(config); }
      catch (error) { console.error("C4C product config:", error); window.C4CShowCatalogError?.(); }
    });
  };
  window.addEventListener("c4c:react-hydrated", () => {
    reactHydrated = true;
    if (pendingConfig) { const config = pendingConfig; pendingConfig = null; applyWhenHydrated(config); }
  }, { once: true });
  productConfigRequest.then(applyWhenHydrated).catch((error) => { console.error("C4C product config:", error); window.C4CShowCatalogError?.(); });

  const isLocalHost = ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);
  if (isLocalHost) {
    const liveUpdates = new EventSource("/api/storefront/events");
    liveUpdates.onmessage = (event) => {
      try { applyWhenHydrated(JSON.parse(event.data)); }
      catch (error) { console.error("C4C live storefront update:", error); }
    };
  } else {
    let lastRefreshAt = Date.now();
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "visible" || Date.now() - lastRefreshAt < 120000) return;
      lastRefreshAt = Date.now();
      fetch("/api/products", { signal: AbortSignal.timeout(8000) })
        .then((response) => (response.ok ? response.json() : null))
        .then((config) => { if (config) applyWhenHydrated(config); })
        .catch(() => {});
    });
  }

  function mountDebugVersionBadge() {
    if (document.getElementById("c4c-debug-version")) return;
    const badge = document.createElement("div");
    badge.id = "c4c-debug-version";
    badge.textContent = "v2.10 · hex-a413";
    badge.setAttribute("aria-hidden", "true");
    badge.style.cssText = "position:fixed;right:10px;bottom:8px;z-index:40;padding:2px 7px;border:1px solid rgba(255,255,255,0.14);background:rgba(10,10,12,0.68);color:rgba(243,240,233,0.58);font:500 10px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:0.06em;pointer-events:none;user-select:none;backdrop-filter:blur(4px)";
    document.body.append(badge);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountDebugVersionBadge, { once: true });
  else mountDebugVersionBadge();

  window.setTimeout(() => {
    if (!window.__c4cReactHydrated && !document.querySelector(".c4c-catalog-error")) window.C4CShowCatalogError?.();
  }, 20000);
})();
