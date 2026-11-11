(() => {
  const byId = (id) => document.getElementById(id);
  const form = byId("product-form");
  const state = { products: [], currency: "THB" };
  let selected = "";
  const status = (message, error = false) => { byId("status").textContent = message; byId("status").style.color = error ? "#ff9b9b" : "#9fdbb2"; };
  const activeProduct = () => state.products.find((product) => product.handle === selected);
  const imageLines = (product) => product.images.map((image) => `${image.url} | ${image.alt || ""}`).join("\n");

  function saveFormToState() {
    const product = activeProduct();
    if (!product) return;
    product.handle = byId("handle").value.trim();
    product.sku = byId("sku").value.trim();
    product.name = byId("name").value.trim();
    product.description = byId("description").value.trim();
    product.price = Number(byId("price").value);
    product.currency = byId("currency").value;
    product.color = byId("color").value.trim();
    product.sizes = byId("sizes").value.split(",").map((value) => value.trim()).filter(Boolean);
    product.details = { material: byId("material").value.trim(), fit: byId("fit").value.trim(), care: byId("care").value.trim() };
    product.visible = byId("visible").checked;
    product.available = byId("available").checked;
    product.featured = byId("featured").checked;
    product.frameImage = { url: byId("frame-url").value.trim(), alt: byId("frame-alt").value.trim() };
    product.sideImage = { url: byId("side-url").value.trim(), alt: byId("side-alt").value.trim() };
    product.images = byId("images").querySelector("textarea").value.split("\n").map((line) => line.trim()).filter(Boolean).map((line) => {
      const [url, ...alt] = line.split("|");
      return { url: url.trim(), alt: alt.join("|").trim() };
    });
    selected = product.handle;
  }

  function renderList() {
    const list = byId("product-list");
    list.replaceChildren(...state.products.map((product) => {
      const button = document.createElement("button");
      button.className = "product-choice";
      button.type = "button";
      button.setAttribute("aria-pressed", String(product.handle === selected));
      const image = document.createElement("img");
      image.src = product.images[0]?.url || "";
      image.alt = "";
      const name = document.createElement("span");
      name.textContent = `${product.name || "สินค้าใหม่"}${product.visible ? "" : " · ซ่อน"}`;
      button.append(image, name);
      button.addEventListener("click", () => { saveFormToState(); selected = product.handle; renderForm(); });
      return button;
    }));
  }

  function renderForm() {
    const product = activeProduct();
    if (!product) { form.hidden = true; renderList(); return; }
    form.hidden = false;
    const values = { handle: product.handle, sku: product.sku, name: product.name, description: product.description, price: product.price, currency: product.currency || state.currency, color: product.color, sizes: product.sizes.join(", "), material: product.details?.material, fit: product.details?.fit, care: product.details?.care, "frame-url": product.frameImage?.url || product.images[0]?.url, "frame-alt": product.frameImage?.alt || product.images[0]?.alt, "side-url": product.sideImage?.url || product.images[0]?.url, "side-alt": product.sideImage?.alt || product.images[0]?.alt };
    for (const [id, value] of Object.entries(values)) byId(id).value = value ?? "";
    for (const field of ["visible", "available", "featured"]) byId(field).checked = Boolean(product[field]);
    const area = document.createElement("textarea");
    area.setAttribute("aria-label", "รายการรูปสินค้า");
    area.value = imageLines(product);
    byId("images").replaceChildren(area);
    renderPreview(product);
    renderList();
    status("");
  }

  function renderPreview(product) {
    const preview = byId("preview");
    const images = [
      { url: byId("frame-url").value.trim(), alt: byId("frame-alt").value.trim(), role: "ภาพกรอบ" },
      { url: byId("side-url").value.trim(), alt: byId("side-alt").value.trim(), role: "ภาพข้าง" },
      ...(product.images || []).map((image, index) => ({ ...image, role: `Modal ${index + 1}` })),
    ].filter((image) => image?.url);
    preview.replaceChildren(...images.map((image) => {
      const item = document.createElement("figure"); item.style.cssText = "margin:0;display:grid;gap:4px;text-align:center";
      const img = document.createElement("img"); img.src = image.url; img.alt = image.alt || image.role;
      const caption = document.createElement("figcaption"); caption.textContent = image.role;
      item.append(img, caption); return item;
    }));
  }

  async function load() {
    try {
      const response = await fetch("/api/products", { cache: "no-store" });
      if (!response.ok) throw new Error("โหลด config สินค้าไม่สำเร็จ");
      const config = await response.json();
      state.currency = config.currency || "THB";
      state.products = config.products || [];
      selected = state.products[0]?.handle || "";
      renderForm();
    } catch (error) { status(error.message, true); }
  }

  form.addEventListener("input", () => { const product = activeProduct(); if (product) renderPreview({ images: byId("images").querySelector("textarea").value.split("\n").filter(Boolean).map((line) => ({ url: line.split("|")[0].trim(), alt: "" })) }); });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    saveFormToState();
    const duplicate = state.products.some((product) => product.handle === selected && product.handle !== byId("handle").value.trim());
    if (duplicate) { status("รหัสสินค้านี้ถูกใช้แล้ว", true); return; }
    try {
      const response = await fetch("/api/admin/products", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(state) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "บันทึกไม่สำเร็จ");
      state.products = result.config.products;
      selected = byId("handle").value.trim();
      renderForm();
      status("บันทึกแล้ว · หน้าร้านจะอ่าน config ใหม่ทันที");
    } catch (error) { status(error.message, true); }
  });

  byId("add").addEventListener("click", () => {
    saveFormToState();
    const handle = `c4c-product-${Date.now().toString(36)}`;
    state.products.push({ handle, name: "สินค้าใหม่", description: "", price: 0, currency: state.currency, color: "", sku: "", available: true, visible: false, featured: false, sizes: ["S", "M", "L", "XL"], frameImage: { url: "/c4c/black.png", alt: "ภาพในกรอบ" }, sideImage: { url: "/c4c/black.png", alt: "ภาพด้านข้าง" }, images: [{ url: "/c4c/black.png", alt: "รูปสินค้าใน modal" }], details: { material: "", fit: "", care: "" } });
    selected = handle;
    renderForm();
  });

  byId("delete").addEventListener("click", () => {
    if (!activeProduct() || !window.confirm(`ลบ ${activeProduct().name} ออกจาก config สินค้า?`)) return;
    state.products = state.products.filter((product) => product.handle !== selected);
    selected = state.products[0]?.handle || "";
    renderForm();
    status("ลบจากรายการแล้ว · กดบันทึกเพื่อยืนยัน");
  });

  byId("upload").addEventListener("change", async (event) => {
    const files = [...event.target.files];
    for (const file of files) {
      if (file.size > 8 * 1024 * 1024) { status(`${file.name}: ไฟล์เกิน 8 MB`, true); continue; }
      try {
        const base64 = await new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result).split(",")[1]); reader.onerror = reject; reader.readAsDataURL(file); });
        const response = await fetch("/api/admin/upload", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: file.name, type: file.type, data: base64 }) });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "อัปโหลดไม่สำเร็จ");
        if (byId("upload-target").value === "frame") {
          byId("frame-url").value = result.image.url; byId("frame-alt").value = file.name;
        } else if (byId("upload-target").value === "side") {
          byId("side-url").value = result.image.url; byId("side-alt").value = file.name;
        } else {
          const area = byId("images").querySelector("textarea");
          area.value += `${area.value ? "\n" : ""}${result.image.url} | ${file.name}`;
        }
        saveFormToState(); renderPreview(activeProduct());
        status(`อัปโหลด ${file.name} แล้ว · กดบันทึกเพื่อใช้รูปนี้`);
      } catch (error) { status(error.message, true); }
    }
    event.target.value = "";
  });

  load();
})();
