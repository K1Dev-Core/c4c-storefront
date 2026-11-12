(() => {
  const products = Object.create(null);
  const handlesByC4cTitleAndPrice = Object.create(null);

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  const formatMoney = (amount, currency = "THB") => currency === "THB"
    ? `฿${Number(amount).toFixed(2)}`
    : new Intl.NumberFormat("th-TH", { style: "currency", currency }).format(Number(amount));
  let productCatalogLoaded = false;
  let productCatalogSettled = false;
  let productSizeSets = [];
  function warmProductImages(config, allImages = false) {
    const urls = (config.products || []).flatMap((product) => {
      const images = [...(product.images || []), product.frameImage, product.sideImage].filter((image, index, list) => image?.url && list.findIndex((candidate) => candidate?.url === image.url) === index);
      return images.slice(0, allImages ? 4 : 1).map((image) => image.url);
    });
    for (const url of urls) {
      if (window.__c4cWarmedImages?.has(url)) continue;
      window.__c4cWarmedImages ||= new Set();
      window.__c4cWarmedImages.add(url);
      const image = new Image();
      image.decoding = "async";
      image.fetchPriority = "low";
      image.src = url;
    }
  }
  function applyProductConfig(config) {
    if (!config || !Array.isArray(config.products) || config.products.length === 0) throw new Error("ไม่พบสินค้าในแคตตาล็อก");
    for (const handle of Object.keys(products)) delete products[handle];
    for (const handle of Object.keys(handlesByC4cTitleAndPrice)) delete handlesByC4cTitleAndPrice[handle];
    for (const product of config.products || []) {
      if (!product.visible) continue;
      const images = product.images || [];
      const gallery = [...images, product.frameImage, product.sideImage]
        .filter((image, index, list) => image?.url && list.findIndex((candidate) => candidate?.url === image.url) === index);
      products[product.handle] = { ...product, name: product.name, image: images[0]?.url || "", back: images[1]?.url || images[0]?.url || "", price: Number(product.price).toFixed(2), gallery };
      handlesByC4cTitleAndPrice[`${product.name}|${Number(product.price).toFixed(2)}`] = product.handle;
    }
    productSizeSets = config.sizeSets || [];
    window.C4CProducts = config.products || [];
    window.C4CSizeSets = productSizeSets;
    window.C4CStorefrontSettings = config.storefront || {};
    productCatalogLoaded = true;
    productCatalogSettled = true;
  }
  if (!document.getElementById("c4c-catalog-guard-styles")) {
    const catalogGuardStyles = document.createElement("style");
    catalogGuardStyles.id = "c4c-catalog-guard-styles";
    catalogGuardStyles.textContent = `.performance-pack__grid-apparel-template-1,.performance-pack__grid-apparel-template-2,.performance-pack__grid-apparel-template-3{visibility:hidden!important}.c4c-catalog-ready .performance-pack__grid-apparel-template-1,.c4c-catalog-ready .performance-pack__grid-apparel-template-2,.c4c-catalog-ready .performance-pack__grid-apparel-template-3{visibility:visible!important}.c4c-catalog-error{position:fixed;inset:var(--top-nav-height,0px) 0 0;z-index:2147482999;display:grid;place-items:center;padding:24px;background:#080808;color:#f2f0e8;font-family:inherit;text-align:center}.c4c-catalog-error[hidden]{display:none}.c4c-catalog-error__panel{width:min(520px,100%);padding:clamp(24px,5vw,48px);border:1px solid #555;background:linear-gradient(145deg,#171717,#090909)}.c4c-catalog-error__panel h1{margin:0 0 12px;font-size:clamp(24px,4vw,36px)}.c4c-catalog-error__panel p{margin:0 0 24px;color:#c9c6bd;line-height:1.7}.c4c-catalog-error__panel button{min-height:48px;padding:10px 24px;border:1px solid #fc44a1;background:#fc44a1;color:#090909;font:inherit;font-weight:700;cursor:pointer}.c4c-catalog-error__panel button:hover{background:#ffb1d6;border-color:#ffb1d6}`;
    (document.head || document.documentElement).append(catalogGuardStyles);
  }
  function showCatalogError() {
    const show = () => {
      if (document.querySelector(".c4c-catalog-error")) return;
      const panel = document.createElement("section");
      panel.className = "c4c-catalog-error";
      panel.setAttribute("role", "alert");
      panel.innerHTML = `<div class="c4c-catalog-error__panel"><h1>โหลดสินค้าไม่สำเร็จ</h1><p>เชื่อมต่อรายการสินค้าไม่ได้ในตอนนี้ โปรดลองโหลดหน้านี้ใหม่</p><button type="button">โหลดหน้าใหม่</button></div>`;
      panel.querySelector("button").addEventListener("click", () => window.location.reload());
      document.body.append(panel);
    };
    if (document.body) show(); else document.addEventListener("DOMContentLoaded", show, { once: true });
  }
  window.C4CShowCatalogError = showCatalogError;
  const productConfigReady = window.C4CProductConfigPromise || (window.C4CProductConfigPromise = fetch("/api/products", { cache: "no-store", signal: AbortSignal.timeout(15000) }).then((response) => {
    if (!response.ok) throw new Error("โหลดรายการสินค้าไม่สำเร็จ");
    return response.json();
  }).then((config) => {
    applyProductConfig(config);
    return config;
  }).catch((error) => { console.error("C4C product catalog:", error); productCatalogSettled = true; showCatalogError(); return null; }));
  window.addEventListener("c4c:products-updated", (event) => { if (event.detail?.products) applyProductConfig(event.detail); });

  const styles = `
    .c4c-qv-backdrop{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;overflow:auto;padding:clamp(10px,2vw,24px);background:#050505c9;backdrop-filter:blur(14px)}
    .c4c-qv{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);gap:clamp(22px,3vw,48px);width:min(1480px,100%);height:min(94dvh,950px);min-height:0;overflow:hidden;padding:clamp(18px,2.2vw,34px);border:1px solid #666;border-radius:0;background:radial-gradient(ellipse at 0 0,rgba(252,68,161,.13),transparent 25%),radial-gradient(ellipse at 100% 100%,rgba(252,68,161,.11),transparent 26%),repeating-linear-gradient(135deg,transparent 0 115px,rgba(255,255,255,.018) 116px 117px),linear-gradient(145deg,#171717,#090909 65%,#111);box-shadow:0 24px 90px #000c,inset 0 0 0 1px #ffffff0c;color:#f2f0e8;font-family:inherit}
    .c4c-qv-gallery{position:relative;display:grid;grid-template-columns:clamp(56px,5.5vw,76px) minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:clamp(10px,1.5vw,22px);min-width:0;min-height:0;height:100%;align-self:stretch;overflow:hidden;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:grab}
    .c4c-qv-thumbnails{position:relative;z-index:2;grid-column:1;grid-row:1;display:flex;flex-direction:column;gap:8px;min-width:0;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#fc44a1 #242424;padding:2px}
    .c4c-qv-thumb{display:grid;place-items:center;flex:0 0 clamp(56px,5.5vw,76px);width:100%;height:clamp(56px,5.5vw,76px);min-height:0;overflow:hidden;padding:4px;border:1px solid #777;border-radius:0;background:#f2f0e8;cursor:pointer;transition:border-color .18s ease,transform .18s ease}
    .c4c-qv-thumb img{display:block;width:100%;height:100%;object-fit:contain}
    .c4c-qv-thumb[aria-current=true]{border:2px solid #fc44a1;box-shadow:0 0 16px #fc44a155}
    .c4c-qv-gallery:active{cursor:grabbing}
    .c4c-qv-track{position:relative;z-index:0;display:flex;grid-column:2;grid-row:1;width:100%;height:100%;min-width:0;min-height:0;transition:transform .42s cubic-bezier(.22,.7,.2,1);will-change:transform}
    .c4c-qv-slide{box-sizing:border-box;flex:0 0 100%;display:grid;place-items:center;min-width:0;max-width:100%;height:100%;min-height:0;overflow:hidden;padding:12px;border:1px solid #555;border-radius:0;background:#f2f0e8}
    .c4c-qv-slide.is-loading:after{content:"";position:absolute;width:34px;height:34px;border:3px solid #1113;border-top-color:#fc44a1;border-radius:50%;animation:c4c-qv-spin .75s linear infinite;pointer-events:none}.c4c-qv-slide{position:relative}.c4c-qv-slide.is-loaded:after,.c4c-qv-slide.is-error:after{display:none}@keyframes c4c-qv-spin{to{transform:rotate(360deg)}}
    .c4c-qv-image{opacity:0;transition:opacity .16s ease}.c4c-qv-image.is-ready{opacity:1}
    .c4c-qv-pending{display:inline-flex;align-items:center;gap:8px}.c4c-qv-pending:before{content:"";width:14px;height:14px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:c4c-qv-spin .75s linear infinite}
    .c4c-qv-loading-backdrop{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:20px;background:#050505d9;backdrop-filter:blur(10px);color:#f2f0e8}.c4c-qv-loading{display:grid;justify-items:center;gap:12px;width:min(360px,100%);padding:34px 24px;border:1px solid #666;background:linear-gradient(145deg,#171717,#090909);text-align:center}.c4c-qv-loading strong{font-size:20px}.c4c-qv-loading>span:not(.c4c-qv-loading-spinner){color:#bbb;font-size:14px}.c4c-qv-loading-spinner{width:42px;height:42px;border:3px solid #ffffff30;border-top-color:#fc44a1;border-radius:50%;animation:c4c-qv-spin .7s linear infinite}.c4c-qv-loading button{margin-top:6px;padding:9px 18px;border:1px solid #777;background:transparent;color:inherit;font:inherit;cursor:pointer}
    .c4c-qv .c4c-qv-image{display:block;width:100%;height:100%;max-width:100%;max-height:100%;object-fit:contain!important;object-position:center}
    .c4c-qv-nav{position:absolute;top:50%;z-index:1;display:grid;place-items:center;width:42px;height:42px;border:0;border-radius:0;background:transparent;color:#fff;font-size:24px;line-height:1;transform:translateY(-50%);cursor:pointer;transition:background .18s ease,color .18s ease}
    .c4c-qv-nav:hover,.c4c-qv-nav:focus-visible{background:transparent;color:#fc44a1}
    .c4c-qv-prev{left:calc(clamp(64px,7vw,96px) + clamp(10px,1.5vw,22px) + 12px)}.c4c-qv-next{right:12px}
    .c4c-qv-pagination{position:absolute;inset:auto 12px 12px auto;display:flex;gap:8px}
    .c4c-qv-dot{width:8px;height:8px;padding:0;border:1px solid #fff;background:#555;border-radius:50%;cursor:pointer}
    .c4c-qv-dot[aria-current=true]{width:22px;border-color:#fc44a1;background:#fc44a1;border-radius:8px}
    .c4c-qv-count{position:absolute;top:12px;right:12px;padding:6px 10px;border:1px solid #ffffff35;border-radius:0;background:#090909c9;color:#fff;font-size:12px}
    .c4c-qv-info{position:relative;display:flex;flex-direction:column;justify-content:center;gap:clamp(18px,2.5vh,28px);min-width:0;min-height:0;overflow:auto;padding:44px clamp(4px,1.2vw,20px) 24px 0;scrollbar-width:thin;scrollbar-color:#fc44a1 #222}
    .c4c-qv-title{margin:0;font-size:clamp(23px,2.4vw,40px);font-weight:700;line-height:1.3}
    .c4c-qv-price{margin:12px 0 0;color:#fc44a1;font-size:clamp(26px,3vw,44px);font-weight:700;line-height:1.2}
    .c4c-qv-product-head{padding-bottom:20px;border-bottom:1px solid #555}
    .c4c-qv-option-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
    .c4c-qv-label{font-size:17px;font-weight:600}
    .c4c-qv-size-guide{display:flex;align-items:center;gap:7px;padding:6px 0;border:0;background:none;color:#fc44a1;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
    .c4c-qv-sizes{display:grid;grid-template-columns:repeat(var(--c4c-size-count,5),minmax(0,1fr));gap:clamp(4px,.7vw,8px);margin-top:10px}
    .c4c-qv-measurements{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}
    .c4c-qv-measure{display:flex;align-items:center;gap:10px;min-width:0;padding:10px 12px;border:1px solid #555;background:#ffffff05;color:#f2f0e8}
    .c4c-qv-measure svg{width:20px;height:20px;flex:none;color:#fc44a1}
    .c4c-qv-measure span{display:grid;gap:1px;min-width:0}.c4c-qv-measure small{color:#aaa;font-size:12px}.c4c-qv-measure strong{font-size:14px;font-variant-numeric:tabular-nums}
    .c4c-qv-size-extra{margin-top:10px;color:#c9c6bd;font-size:13px;line-height:1.55}
    .c4c-qv-size,.c4c-qv-close{border:1px solid #eee9;padding:12px 18px;background:transparent;color:inherit;font:inherit;cursor:pointer;transition:background .18s ease,color .18s ease,border-color .18s ease}
    .c4c-qv-size{display:grid;place-content:center;justify-items:center;gap:2px;width:100%;min-width:0;min-height:42px;padding:5px 2px;border-radius:0;font-size:clamp(12px,1.15vw,15px);line-height:1.1;white-space:nowrap}.c4c-qv-size small{font-size:10px;line-height:1.1;color:#fc44a1}.c4c-qv-size[aria-pressed=true] small,.c4c-qv-size:hover small{color:#090909}
    .c4c-qv-size[aria-pressed=true],.c4c-qv-size:hover{border-color:#fc44a1;background:#fc44a1;color:#090909}.c4c-qv-close:hover,.c4c-qv-close:focus-visible{background:transparent;color:#fc44a1}
    .c4c-qv-quantity-row{display:flex;align-items:center;flex-wrap:wrap;gap:14px;margin-top:18px}
    .c4c-qv-quantity{display:inline-flex;align-items:center;overflow:hidden;border:1px solid #666;border-radius:0}
    .c4c-qv-quantity button{width:42px;height:40px;border:0;background:transparent;color:inherit;font:inherit;font-size:22px;cursor:pointer}
    .c4c-qv-quantity output{display:grid;place-items:center;width:48px;height:40px;border-inline:1px solid #444;font-variant-numeric:tabular-nums}
    .c4c-qv-stock{display:flex;align-items:center;gap:8px;color:#e4e2dc;font-size:14px}
    .c4c-qv-stock i{width:10px;height:10px;border-radius:50%;background:#00d477;box-shadow:0 0 10px #00d47777}
    .c4c-qv-actions{display:grid;margin-top:2px;padding-bottom:18px;border-bottom:1px solid #555}
    .c4c-qv-add{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;min-height:62px;border:1px solid #fc44a1;border-radius:0;background:linear-gradient(100deg,#fc2994,#ff42ab);color:#090909;font:inherit;font-size:18px;font-weight:700;cursor:pointer;transition:filter .18s ease,transform .18s ease}
    .c4c-qv-add:hover,.c4c-qv-add:focus-visible{background:#ffb1d6;color:#090909;border-color:#ffb1d6}
    .c4c-qv-add:disabled{opacity:.55;cursor:wait}
    .c4c-qv-close{position:absolute;top:18px;right:18px;z-index:3;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:0;background:transparent;color:#f2f0e8;font-size:32px;line-height:1}
    .c4c-qv-description{color:#c9c6bd;font-size:16px;line-height:1.75;white-space:normal}.c4c-qv-description span{display:block}.c4c-qv-description strong{color:#f2f0e8;font-weight:600}
    .c4c-qv-addon{display:grid;grid-template-columns:52px minmax(0,1fr) 20px;align-items:center;gap:10px;margin-top:10px;padding:9px 10px;border:1px solid #555;background:#ffffff05;cursor:pointer}.c4c-qv-addon img{width:52px;height:46px;object-fit:contain}.c4c-qv-addon-copy{display:grid;gap:3px;min-width:0}.c4c-qv-addon-title{display:flex;align-items:center;flex-wrap:wrap;gap:7px}.c4c-qv-addon-copy strong{font-size:14px;line-height:1.3}.c4c-qv-addon-copy small{color:#c9c6bd;font-size:12px;line-height:1.35}.c4c-qv-addon-tag{display:inline-flex;width:max-content;padding:0 6px;border:1px solid #fc44a1;color:#fc44a1;font-size:10px;line-height:1.5}.c4c-qv-addon input{width:19px;height:19px;margin:0;accent-color:#fc44a1}.c4c-qv-addon:has(input:checked){border-color:#fc44a1;background:#fc44a10d}
    .c4c-cart-backdrop{position:fixed;inset:0;z-index:2147483001;background:#000b;backdrop-filter:blur(8px);display:flex;justify-content:flex-end}
    .c4c-cart{width:min(520px,100vw);height:100%;overflow:auto;overscroll-behavior:contain;background:#090909;color:#f2f0e8;border-left:1px solid #555;font-family:inherit}
    .c4c-cart-head{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;padding:22px 24px;background:#090909;border-bottom:1px solid #444}
    .c4c-cart-head h2{margin:0;font-size:24px;font-weight:600}
    .c4c-cart-close{display:grid;place-items:center;width:42px;height:42px;border:1px solid #777;background:transparent;color:#fff;cursor:pointer}
    .c4c-cart-lines{padding:8px 24px}
    .c4c-cart-line{display:grid;grid-template-columns:92px 1fr auto;gap:16px;align-items:center;padding:18px 0;border-bottom:1px solid #333}
    .c4c-cart-line img{width:92px;height:92px;object-fit:contain;background:#151515}
    .c4c-cart-line h3{margin:0;font-size:16px;line-height:1.4}
    .c4c-cart-line p{margin:5px 0 0;font-size:14px;color:#c9c6bd}
    .c4c-cart-remove{display:grid;place-items:center;width:36px;height:36px;border:0;background:transparent;color:#c9c6bd;cursor:pointer}
    .c4c-cart-remove:hover{color:#fc44a1}
    .c4c-cart-content{min-height:calc(100% - 88px);display:flex;flex-direction:column}
    .c4c-cart-empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;min-height:60vh;padding:48px 28px;text-align:center;color:#ddd}
    .c4c-cart-empty-icon{width:58px;height:58px;margin-bottom:6px;color:#fc44a1}
    .c4c-cart-empty h3{margin:0;color:#f2f0e8;font-size:clamp(23px,5vw,30px);line-height:1.35;font-weight:600}
    .c4c-cart-empty p{margin:0;color:#c9c6bd;font-size:16px;line-height:1.6}
    .c4c-cart-shop{margin-top:12px;min-width:210px;padding:14px 22px;border:1px solid #f2f0e8;background:#f2f0e8;color:#090909;font:inherit;font-size:17px;font-weight:600;cursor:pointer;transition:background .18s ease,color .18s ease,border-color .18s ease}
    .c4c-cart-shop:hover,.c4c-cart-shop:focus-visible{border-color:#fc44a1;background:#fc44a1;color:#090909}
    .c4c-cart-foot{display:grid;grid-template-columns:1fr auto;align-items:center;gap:18px;padding:22px 24px;border-top:1px solid #444;font-size:18px}
    .c4c-cart-checkout{grid-column:1/-1;width:100%;min-height:56px;border:1px solid #fc44a1;background:#fc44a1;color:#090909;font:inherit;font-size:17px;font-weight:700;cursor:pointer;transition:background .18s ease,color .18s ease,border-color .18s ease}
    .c4c-cart-checkout:hover,.c4c-cart-checkout:focus-visible{border-color:#ffb1d6;background:#ffb1d6;color:#090909}
    .c4c-cart-checkout-note{grid-column:1/-1;margin:0;color:#c9c6bd;font-size:14px;line-height:1.6}
    .c4c-checkout-form{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px}
    .c4c-checkout-form label{display:grid;gap:4px;color:#ccc;font-size:13px}
    .c4c-checkout-form label.wide{grid-column:1/-1}
    .c4c-checkout-form input{min-width:0;width:100%;padding:10px;border:1px solid #555;border-radius:0;background:#111;color:#fff;font:inherit}
    .c4c-checkout-form button{grid-column:1/-1;width:100%;min-height:52px;border:1px solid #fc44a1;background:#fc44a1;color:#090909;font:inherit;font-weight:700;cursor:pointer}
    .c4c-checkout-form button:hover{background:#ffb1d6;border-color:#ffb1d6}
    .c4c-checkout-form button:disabled{opacity:.6;cursor:wait}
    @media(max-width:760px){.c4c-qv-backdrop{align-items:flex-start;padding:10px}.c4c-qv{display:flex;flex-direction:column;gap:0;width:100%;height:calc(100dvh - 20px);min-height:0;padding:12px;border-radius:0;overflow:auto;overscroll-behavior:contain}.c4c-qv-gallery{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;flex:0 0 min(58dvh,590px);height:min(58dvh,590px);min-height:300px;gap:10px;padding:42px 0 0}.c4c-qv-track{grid-column:1;grid-row:1}.c4c-qv-thumbnails{grid-column:1;grid-row:2}.c4c-qv-prev{left:10px}.c4c-qv-slide{min-height:240px;border-radius:0}.c4c-qv-thumbnails{grid-column:1;grid-row:2;display:flex;flex-direction:row;gap:8px;overflow-x:auto;overflow-y:hidden;padding:2px 0 5px}.c4c-qv-thumb{box-sizing:border-box;flex:0 0 clamp(42px,7vw,56px)!important;width:clamp(42px,7vw,56px)!important;min-width:clamp(42px,7vw,56px)!important;height:clamp(42px,7vw,56px)!important;border-radius:0}.c4c-qv-info{flex:1 0 auto;gap:18px;overflow:visible;padding:22px 2px 10px}.c4c-qv-product-head{padding-bottom:16px}.c4c-qv-title{font-size:clamp(22px,6.3vw,32px);padding-right:36px}.c4c-qv-price{margin-top:7px;font-size:clamp(27px,8vw,38px)}.c4c-qv-description{font-size:14px}.c4c-qv-option-head{align-items:flex-start}.c4c-qv-sizes{gap:4px;margin-top:8px}.c4c-qv-size{min-height:38px;padding:4px 1px;font-size:clamp(10px,3.1vw,13px)}.c4c-qv-size small{font-size:9px}.c4c-qv-addon{grid-template-columns:44px minmax(0,1fr) 18px;gap:8px;margin-top:8px;padding:7px 8px}.c4c-qv-addon img{width:44px;height:40px}.c4c-qv-addon-copy strong{font-size:13px}.c4c-qv-addon-copy small{font-size:11px}.c4c-qv-addon input{width:17px;height:17px}.c4c-qv-measure{padding:8px}.c4c-qv-measure svg{width:18px;height:18px}.c4c-qv-measure strong{font-size:13px}.c4c-qv-quantity-row{gap:12px;margin-top:14px}.c4c-qv-stock{font-size:12px}.c4c-qv-add{min-height:56px}.c4c-qv-close{top:12px;right:12px;width:38px;height:38px;background:transparent}.c4c-qv-nav{width:38px;height:38px}.c4c-qv-count{top:50px;right:8px;bottom:auto;font-size:11px}.c4c-qv-pagination{display:none}.c4c-cart-head{padding:18px}.c4c-cart-content{min-height:calc(100% - 78px)}.c4c-cart-empty{min-height:calc(100dvh - 78px);padding:32px 22px}.c4c-cart-lines{padding:8px 18px}.c4c-cart-line{grid-template-columns:72px 1fr auto;gap:12px}.c4c-cart-line img{width:72px;height:72px}}
    @media(max-width:380px){.c4c-qv-backdrop{padding:0}.c4c-qv{height:100dvh;border-radius:0;border-inline:0}.c4c-qv-gallery{flex-basis:54dvh;height:54dvh}}
    @media(min-width:761px) and (max-height:720px){.c4c-qv{height:96dvh;padding:16px;gap:20px}.c4c-qv-info{gap:12px;padding-top:40px}.c4c-qv-description{font-size:14px}.c4c-qv-product-head{padding-bottom:12px}.c4c-qv-size{min-height:38px}.c4c-qv-add{min-height:52px}}
    @media(min-width:761px) and (max-width:1000px){.c4c-qv{grid-template-columns:minmax(0,1fr) minmax(300px,.85fr);gap:28px;padding:36px}.c4c-qv-info{padding-right:18px}}
  `;

  function installOverlayStyles() {
    if (document.getElementById("c4c-qv-styles")) return;
    const style = document.createElement("style");
    style.id = "c4c-qv-styles";
    style.textContent = styles;
    document.head.append(style);
  }

  function openQuickView(button) {
    installOverlayStyles();
    document.querySelector(".c4c-qv-loading-backdrop button")?.click();
    button?.removeAttribute("aria-busy");
    button?.querySelector(".c4c-qv-pending")?.remove();
    if (button) delete button.dataset.c4cPending;
    const card = button.closest(".performance-pack__product-name-and-price") || button.closest("article") || button.parentElement;
    const originalTitle = card.querySelector(".performance-pack__product-name")?.textContent?.trim();
    const productLink = card.querySelector('a[href*="/products/"]');
    const c4cTitle = card.innerText.match(/เสื้อยืด C4C Club — [^\n]+/)?.[0]?.trim();
    const amount = card.innerText.match(/(?:\$|฿)\s*([\d.]+)/)?.[1];
    const handle = button.dataset.c4cHandle || handlesByC4cTitleAndPrice[`${c4cTitle}|${amount}`] || productLink?.getAttribute("href")?.split("/products/")[1]?.split(/[?#/]/)[0];
    console.info("C4C quick view", originalTitle, handle);
    const product = handle ? products[handle] : null;
    if (!product) { showCatalogError(); return; }
    const backdrop = document.createElement("div");
    backdrop.className = "c4c-qv-backdrop";
    backdrop.setAttribute("role", "presentation");
    const gallerySource = product.gallery?.length ? product.gallery : [{ url: product.image, alt: `${product.name} ด้านหน้า` }];
    const modelImageIndex = gallerySource.findIndex((image) => image.url === product.sideImage?.url || /นายแบบ|นางแบบ|model/i.test(`${image.alt || ""} ${image.url || ""}`));
    const shirtGalleryImages = modelImageIndex > 0
      ? [gallerySource[modelImageIndex], ...gallerySource.filter((_, index) => index !== modelImageIndex)]
      : gallerySource;
    const makeGalleryImages = (includeAddon) => {
      if (!includeAddon || !product.addon?.enabled) return shirtGalleryImages;
      const braceletImages = [
        { url: product.addon.image || "/c4c/addons/c4c-code-bracelet.webp", alt: "ริสแบนด์ C4C 2026" },
        { url: product.addon.wornImage || "/c4c/addons/c4c-code-bracelet-worn.webp", alt: "ริสแบนด์ C4C 2026 เมื่อสวมใส่" },
      ];
      return [...shirtGalleryImages, ...braceletImages.filter((image) => image.url && !shirtGalleryImages.some((shirtImage) => shirtImage.url === image.url))];
    };
    let galleryImages = makeGalleryImages(Boolean(product.addon?.enabled));
    const gallerySlides = galleryImages.map((image, index) => `<div class="c4c-qv-slide is-loading"><img class="c4c-qv-image" draggable="false" data-src="${escapeHtml(image.url)}" alt="${escapeHtml(image.alt || `${product.name} ภาพที่ ${index + 1}`)}" decoding="async"></div>`).join("");
    const galleryThumbs = galleryImages.map((image, index) => {
      const thumbnailUrl = image.url.replace(/c4c-tee-side-([a-z-]+)\.webp$/, "c4c-tee-side-$1-thumb.webp");
      return `<button class="c4c-qv-thumb" type="button" data-gallery-index="${index}" aria-label="ดูภาพที่ ${index + 1}: ${escapeHtml(image.alt || product.name)}" aria-current="${index === 0}"><img src="${escapeHtml(thumbnailUrl)}" alt="" loading="lazy" decoding="async"></button>`;
    }).join("");
    const sizeSet = productSizeSets.find((set) => set.id === product.sizeSetId);
    const productSizes = sizeSet?.rows?.length ? sizeSet.rows.map((row) => row.size) : (product.sizes?.length ? product.sizes : ["S", "M", "L", "XL", "XXL"]);
    const measurementsFor = (size) => sizeSet?.rows?.find((row) => row.size === size);
    const initialMeasurement = measurementsFor(productSizes[0]);
    const measurementMarkup = sizeSet ? `<div class="c4c-qv-measurements" aria-live="polite"><div class="c4c-qv-measure"><i data-lucide="ruler" aria-hidden="true"></i><span><small>รอบอก</small><strong data-measurement="chest">${escapeHtml(initialMeasurement?.chest || "—")}${initialMeasurement?.chest ? ` ${escapeHtml(sizeSet.unit)}` : ""}</strong></span></div><div class="c4c-qv-measure"><i data-lucide="move-vertical" aria-hidden="true"></i><span><small>ความยาว</small><strong data-measurement="length">${escapeHtml(initialMeasurement?.length || "—")}${initialMeasurement?.length ? ` ${escapeHtml(sizeSet.unit)}` : ""}</strong></span></div></div>${sizeSet.tags?.length ? `<div class="c4c-qv-size-extra">${sizeSet.tags.map(escapeHtml).join(" · ")}</div>` : ""}${sizeSet.notes ? `<div class="c4c-qv-size-extra">${escapeHtml(sizeSet.notes)}</div>` : ""}` : "";
    const sizeSetDetails = sizeSet ? [
      sizeSet.description ? `<span>${escapeHtml(sizeSet.description)}</span>` : "",
      sizeSet.material ? `<span><strong>เนื้อผ้า:</strong> ${escapeHtml(sizeSet.material)}</span>` : "",
      sizeSet.fit ? `<span><strong>ทรงเสื้อ:</strong> ${escapeHtml(sizeSet.fit)}</span>` : "",
      sizeSet.care ? `<span><strong>การดูแล:</strong> ${escapeHtml(sizeSet.care)}</span>` : "",
      ...(sizeSet.tags || []).map((tag) => `<span>${escapeHtml(tag)}</span>`),
      sizeSet.notes ? `<span>${escapeHtml(sizeSet.notes)}</span>` : "",
    ].filter(Boolean) : [];
    const productDescription = sizeSetDetails.join("");
    backdrop.innerHTML = `<section class="c4c-qv" role="dialog" aria-modal="true" aria-label="ดูสินค้า ${escapeHtml(product.name)}">
      <button class="c4c-qv-close" type="button" aria-label="ปิดหน้าต่างสินค้า">×</button>
      <div class="c4c-qv-gallery" aria-label="ภาพสินค้า เลื่อนดูภาพต่าง ๆ">
        <div class="c4c-qv-thumbnails">${galleryThumbs}</div>
        <div class="c4c-qv-track">${gallerySlides}</div>
        <button class="c4c-qv-nav c4c-qv-prev" type="button" aria-label="ดูภาพก่อนหน้า">‹</button><button class="c4c-qv-nav c4c-qv-next" type="button" aria-label="ดูภาพถัดไป">›</button>
        <div class="c4c-qv-count" aria-live="polite">1 / ${galleryImages.length}</div>
      </div>
      <div class="c4c-qv-info"><div class="c4c-qv-product-head"><h2 class="c4c-qv-title">${escapeHtml(product.name)}</h2><p class="c4c-qv-price" data-unit-price>${formatMoney(product.price, product.currency)}</p>${productDescription ? `<p class="c4c-qv-description">${productDescription}</p>` : ""}</div>
        <div><div class="c4c-qv-option-head"><span class="c4c-qv-label">ขนาด</span></div><div class="c4c-qv-sizes" role="group" aria-label="เลือกไซซ์สินค้า" style="--c4c-size-count:${Math.max(1, Math.min(productSizes.length, 8))}">${productSizes.map((size, index) => { const adjustment = Number(measurementsFor(size)?.priceAdjustment || 0); return `<button class="c4c-qv-size" type="button" aria-pressed="${index === 0}" data-size="${escapeHtml(size)}">${escapeHtml(size)}${adjustment ? `<small>+${adjustment}</small>` : ""}</button>`; }).join("")}</div>${measurementMarkup}
        ${product.addon?.enabled ? `<label class="c4c-qv-addon"><img src="${escapeHtml(product.addon.image || "/c4c/addons/c4c-code-bracelet.webp")}" alt="${escapeHtml(product.addon.imageAlt || product.addon.name || "ริสแบนด์ C4C")}" loading="lazy" decoding="async"><span class="c4c-qv-addon-copy"><span class="c4c-qv-addon-title"><strong>${escapeHtml(product.addon.name || "ริสแบนด์ C4C")}</strong><span class="c4c-qv-addon-tag">คุ้มกว่า</span></span><small>เพิ่ม ${formatMoney(Number(product.addon.price || 0), product.currency)} · เลือกเพิ่มในออเดอร์นี้</small></span><input type="checkbox" class="c4c-qv-addon-check" checked aria-label="เพิ่มริสแบนด์ C4C"></label>` : ""}
        <div class="c4c-qv-quantity-row"><span class="c4c-qv-label">จำนวน</span><div class="c4c-qv-quantity" aria-label="จำนวนสินค้า"><button type="button" data-quantity="decrease" aria-label="ลดจำนวน">−</button><output aria-live="polite">1</output><button type="button" data-quantity="increase" aria-label="เพิ่มจำนวน">+</button></div>${product.available ? "" : '<span class="c4c-qv-stock">สินค้าหมดชั่วคราว</span>'}</div></div>
        <div class="c4c-qv-actions">
          <button class="c4c-qv-add" type="button" ${product.available ? "" : "disabled"}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.5L22 8H6"/><circle cx="10" cy="21" r="1"/><circle cx="19" cy="21" r="1"/></svg><span>ใส่ตะกร้า</span></button>
        </div>

      </div>
    </section>`;

    document.body.append(backdrop);
    if (window.lucide) window.lucide.createIcons({ root: backdrop, attrs: { "stroke-width": 1.8 } });
    else if (!document.querySelector('script[data-c4c-lucide]')) { const iconScript = document.createElement("script"); iconScript.src = "/__external/unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js"; iconScript.dataset.c4cLucide = "true"; iconScript.onload = () => window.lucide?.createIcons({ root: backdrop, attrs: { "stroke-width": 1.8 } }); document.head.append(iconScript); }
    document.body.style.overflow = "hidden";
    const gallery = backdrop.querySelector(".c4c-qv-gallery");
    const track = gallery.querySelector(".c4c-qv-track");
    let thumbs = [...gallery.querySelectorAll(".c4c-qv-thumb")];
    const thumbnails = gallery.querySelector(".c4c-qv-thumbnails");
    const count = gallery.querySelector(".c4c-qv-count");
    const quantityOutput = backdrop.querySelector(".c4c-qv-quantity output");
    let quantity = 1;
    const addonCheck = backdrop.querySelector(".c4c-qv-addon-check");
    const updateDisplayedPrice = (size = backdrop.querySelector('.c4c-qv-size[aria-pressed="true"]')?.dataset.size || productSizes[0]) => {
      const sizeAdjustment = Number(measurementsFor(size)?.priceAdjustment || 0);
      const unitPrice = Number(product.price) + sizeAdjustment + (addonCheck?.checked ? Number(product.addon?.price || 0) : 0);
      const priceNode = backdrop.querySelector("[data-unit-price]");
      if (priceNode) priceNode.textContent = formatMoney(unitPrice, product.currency);
    };
    updateDisplayedPrice();
    let slideIndex = 0;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let pointerActive = false;
    let autoplay;
    const showSlide = (index) => {
      slideIndex = (index + galleryImages.length) % galleryImages.length;
      const activeImage = track.children[slideIndex]?.querySelector(".c4c-qv-image");
      if (activeImage && !activeImage.dataset.loaded) {
        activeImage.dataset.loaded = "true";
        activeImage.fetchPriority = "high";
        activeImage.addEventListener("load", () => { activeImage.classList.add("is-ready"); activeImage.closest(".c4c-qv-slide")?.classList.replace("is-loading", "is-loaded"); }, { once: true });
        activeImage.addEventListener("error", () => { activeImage.closest(".c4c-qv-slide")?.classList.replace("is-loading", "is-error"); }, { once: true });
        activeImage.src = activeImage.dataset.src;
        if (activeImage.complete && activeImage.naturalWidth > 0) {
          activeImage.classList.add("is-ready");
          activeImage.closest(".c4c-qv-slide")?.classList.replace("is-loading", "is-loaded");
        }
      }
      track.style.transform = `translateX(-${slideIndex * 100}%)`;
      thumbs.forEach((thumb, thumbIndex) => thumb.setAttribute("aria-current", String(thumbIndex === slideIndex)));
      count.textContent = `${slideIndex + 1} / ${galleryImages.length}`;
    };
    const refreshGalleryForAddon = () => {
      const activeImageUrl = galleryImages[slideIndex]?.url;
      galleryImages = makeGalleryImages(Boolean(addonCheck?.checked));
      track.innerHTML = galleryImages.map((image, index) => `<div class="c4c-qv-slide is-loading"><img class="c4c-qv-image" draggable="false" data-src="${escapeHtml(image.url)}" alt="${escapeHtml(image.alt || `${product.name} ภาพที่ ${index + 1}`)}" decoding="async"></div>`).join("");
      thumbnails.innerHTML = galleryImages.map((image, index) => {
        const thumbnailUrl = image.url.replace(/c4c-tee-side-([a-z-]+)\.webp$/, "c4c-tee-side-$1-thumb.webp");
        return `<button class="c4c-qv-thumb" type="button" data-gallery-index="${index}" aria-label="ดูภาพที่ ${index + 1}: ${escapeHtml(image.alt || product.name)}" aria-current="false"><img src="${escapeHtml(thumbnailUrl)}" alt="" loading="lazy" decoding="async"></button>`;
      }).join("");
      thumbs = [...gallery.querySelectorAll(".c4c-qv-thumb")];
      const preservedIndex = galleryImages.findIndex((image) => image.url === activeImageUrl);
      slideIndex = preservedIndex >= 0 ? preservedIndex : 0;
      showSlide(slideIndex);
      startAutoplay();
    };
    addonCheck?.addEventListener("change", () => { updateDisplayedPrice(); refreshGalleryForAddon(); });
    const stopAutoplay = () => window.clearTimeout(autoplay);
    const startAutoplay = () => {
      stopAutoplay();
      autoplay = window.setTimeout(() => {
        showSlide(slideIndex + 1);
        startAutoplay();
      }, 6500);
    };
    gallery.querySelector(".c4c-qv-prev").addEventListener("click", () => { showSlide(slideIndex - 1); startAutoplay(); });
    gallery.querySelector(".c4c-qv-next").addEventListener("click", () => { showSlide(slideIndex + 1); startAutoplay(); });
    thumbnails.addEventListener("click", (event) => {
      const thumb = event.target.closest(".c4c-qv-thumb");
      if (!thumb) return;
      showSlide(Number(thumb.dataset.galleryIndex));
      startAutoplay();
    });
    gallery.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button")) { pointerActive = false; return; }
      pointerActive = true;
      pointerStartX = event.clientX;
      pointerStartY = event.clientY;
      gallery.setPointerCapture?.(event.pointerId);
    });
    gallery.addEventListener("pointerup", (event) => {
      if (!pointerActive) return;
      pointerActive = false;
      const deltaX = event.clientX - pointerStartX;
      const deltaY = event.clientY - pointerStartY;
      if (Math.abs(deltaX) > 36 && Math.abs(deltaX) > Math.abs(deltaY)) {
        showSlide(slideIndex + (deltaX < 0 ? 1 : -1));
        startAutoplay();
      }
    });
    gallery.addEventListener("pointercancel", () => { pointerActive = false; });
    gallery.addEventListener("dragstart", (event) => event.preventDefault());
    gallery.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      showSlide(slideIndex + (event.key === "ArrowRight" ? 1 : -1));
      startAutoplay();
    });
    gallery.addEventListener("mouseenter", stopAutoplay);
    gallery.addEventListener("mouseleave", startAutoplay);
    gallery.addEventListener("focusin", stopAutoplay);
    gallery.addEventListener("focusout", startAutoplay);
    showSlide(0);
    if ("requestIdleCallback" in window) window.requestIdleCallback(() => warmProductImages({ products: [product] }, true), { timeout: 800 });
    else window.setTimeout(() => warmProductImages({ products: [product] }, true), 100);
    startAutoplay();
    const close = () => {
      stopAutoplay();
      backdrop.remove();
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
    const onKeyDown = (event) => { if (event.key === "Escape") close(); };
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop || event.target.closest(".c4c-qv-close")) close();
      const sizeButton = event.target.closest(".c4c-qv-size");
      if (sizeButton) { backdrop.querySelectorAll(".c4c-qv-size").forEach((item) => item.setAttribute("aria-pressed", String(item === sizeButton))); updateMeasurements(sizeButton.dataset.size); updateDisplayedPrice(sizeButton.dataset.size); }
      const quantityButton = event.target.closest("[data-quantity]");
      if (quantityButton) {
        quantity = Math.max(1, Math.min(99, quantity + (quantityButton.dataset.quantity === "increase" ? 1 : -1)));
        quantityOutput.value = String(quantity);
        quantityOutput.textContent = String(quantity);
      }
      if (event.target.closest(".c4c-qv-add")) {
        const size = backdrop.querySelector('.c4c-qv-size[aria-pressed="true"]')?.dataset.size || "M";
        addCartItem(handle, size, quantity, Boolean(addonCheck?.checked));
        close();
        openCart();
      }
    });
    const updateMeasurements = (size) => {
      const row = measurementsFor(size);
      for (const key of ["chest", "length"]) {
        const target = backdrop.querySelector(`[data-measurement="${key}"]`);
        if (target) target.textContent = row?.[key] ? `${row[key]} ${sizeSet.unit}` : "—";
      }
    };
    backdrop.querySelectorAll(".c4c-qv-size").forEach((sizeButton) => {
      sizeButton.addEventListener("mouseenter", () => updateMeasurements(sizeButton.dataset.size));
      sizeButton.addEventListener("focus", () => updateMeasurements(sizeButton.dataset.size));
      sizeButton.addEventListener("mouseleave", () => updateMeasurements(backdrop.querySelector('.c4c-qv-size[aria-pressed="true"]')?.dataset.size || productSizes[0]));
      sizeButton.addEventListener("blur", () => updateMeasurements(backdrop.querySelector('.c4c-qv-size[aria-pressed="true"]')?.dataset.size || productSizes[0]));
    });
    document.addEventListener("keydown", onKeyDown);
    backdrop.querySelector(".c4c-qv-close").focus();
  }

  function showQuickViewLoading(button) {
    if (document.querySelector(".c4c-qv-loading-backdrop")) return;
    installOverlayStyles();
    const loading = document.createElement("div");
    loading.className = "c4c-qv-loading-backdrop";
    loading.innerHTML = `<section class="c4c-qv-loading" role="dialog" aria-modal="true" aria-label="กำลังโหลดสินค้า"><span class="c4c-qv-loading-spinner" aria-hidden="true"></span><strong>กำลังโหลดสินค้า</strong><span>กำลังเตรียมภาพและรายละเอียด</span><button type="button" aria-label="ยกเลิก">ยกเลิก</button></section>`;
    loading.querySelector("button").addEventListener("click", () => {
      loading.remove();
      button?.removeAttribute("aria-busy");
      button?.querySelector(".c4c-qv-pending")?.remove();
      queuedQuickViewButton = null;
      document.body.style.overflow = "";
    });
    const cancelOnEscape = (event) => {
      if (event.key !== "Escape") return;
      loading.remove();
      button?.removeAttribute("aria-busy");
      button?.querySelector(".c4c-qv-pending")?.remove();
      queuedQuickViewButton = null;
      document.body.style.overflow = "";
      document.removeEventListener("keydown", cancelOnEscape);
    };
    loading.querySelector("button").addEventListener("click", () => document.removeEventListener("keydown", cancelOnEscape), { once: true });
    document.addEventListener("keydown", cancelOnEscape);
    document.body.append(loading);
    document.body.style.overflow = "hidden";
  }

  // Wait for React hydration before mounting the modal, but show an immediate
  // loading state while the catalog request is still in flight.
  let storefrontReady = false;
  let queuedQuickViewButton = null;
  const markStorefrontReady = () => {
    if (storefrontReady || !window.__c4cLenis) return;
    storefrontReady = true;
    const pendingButton = queuedQuickViewButton;
    if (pendingButton?.isConnected) {
      if (productCatalogSettled) { openQuickView(pendingButton); queuedQuickViewButton = null; }
      else showQuickViewLoading(pendingButton);
    }
    window.clearInterval(readinessPoll);
  };
  const readinessPoll = window.setInterval(markStorefrontReady, 40);
  productConfigReady.finally(() => {
    const pendingButton = queuedQuickViewButton;
    if (storefrontReady && pendingButton?.isConnected) openQuickView(pendingButton);
  });
  markStorefrontReady();

  // If React replaces the document tree during recovery, never leave the page
  // scroll-locked after its overlay was detached.
  const overlayGuard = new MutationObserver(() => {
    const body = document.body;
    if (body && !document.querySelector(".c4c-qv-backdrop, .c4c-qv-loading-backdrop, .c4c-cart-backdrop") && body.style.overflow === "hidden") {
      body.style.overflow = "";
    }
  });
  overlayGuard.observe(document.documentElement, { childList: true, subtree: true });

  const CART_KEY = "c4c-store-cart";
  function readCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (!Array.isArray(saved)) return [];
      const validItems = saved.filter((item) => item && typeof item.handle === "string" && typeof item.size === "string");
      return validItems
        .filter((item) => !productCatalogLoaded || (products[item.handle] && products[item.handle].sizes?.includes(item.size)))
        .map((item) => ({ handle: item.handle, size: item.size, quantity: Math.max(1, Math.min(99, Number(item.quantity) || 1)), addon: Boolean(item.addon) }));
    } catch { return []; }
  }
  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    updateCartBadge();
  }
  function addCartItem(handle, size, quantity = 1, addon = false) {
    const items = readCart();
    const existing = items.find((item) => item.handle === handle && item.size === size && item.addon === addon);
    if (existing) existing.quantity = Math.min(99, existing.quantity + quantity);
    else items.push({ handle, size, quantity, addon });
    saveCart(items);
  }
  function updateCartBadge() {
    const total = readCart().reduce((sum, item) => sum + item.quantity, 0);
    const cartButton = [...document.querySelectorAll("header button")].find((button) => button.innerText.includes("ตะกร้าสินค้า") || button.querySelector('[aria-label="ตะกร้าสินค้า"]'));
    const badge = cartButton?.querySelector(".tag, .bg-aloe");
    if (!badge) return;
    badge.textContent = String(total);
    badge.style.cssText = total ? "display:flex;width:20px;height:20px;background:#fc44a1;color:#090909;font-size:11px;" : "display:none;width:0;height:0";
  }
  async function openCart() {
    // Cart reads must wait for the server catalog; otherwise the initial
    // localStorage entries are mistaken for invalid products during hydration.
    await productConfigReady;
    installOverlayStyles();
    document.querySelector(".c4c-cart-backdrop")?.remove();
    const backdrop = document.createElement("div");
    backdrop.className = "c4c-cart-backdrop";
    backdrop.innerHTML = `<aside class="c4c-cart" role="dialog" aria-modal="true" aria-label="ตะกร้าสินค้า"><div class="c4c-cart-head"><h2>ตะกร้าสินค้า</h2><button class="c4c-cart-close" type="button" aria-label="ปิดตะกร้า"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m18 6-12 12M6 6l12 12"/></svg></button></div><div class="c4c-cart-content"></div></aside>`;
    document.body.append(backdrop);
    document.body.style.overflow = "hidden";
    const close = () => { backdrop.remove(); document.body.style.overflow = ""; document.removeEventListener("keydown", onKeyDown); };
    const onKeyDown = (event) => { if (event.key === "Escape") close(); };
    const render = () => {
      const items = readCart();
      const content = backdrop.querySelector(".c4c-cart-content");
      if (!items.length) { content.innerHTML = `<div class="c4c-cart-empty"><svg class="c4c-cart-empty-icon" aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 17h32l-3 26H11L8 17Z"/><path d="M17 18v-5a7 7 0 0 1 14 0v5"/><path d="M18 27c1.5 2 3.5 3 6 3s4.5-1 6-3"/></svg><h3>ยังไม่มีสินค้าในตะกร้า</h3><p>ยังเลือกไม่ถูกใช่ไหม? เลือกเสื้อ C4C ที่ชอบแล้วกลับมาได้เลย</p><button class="c4c-cart-shop" type="button">เลือกดูสินค้า</button></div>`; return; }
      const currency = products[items[0].handle].currency;
      const sizePriceAdjustment = (product, size) => Number(productSizeSets.find((set) => set.id === product.sizeSetId)?.rows.find((row) => row.size === size)?.priceAdjustment || 0);
      const total = items.reduce((sum, item) => { const product = products[item.handle]; return sum + (Number(product.price) + sizePriceAdjustment(product, item.size) + (item.addon && product.addon?.enabled ? Number(product.addon.price || 0) : 0)) * item.quantity; }, 0);
      content.innerHTML = `<div class="c4c-cart-lines">${items.map((item, index) => { const product = products[item.handle]; const sizeAdjustment = sizePriceAdjustment(product, item.size); const unitPrice = Number(product.price) + sizeAdjustment + (item.addon && product.addon?.enabled ? Number(product.addon.price || 0) : 0); return `<article class="c4c-cart-line"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}"><div><h3>${escapeHtml(product.name)}</h3><p>ไซซ์ ${escapeHtml(item.size)}${sizeAdjustment ? ` · เพิ่ม ${formatMoney(sizeAdjustment, product.currency)}` : ""} · จำนวน ${item.quantity}${item.addon && product.addon?.enabled ? ` · ${escapeHtml(product.addon.name || "ริสแบนด์ C4C")}` : ""}</p><p>${formatMoney(unitPrice * item.quantity, product.currency)}</p></div><button class="c4c-cart-remove" type="button" data-remove-index="${index}" aria-label="ลบ ${escapeHtml(product.name)}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3"/></svg></button></article>`; }).join("")}</div><div class="c4c-cart-foot"><span>ยอดรวม</span><strong>${formatMoney(total, currency)}</strong><button class="c4c-cart-checkout" type="button" ${window.C4CStorefrontSettings?.sellingEnabled === false ? "disabled" : ""}>${window.C4CStorefrontSettings?.sellingEnabled === false ? "ร้านปิดรับคำสั่งซื้อ" : "ดำเนินการสั่งซื้อ"}</button></div>`;
    };
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop || event.target.closest(".c4c-cart-close")) { close(); return; }
      if (event.target.closest(".c4c-cart-shop")) {
        close();
        document.querySelector(".performance-pack__grid-apparel-template-1")?.scrollIntoView({ behavior: "smooth", block: "center", inline: "start" });
        return;
      }
      if (event.target.closest(".c4c-cart-checkout")) {
        window.location.assign("/checkout");
        return;
      }
      const remove = event.target.closest("[data-remove-index]");
      if (remove) { const items = readCart(); items.splice(Number(remove.dataset.removeIndex), 1); saveCart(items); render(); }
    });
    document.addEventListener("keydown", onKeyDown);
    render();
    backdrop.querySelector(".c4c-cart-close").focus();
  }

  // Capture before React so a hydration mismatch in the downloaded bundle cannot
  // turn the Quick View interaction into the generic server-error screen.
  document.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.closest("header") && (button.innerText.includes("ตะกร้าสินค้า") || button.querySelector('[aria-label="ตะกร้าสินค้า"]'))) {
      event.preventDefault();
      event.stopImmediatePropagation();
      openCart();
      return;
    }
    if (button.textContent.trim() === "ดูสินค้า" || button.textContent.trim() === "QUICK VIEW") {
      event.preventDefault();
      event.stopImmediatePropagation();
      installOverlayStyles();
      if (storefrontReady) { if (button.isConnected) openQuickView(button); }
      else {
        queuedQuickViewButton = button;
        button.setAttribute("aria-busy", "true");
        button.dataset.c4cPending = "true";
        if (!button.querySelector(".c4c-qv-pending")) {
          const pending = document.createElement("span");
          pending.className = "c4c-qv-pending";
          pending.setAttribute("aria-label", "กำลังเปิดสินค้า");
          button.append(pending);
        }
        if (storefrontReady && !productCatalogSettled) showQuickViewLoading(button);
      }
    } else return;
  }, true);
  document.addEventListener("pointerover", (event) => {
    const button = event.target.closest("button[data-c4c-handle]");
    if (!button) return;
    const product = products[button.dataset.c4cHandle];
    if (product) warmProductImages({ products: [product] }, true);
  }, { passive: true });
  document.addEventListener("focusin", (event) => {
    const button = event.target.closest("button[data-c4c-handle]");
    const product = button && products[button.dataset.c4cHandle];
    if (product) warmProductImages({ products: [product] }, true);
  });
  document.addEventListener("DOMContentLoaded", updateCartBadge);
  updateCartBadge();
  productConfigReady.then(updateCartBadge);
})();
