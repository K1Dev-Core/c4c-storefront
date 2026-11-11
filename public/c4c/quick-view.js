(() => {
  const products = {
    "the-mvp-crew": { name: "เสื้อยืด C4C Club — สีดำ", image: "/c4c/black.png", back: "/c4c/gallery/black-back.jpg", price: "45.00" },
    "sprint-quarter-zip": { name: "เสื้อยืด C4C Club — สีขาว", image: "/c4c/white.png", back: "/c4c/gallery/white-back.jpg", price: "50.00" },
    "velocity-long-sleeve-tee": { name: "เสื้อยืด C4C Club — สีเลือดหมู", image: "/c4c/burgundy.png", back: "/c4c/gallery/burgundy-back.jpg", price: "30.00" },
    "front-runner-tee": { name: "เสื้อยืด C4C Club — สีชมพู", image: "/c4c/pink.png", back: "/c4c/gallery/pink-back.jpg", price: "25.00" },
    "power-on-tee": { name: "เสื้อยืด C4C Club — สีน้ำเงินกรมท่า", image: "/c4c/navy.png", back: "/c4c/gallery/navy-back.jpg", price: "25.00" },
    "commerce-champion-tee": { name: "เสื้อยืด C4C Club — สีเหลือง", image: "/c4c/yellow.png", back: "/c4c/gallery/yellow-back.jpg", price: "25.00" },
    "shopify-moves-hat": { name: "เสื้อยืด C4C Club — สีดำ", image: "/c4c/black.png", back: "/c4c/gallery/black-back.jpg", price: "20.00" },
    "power-moves-duffel": { name: "เสื้อยืด C4C Club — สีขาว", image: "/c4c/white.png", back: "/c4c/gallery/white-back.jpg", price: "40.00" },
    "launch-pads": { name: "เสื้อยืด C4C Club — สีเลือดหมู", image: "/c4c/burgundy.png", back: "/c4c/gallery/burgundy-back.jpg", price: "10.00" },
  };
  const handlesByOriginalTitle = {
    "The MVP Crew": "the-mvp-crew",
    "Sprint Quarter Zip": "sprint-quarter-zip",
    "Velocity Long Sleeve Tee": "velocity-long-sleeve-tee",
    "Front Runner Tee": "front-runner-tee",
    "Power On Tee": "power-on-tee",
    "Commerce Champion Tee": "commerce-champion-tee",
    "Shopify Moves Hat": "shopify-moves-hat",
    "Power Moves Duffel": "power-moves-duffel",
    "Launch Pads": "launch-pads",
  };
  const handlesByC4cTitleAndPrice = {
    "เสื้อยืด C4C Club — สีดำ|45.00": "the-mvp-crew",
    "เสื้อยืด C4C Club — สีขาว|50.00": "sprint-quarter-zip",
    "เสื้อยืด C4C Club — สีเลือดหมู|30.00": "velocity-long-sleeve-tee",
    "เสื้อยืด C4C Club — สีชมพู|25.00": "front-runner-tee",
    "เสื้อยืด C4C Club — สีน้ำเงินกรมท่า|25.00": "power-on-tee",
    "เสื้อยืด C4C Club — สีเหลือง|25.00": "commerce-champion-tee",
    "เสื้อยืด C4C Club — สีดำ|20.00": "shopify-moves-hat",
    "เสื้อยืด C4C Club — สีขาว|40.00": "power-moves-duffel",
    "เสื้อยืด C4C Club — สีเลือดหมู|10.00": "launch-pads",
  };

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  const formatMoney = (amount, currency = "THB") => currency === "THB"
    ? `฿${Number(amount).toFixed(2)}`
    : new Intl.NumberFormat("th-TH", { style: "currency", currency }).format(Number(amount));
  const productConfigReady = fetch("/api/products", { cache: "no-store" }).then((response) => {
    if (!response.ok) throw new Error("โหลดรายการสินค้าไม่สำเร็จ");
    return response.json();
  }).then((config) => {
    for (const handle of Object.keys(products)) delete products[handle];
    for (const handle of Object.keys(handlesByC4cTitleAndPrice)) delete handlesByC4cTitleAndPrice[handle];
    for (const product of config.products || []) {
      if (!product.visible) continue;
      const images = product.images || [];
      products[product.handle] = {
        ...product,
        name: product.name,
        image: images[0]?.url || "",
        back: images[1]?.url || images[0]?.url || "",
        price: Number(product.price).toFixed(2),
        gallery: images,
      };
      handlesByC4cTitleAndPrice[`${product.name}|${Number(product.price).toFixed(2)}`] = product.handle;
    }
    window.C4CProducts = config.products || [];
    return config;
  }).catch((error) => { console.error("C4C product catalog:", error); return null; });

  const styles = `
    .c4c-qv-backdrop{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:24px;background:#000b;backdrop-filter:blur(12px)}
    .c4c-qv{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(280px,.9fr);gap:32px;width:min(860px,92vw);max-height:min(90vh,760px);overflow:auto;padding:32px;background:#111;color:#f2f0e8;font-family:inherit}
    .c4c-qv-gallery{position:relative;min-width:0;align-self:center;overflow:hidden;background:#080808;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:grab}
    .c4c-qv-gallery:active{cursor:grabbing}
    .c4c-qv-track{display:flex;width:100%;transition:transform .42s cubic-bezier(.22,.7,.2,1);will-change:transform}
    .c4c-qv-slide{flex:0 0 100%;display:grid;place-items:center;min-width:0;aspect-ratio:1;background:#080808}
    .c4c-qv-image{display:block;width:100%;height:100%;object-fit:contain}
    .c4c-qv-nav{position:absolute;top:50%;z-index:1;display:grid;place-items:center;width:42px;height:42px;border:1px solid #fff9;border-radius:50%;background:#090909b8;color:#fff;font-size:24px;line-height:1;transform:translateY(-50%);cursor:pointer;transition:background .18s ease,color .18s ease}
    .c4c-qv-nav:hover,.c4c-qv-nav:focus-visible{background:#fc44a1;color:#090909}
    .c4c-qv-prev{left:12px}.c4c-qv-next{right:12px}
    .c4c-qv-pagination{position:absolute;inset:auto 0 12px;display:flex;justify-content:center;gap:8px}
    .c4c-qv-dot{width:8px;height:8px;padding:0;border:1px solid #fff;background:#555;border-radius:50%;cursor:pointer}
    .c4c-qv-dot[aria-current=true]{width:22px;border-color:#fc44a1;background:#fc44a1;border-radius:8px}
    .c4c-qv-count{position:absolute;top:12px;left:12px;padding:5px 9px;background:#090909b8;color:#fff;font-size:12px}
    .c4c-qv-info{display:flex;flex-direction:column;justify-content:center;gap:24px;padding-right:8px}
    .c4c-qv-title{margin:0;font-size:clamp(22px,3vw,34px);line-height:1.35}
    .c4c-qv-price{margin:8px 0 0;font-size:20px}
    .c4c-qv-sizes{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
    .c4c-qv-size,.c4c-qv-close,.c4c-qv-details{border:1px solid #eee9;padding:10px 16px;background:transparent;color:inherit;font:inherit;cursor:pointer}
    .c4c-qv-size[aria-pressed=true],.c4c-qv-size:hover,.c4c-qv-close:hover{border-color:#fc44a1;background:#fc44a1;color:#090909}
    .c4c-qv-actions{display:grid;gap:10px;margin-top:4px}
    .c4c-qv-add{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:54px;border:1px solid #fc44a1;background:#fc44a1;color:#090909;font:inherit;font-size:18px;font-weight:600;cursor:pointer;transition:background-color .18s ease,color .18s ease,border-color .18s ease}
    .c4c-qv-add:hover,.c4c-qv-add:focus-visible{background:#ffb1d6;color:#090909;border-color:#ffb1d6}
    .c4c-qv-add:disabled{opacity:.55;cursor:wait}
    .c4c-qv-details{display:block;background:#eeece2;color:#090909!important;text-align:center;text-decoration:none;padding:15px;transition:background-color .18s ease,color .18s ease}
    .c4c-qv-details:hover,.c4c-qv-details:focus-visible{background:#fc44a1;color:#090909!important}
    .c4c-qv-close{position:absolute;top:12px;right:12px;width:42px;height:42px;padding:0;font-size:25px;line-height:1}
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
    .c4c-cart-foot{display:flex;justify-content:space-between;padding:22px 24px;border-top:1px solid #444;font-size:18px}
    @media(max-width:640px){.c4c-qv-backdrop{padding:12px}.c4c-qv{grid-template-columns:1fr;gap:18px;width:100%;max-height:94vh;padding:16px}.c4c-qv-slide{aspect-ratio:1.05;max-height:42vh}.c4c-qv-info{gap:16px;padding:0 4px 4px}.c4c-qv-close{top:18px;right:18px;background:#111c}.c4c-qv-nav{width:38px;height:38px}.c4c-cart-head{padding:18px}.c4c-cart-content{min-height:calc(100% - 78px)}.c4c-cart-empty{min-height:calc(100dvh - 78px);padding:32px 22px}.c4c-cart-lines{padding:8px 18px}.c4c-cart-line{grid-template-columns:72px 1fr auto;gap:12px}.c4c-cart-line img{width:72px;height:72px}}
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
    const card = button.closest(".performance-pack__product-name-and-price") || button.closest("article") || button.parentElement;
    const originalTitle = card.querySelector(".performance-pack__product-name")?.textContent?.trim();
    const productLink = card.querySelector('a[href*="/products/"]');
    const c4cTitle = card.innerText.match(/เสื้อยืด C4C Club — [^\n]+/)?.[0]?.trim();
    const amount = card.innerText.match(/(?:\$|฿)\s*([\d.]+)/)?.[1];
    const handle = button.dataset.c4cHandle || handlesByC4cTitleAndPrice[`${c4cTitle}|${amount}`] || handlesByOriginalTitle[originalTitle] || productLink?.getAttribute("href")?.split("/products/")[1]?.split(/[?#/]/)[0] || Object.keys(products)[0];
    console.info("C4C quick view", originalTitle, handle);
    const product = products[handle] || products["the-mvp-crew"];
    const backdrop = document.createElement("div");
    backdrop.className = "c4c-qv-backdrop";
    backdrop.setAttribute("role", "presentation");
    const galleryImages = product.gallery?.length ? product.gallery : [{ url: product.image, alt: `${product.name} ด้านหน้า` }];
    const gallerySlides = galleryImages.map((image, index) => `<div class="c4c-qv-slide"><img class="c4c-qv-image" draggable="false" src="${escapeHtml(image.url)}" alt="${escapeHtml(image.alt || `${product.name} ภาพที่ ${index + 1}`)}"></div>`).join("");
    const galleryDots = galleryImages.map((_, index) => `<button class="c4c-qv-dot" type="button" aria-label="ดูภาพที่ ${index + 1}" aria-current="${index === 0}"></button>`).join("");
    const productSizes = product.sizes?.length ? product.sizes : ["S", "M", "L", "XL", "XXL"];
    const productDescription = [product.description, product.details?.material, product.details?.fit, product.details?.care].filter(Boolean).map(escapeHtml).join("<br>");
    backdrop.innerHTML = `<section class="c4c-qv" role="dialog" aria-modal="true" aria-label="ดูสินค้า ${escapeHtml(product.name)}">
      <button class="c4c-qv-close" type="button" aria-label="ปิดหน้าต่างสินค้า">×</button>
      <div class="c4c-qv-gallery" aria-label="ภาพสินค้า เลื่อนดูด้านหน้าและด้านหลัง">
        <div class="c4c-qv-track">${gallerySlides}</div>
        <button class="c4c-qv-nav c4c-qv-prev" type="button" aria-label="ดูภาพก่อนหน้า">‹</button><button class="c4c-qv-nav c4c-qv-next" type="button" aria-label="ดูภาพถัดไป">›</button>
        <div class="c4c-qv-count" aria-live="polite">1 / ${galleryImages.length} · ภาพที่ 1</div><div class="c4c-qv-pagination">${galleryDots}</div>
      </div>
      <div class="c4c-qv-info"><div><h2 class="c4c-qv-title">${escapeHtml(product.name)}</h2><p class="c4c-qv-price">${formatMoney(product.price, product.currency)}</p><p class="c4c-qv-description">${productDescription}</p></div>
        <div><div>เลือกไซซ์</div><div class="c4c-qv-sizes" role="group" aria-label="เลือกไซซ์สินค้า">${productSizes.map((size, index) => `<button class="c4c-qv-size" type="button" aria-pressed="${index === 0}">${escapeHtml(size)}</button>`).join("")}</div></div>
        <div class="c4c-qv-actions">
          <button class="c4c-qv-add" type="button"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.5L22 8H6"/><circle cx="10" cy="21" r="1"/><circle cx="19" cy="21" r="1"/></svg><span>ใส่ตะกร้า</span></button>
          <a class="c4c-qv-details" href="/products/${escapeHtml(handle)}">ดูรายละเอียดสินค้า</a>
        </div></div>
    </section>`;

    document.body.append(backdrop);
    document.body.style.overflow = "hidden";
    const gallery = backdrop.querySelector(".c4c-qv-gallery");
    const track = gallery.querySelector(".c4c-qv-track");
    const dots = [...gallery.querySelectorAll(".c4c-qv-dot")];
    const count = gallery.querySelector(".c4c-qv-count");
    let slideIndex = 0;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let pointerActive = false;
    let autoplay;
    const showSlide = (index) => {
      slideIndex = (index + galleryImages.length) % galleryImages.length;
      track.style.transform = `translateX(-${slideIndex * 100}%)`;
      dots.forEach((dot, dotIndex) => dot.setAttribute("aria-current", String(dotIndex === slideIndex)));
      count.textContent = `${slideIndex + 1} / ${galleryImages.length} · ${galleryImages[slideIndex]?.alt || `ภาพที่ ${slideIndex + 1}`}`;
    };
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
    dots.forEach((dot, index) => dot.addEventListener("click", () => { showSlide(index); startAutoplay(); }));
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
      if (sizeButton) backdrop.querySelectorAll(".c4c-qv-size").forEach((item) => item.setAttribute("aria-pressed", String(item === sizeButton)));
      if (event.target.closest(".c4c-qv-add")) {
        const size = backdrop.querySelector('.c4c-qv-size[aria-pressed="true"]')?.textContent || "M";
        addCartItem(handle, size);
        close();
        openCart();
      }
    });
    document.addEventListener("keydown", onKeyDown);
    backdrop.querySelector(".c4c-qv-close").focus();
  }

  // This snapshot hydrates React at `document`, so a modal inserted while the
  // initial hydration is still running can be removed with the server markup.
  // Wait until the initial client render settles before mounting overlays.
  let storefrontReady = false;
  let queuedQuickViewButton = null;
  const markStorefrontReady = () => window.setTimeout(() => {
    storefrontReady = true;
    const pendingButton = queuedQuickViewButton;
    if (pendingButton?.isConnected) productConfigReady.then(() => { if (pendingButton.isConnected) openQuickView(pendingButton); });
    queuedQuickViewButton = null;
  }, 2200);
  if (document.readyState === "complete") markStorefrontReady();
  else window.addEventListener("load", markStorefrontReady, { once: true });

  // If React replaces the document tree during recovery, never leave the page
  // scroll-locked after its overlay was detached.
  const overlayGuard = new MutationObserver(() => {
    const body = document.body;
    if (body && !document.querySelector(".c4c-qv-backdrop, .c4c-cart-backdrop") && body.style.overflow === "hidden") {
      body.style.overflow = "";
    }
  });
  overlayGuard.observe(document.documentElement, { childList: true, subtree: true });

  const CART_KEY = "c4c-store-cart";
  function readCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter((item) => products[item?.handle] && products[item.handle].sizes.includes(item?.size)).map((item) => ({ handle: item.handle, size: item.size, quantity: Math.max(1, Math.min(99, Number(item.quantity) || 1)) })) : [];
    } catch { return []; }
  }
  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    updateCartBadge();
  }
  function addCartItem(handle, size) {
    const items = readCart();
    const existing = items.find((item) => item.handle === handle && item.size === size);
    if (existing) existing.quantity = Math.min(99, existing.quantity + 1);
    else items.push({ handle, size, quantity: 1 });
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
  function openCart() {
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
      const total = items.reduce((sum, item) => sum + Number(products[item.handle].price) * item.quantity, 0);
      content.innerHTML = `<div class="c4c-cart-lines">${items.map((item, index) => { const product = products[item.handle]; return `<article class="c4c-cart-line"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}"><div><h3>${escapeHtml(product.name)}</h3><p>ไซซ์ ${escapeHtml(item.size)} · จำนวน ${item.quantity}</p><p>${formatMoney(Number(product.price) * item.quantity, product.currency)}</p></div><button class="c4c-cart-remove" type="button" data-remove-index="${index}" aria-label="ลบ ${escapeHtml(product.name)}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3"/></svg></button></article>`; }).join("")}</div><div class="c4c-cart-foot"><span>ยอดรวม</span><strong>${formatMoney(total, currency)}</strong></div>`;
    };
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop || event.target.closest(".c4c-cart-close")) { close(); return; }
      if (event.target.closest(".c4c-cart-shop")) {
        close();
        document.querySelector(".performance-pack__grid-apparel-template-1")?.scrollIntoView({ behavior: "smooth", block: "center", inline: "start" });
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
      if (storefrontReady) productConfigReady.then(() => { if (button.isConnected) openQuickView(button); });
      else queuedQuickViewButton = button;
    } else return;
  }, true);
  document.addEventListener("DOMContentLoaded", updateCartBadge);
  updateCartBadge();
  productConfigReady.then(updateCartBadge);
})();
