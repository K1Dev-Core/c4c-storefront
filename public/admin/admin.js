(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const money = (value, currency = "THB") => currency === "THB" ? `฿${Number(value || 0).toLocaleString("th-TH", { minimumFractionDigits: 2 })}` : new Intl.NumberFormat("th-TH", { style: "currency", currency }).format(Number(value || 0));
  const date = (value) => value ? new Date(value).toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "short" }) : "—";
  const labels = { pending: "รอตรวจสลิป", paid: "ตรวจสอบแล้ว", processing: "กำลังจัดเตรียม", shipped: "จัดส่งแล้ว", completed: "สำเร็จ", cancelled: "ยกเลิก" };
  const state = { products: [], sizeSets: [], users: [], orders: [], settings: { sellingEnabled: true }, editingProduct: null, editingSizeSetId: null, currentView: "dashboard" };
  const status = (message, isError = false) => {
    const dialog = $("dialog[open]");
    let node = $("#notice");
    if (dialog) {
      node = dialog.querySelector(".dialog-notice");
      if (!node) {
        node = document.createElement("div");
        node.className = "dialog-notice notice";
        node.setAttribute("role", "status");
        node.setAttribute("aria-live", "polite");
        (dialog.querySelector(".dialog-body") || dialog).prepend(node);
      }
    }
    node.textContent = message;
    node.className = `notice show${dialog ? " dialog-notice" : ""}${isError ? " error" : ""}`;
    clearTimeout(status.timer);
    status.timer = setTimeout(() => node.classList.remove("show"), 6000);
  };
  async function api(url, options = {}) {
    const response = await fetch(url, { cache: "no-store", credentials: "same-origin", ...options, headers: { ...(options.body ? { "content-type": "application/json" } : {}), ...options.headers } });
    const data = response.status === 204 ? {} : await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || `คำขอล้มเหลว (${response.status})`);
    return data;
  }
  const renderIcons = (root = document) => window.lucide?.createIcons({ root, attrs: { "stroke-width": 1.9 } });

  const renderTable = (element, headers, rows, emptyText) => {
    element.innerHTML = rows.length
      ? `<table><thead><tr>${headers.map((header) => `<th>${header}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table>`
      : `<div class="empty-state">${esc(emptyText)}</div>`;
    renderIcons(element);
  };
  function orderRow(order) {
    return `<tr data-order-id="${esc(order.id)}"><td><strong>${esc(order.order_number || order.id)}</strong><span class="secondary">${date(order.created_at)}</span></td><td>${esc(order.customer_name)}<span class="secondary">${esc(order.customer_email)}</span></td><td>${(order.items || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0)} ชิ้น</td><td><strong>${money(order.total, order.currency)}</strong></td><td><span class="status-tag ${esc(order.status)}">${esc(labels[order.status] || order.status)}</span></td><td><button class="table-action" data-order-open="${esc(order.id)}"><i data-lucide="file-search" aria-hidden="true"></i> รายละเอียด</button></td></tr>`;
  }
  function updateSalesPills({ syncContentToggle = true } = {}) {
    const enabled = state.settings.sellingEnabled !== false;
    const pill = $("#sales-state");
    pill.textContent = enabled ? "● เปิดรับคำสั่งซื้อ" : "● ปิดรับคำสั่งซื้อ";
    pill.className = `sales-pill ${enabled ? "on" : "off"}`;
    $("#sales-toggle").checked = enabled;
    if (syncContentToggle) $("#content-sales-toggle").checked = enabled;
    $("#sales-label").textContent = enabled ? "เปิดรับคำสั่งซื้อ" : "ปิดรับคำสั่งซื้อ";
    $("#sales-description").textContent = enabled ? "ลูกค้าสามารถเลือกซื้อสินค้าได้" : "หน้าร้านยังดูได้ แต่หยุดรับคำสั่งซื้อชั่วคราว";
  }
  function renderDashboard() {
    $("#stat-orders").textContent = state.orders.length;
    $("#stat-pending").textContent = state.orders.filter((order) => ["pending", "paid", "processing"].includes(order.status)).length;
    const revenue = state.orders.filter((order) => ["paid", "processing", "shipped", "completed"].includes(order.status)).reduce((sum, order) => sum + Number(order.total || 0), 0);
    $("#stat-revenue").textContent = money(revenue);
    $("#stat-users").textContent = state.users.length || "—";
    $("#nav-orders").textContent = state.orders.length;
    renderTable($("#recent-orders"), ["คำสั่งซื้อ", "ลูกค้า", "ยอดรวม", "สถานะ"], state.orders.slice(0, 6).map((order) => `<tr data-order-id="${esc(order.id)}"><td><strong>${esc(order.order_number || order.id)}</strong><span class="secondary">${date(order.created_at)}</span></td><td>${esc(order.customer_name)}<span class="secondary">${esc(order.customer_email)}</span></td><td>${money(order.total, order.currency)}</td><td><span class="status-tag ${esc(order.status)}">${esc(labels[order.status] || order.status)}</span></td></tr>`), "ยังไม่มีคำสั่งซื้อในระบบ");
    updateSalesPills();
  }
  function renderProducts() {
    const query = $("#product-search").value.trim().toLowerCase();
    const filtered = state.products.filter((product) => `${product.name} ${product.color} ${product.sku} ${product.handle}`.toLowerCase().includes(query));
    $("#product-count").textContent = `${filtered.length} / ${state.products.length} รายการ`;
    renderTable($("#products-table"), ["สินค้า", "ราคา", "สี / SKU", "สถานะ", "จัดการ"], filtered.map((product) => `<tr><td><div class="product-cell"><img src="${esc(product.images?.[0]?.url || "")}" alt=""><span><strong>${esc(product.name)}</strong><span class="secondary">${esc(product.handle)}</span></span></div></td><td>${money(product.price, product.currency)}</td><td>${esc(product.color)}<span class="secondary">${esc(product.sku || "ไม่มี SKU")}</span></td><td><span class="status-tag ${product.visible ? "completed" : "cancelled"}">${product.visible ? "แสดง" : "ซ่อน"}</span> <span class="status-tag ${product.available ? "paid" : "pending"}">${product.available ? "พร้อมขาย" : "ปิดขาย"}</span></td><td><button class="table-action" data-product-edit="${esc(product.handle)}"><i data-lucide="pencil" aria-hidden="true"></i> แก้ไข</button></td></tr>`), "ยังไม่มีสินค้าใน config");
  }
  function renderUsers() {
    const query = $("#user-search").value.trim().toLowerCase();
    const filtered = state.users.filter((user) => `${user.name} ${user.email} ${user.sub}`.toLowerCase().includes(query));
    $("#user-count").textContent = `${filtered.length} / ${state.users.length} บัญชี`;
    renderTable($("#users-table"), ["บัญชีผู้ใช้", "อีเมล", "เข้าใช้ล่าสุด", "สิทธิ์", ""], filtered.map((user) => `<tr data-user-id="${esc(user.sub)}"><td><div class="person-cell">${user.picture ? `<img src="${esc(user.picture)}" alt="">` : `<span class="avatar-fallback">${esc((user.name || "?").slice(0, 1))}</span>`}<span><strong>${esc(user.name || "ผู้ใช้")}</strong><span class="secondary">${esc(user.sub)}</span></span></div></td><td>${esc(user.email)}</td><td>${date(user.lastLoginAt)}</td><td><select class="select role-select" aria-label="สิทธิ์ ${esc(user.email)}"><option value="user" ${user.role === "user" ? "selected" : ""}>ผู้ใช้ทั่วไป</option><option value="admin" ${user.role === "admin" ? "selected" : ""}>แอดมิน</option></select></td><td><button class="table-action" data-user-save="${esc(user.sub)}">บันทึก</button></td></tr>`), "ยังไม่มีบัญชีผู้ใช้ หรือยังเชื่อมต่อ Supabase ไม่สำเร็จ");
  }
  function renderOrders() {
    const query = $("#order-search").value.trim().toLowerCase();
    const statusFilter = $("#order-status-filter").value;
    const filtered = state.orders.filter((order) => (!statusFilter || order.status === statusFilter) && `${order.order_number} ${order.customer_name} ${order.customer_email} ${order.phone}`.toLowerCase().includes(query));
    $("#order-count").textContent = `${filtered.length} / ${state.orders.length} รายการ`;
    renderTable($("#orders-table"), ["เลขที่ / วันที่", "ลูกค้า", "สินค้า", "ยอดรวม", "สถานะ", ""], filtered.map(orderRow), "ยังไม่มีประวัติคำสั่งซื้อ");
  }
  async function loadCore() {
    try {
      const [config, settings] = await Promise.all([api("/api/products"), api("/api/admin/storefront")]);
      state.products = config.products || [];
      state.sizeSets = config.sizeSets || [];
      state.settings = settings.settings || {};
      state.settings.sellingEnabled ??= true;
      renderProducts();
      fillContentForm();
      updateSalesPills();
    } catch (error) { status(error.message, true); }
  }
  async function loadUsers() {
    try { const result = await api("/api/admin/users"); state.users = result.users || []; renderUsers(); renderDashboard(); }
    catch (error) { renderTable($("#users-table"), [], [], error.message); $("#user-count").textContent = ""; }
  }
  async function loadOrders() {
    try { const result = await api("/api/admin/orders"); state.orders = result.orders || []; renderOrders(); renderDashboard(); }
    catch (error) { renderTable($("#orders-table"), [], [], error.message); renderTable($("#recent-orders"), [], [], error.message); $("#order-count").textContent = ""; }
  }
  function fillContentForm() {
    const fields = { announcement: "content-announcement", heroTitle: "content-hero-title", heroCopy: "content-hero-copy", slogan: "content-slogan", about: "content-about", socialText: "content-social", bankName: "content-bank-name", bankAccountName: "content-bank-account-name", bankAccountNumber: "content-bank-account-number", shippingFee: "content-shipping-fee" };
    for (const [key, id] of Object.entries(fields)) $(`#${id}`).value = state.settings[key] ?? "";
  }
  function connectLiveStorefront() {
    if (!["localhost", "127.0.0.1", "::1"].includes(window.location.hostname)) return;
    const events = new EventSource("/api/storefront/events");
    events.addEventListener("message", (event) => {
      try {
        const update = JSON.parse(event.data);
        const previousSettings = state.settings;
        const fields = { announcement: "content-announcement", heroTitle: "content-hero-title", heroCopy: "content-hero-copy", slogan: "content-slogan", about: "content-about", socialText: "content-social", bankName: "content-bank-name", bankAccountName: "content-bank-account-name", bankAccountNumber: "content-bank-account-number", shippingFee: "content-shipping-fee" };
        const formChanged = Object.entries(fields).some(([key, id]) => $(`#${id}`).value.trim() !== String(previousSettings[key] ?? "")) || $("#content-sales-toggle").checked !== (previousSettings.sellingEnabled !== false);
        if (update.storefront) {
          state.settings = { ...update.storefront, sellingEnabled: update.storefront.sellingEnabled !== false };
          updateSalesPills({ syncContentToggle: !formChanged });
          if (!formChanged) fillContentForm();
        }
        if (Array.isArray(update.products)) {
          state.products = update.products;
          state.sizeSets = update.sizeSets || [];
          refreshSizeSetOptions();
          if (!$("#product-dialog").open) renderProducts();
        }
      } catch (error) { console.error("C4C live admin update:", error); }
    });
  }
  async function saveSettings() {
    const settings = {
      announcement: $("#content-announcement").value.trim(), heroTitle: $("#content-hero-title").value.trim(), heroCopy: $("#content-hero-copy").value.trim(), slogan: $("#content-slogan").value.trim(), about: $("#content-about").value.trim(), socialText: $("#content-social").value.trim(), bankName: $("#content-bank-name").value.trim(), bankAccountName: $("#content-bank-account-name").value.trim(), bankAccountNumber: $("#content-bank-account-number").value.trim(), shippingFee: Number($("#content-shipping-fee").value), sellingEnabled: $("#content-sales-toggle").checked,
    };
    try { const result = await api("/api/admin/storefront", { method: "PUT", body: JSON.stringify(settings) }); state.settings = result.settings; fillContentForm(); renderDashboard(); status("บันทึกข้อความและสถานะร้านแล้ว"); }
    catch (error) { status(error.message, true); }
  }
  async function setSellingEnabled(enabled) {
    try { const result = await api("/api/admin/storefront", { method: "PUT", body: JSON.stringify({ ...state.settings, sellingEnabled: enabled }) }); state.settings = result.settings; fillContentForm(); updateSalesPills(); status(enabled ? "เปิดรับคำสั่งซื้อแล้ว" : "ปิดรับคำสั่งซื้อแล้ว"); }
    catch (error) { updateSalesPills(); status(error.message, true); }
  }
  function switchView(view) {
    state.currentView = view;
    $$(".view").forEach((node) => node.classList.toggle("active", node.id === `view-${view}`));
    $$(".nav-item").forEach((node) => node.classList.toggle("active", node.dataset.view === view));
    const titles = { dashboard: "ภาพรวมร้าน", orders: "คำสั่งซื้อ", products: "จัดการสินค้า", users: "ผู้ใช้และสิทธิ์", content: "ข้อความหน้าร้าน" };
    $("#page-title").textContent = titles[view] || titles.dashboard;
    history.replaceState(null, "", `/admin${view === "dashboard" ? "" : `?tab=${view}`}`);
    $("#sidebar").classList.remove("open");
    if (view === "orders") loadOrders();
    if (view === "users") loadUsers();
  }
  function openProduct(product = null) {
    state.editingProduct = product?.handle || null;
    const form = $("#product-form");
    form.reset();
    $("#product-dialog-title").textContent = product ? "แก้ไขสินค้า" : "เพิ่มสินค้า";
    $("#delete-product").hidden = !product;
    refreshSizeSetOptions(product?.sizeSetId || "");
    const values = { name: product?.name || "", handle: product?.handle || "", price: product?.price ?? "", sku: product?.sku || "", color: product?.color || "", sizes: (product?.sizes || ["S", "M", "L", "XL", "XXL"]).join(", "), sizeSetId: product?.sizeSetId || "", image: product?.images?.[0]?.url || "", sideImage: product?.sideImage?.url || "", images: (product?.images || []).map((image) => `${image.url}${image.alt ? ` | ${image.alt}` : ""}`).join("\n"), addonPrice: product?.addon?.price ?? 0, addonImage: product?.addon?.image || "/c4c/addons/c4c-code-bracelet.webp" };
    for (const [name, value] of Object.entries(values)) form.elements[name].value = value;
    form.elements.sizes.disabled = Boolean(product?.sizeSetId);
    for (const name of ["visible", "available", "featured"]) form.elements[name].checked = product ? Boolean(product[name]) : name !== "visible";
    form.elements.addonEnabled.checked = Boolean(product?.addon?.enabled);
    $("#product-dialog").showModal();
  }
  function collectProduct(form) {
    const get = (name) => form.elements[name].value.trim();
    const images = get("images").split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line) => { const [url, ...alt] = line.split("|"); return { url: url.trim(), alt: alt.join("|").trim() }; });
    const image = get("image");
    if (!images.some((item) => item.url === image)) images.unshift({ url: image, alt: get("name") });
    const sizeSetId = get("sizeSetId");
    const sizeSet = state.sizeSets.find((item) => item.id === sizeSetId);
    return { handle: get("handle"), name: get("name"), price: Number(get("price")), currency: "THB", sku: get("sku"), color: get("color"), sizes: sizeSet ? sizeSet.rows.map((row) => row.size) : get("sizes").split(",").map((part) => part.trim()).filter(Boolean), sizeSetId, images, frameImage: { url: image, alt: get("name") }, sideImage: { url: get("sideImage") || image, alt: get("name") }, addon: { enabled: form.elements.addonEnabled.checked, name: "ริสแบนด์ C4C", price: Number(get("addonPrice") || 0), image: get("addonImage"), imageAlt: "ริสแบนด์ C4C ลายวิทยาการคอมพิวเตอร์" }, visible: form.elements.visible.checked, available: form.elements.available.checked, featured: form.elements.featured.checked };
  }
  function refreshSizeSetOptions(selectedId = $("#product-form").elements.sizeSetId.value) {
    const select = $("#product-form").elements.sizeSetId;
    if (!select) return;
    select.innerHTML = `<option value="">ไม่ใช้ชุดข้อมูลไซซ์</option>${state.sizeSets.map((set) => `<option value="${esc(set.id)}">${esc(set.name)} (${set.rows.length} ไซซ์)</option>`).join("")}`;
    select.value = selectedId;
  }
  function openSizeSet(set = null) {
    const form = $("#size-set-form");
    form.reset();
    state.editingSizeSetId = set?.id || null;
    $("#size-set-dialog-title").textContent = set ? "แก้ไขชุดข้อมูลสินค้า" : "สร้างชุดข้อมูลสินค้า";
    $("#delete-size-set").hidden = !set;
    $("#size-set-existing-wrap").hidden = !state.sizeSets.length;
    $("#size-set-existing").innerHTML = `<option value="">เลือกชุดข้อมูลที่บันทึกไว้</option>${state.sizeSets.map((item) => `<option value="${esc(item.id)}">${esc(item.name)}</option>`).join("")}`;
    if (set) {
      $("#size-set-existing").value = set.id;
      form.elements.name.value = set.name;
      form.elements.unit.value = set.unit;
      form.elements.rows.value = set.rows.map((row) => `${row.size} | ${row.chest} | ${row.length} | ${Number(row.priceAdjustment || 0)}`).join("\n");
      form.elements.tags.value = (set.tags || []).join(", ");
      form.elements.description.value = set.description || "";
      form.elements.material.value = set.material || "";
      form.elements.fit.value = set.fit || "";
      form.elements.care.value = set.care || "";
      form.elements.notes.value = set.notes || "";
    }
    if (!$("#size-set-dialog").open) $("#size-set-dialog").showModal();
  }
  async function persistSizeSets(sizeSets) {
    const result = await api("/api/admin/products", { method: "PUT", body: JSON.stringify({ currency: "THB", products: state.products, sizeSets }) });
    state.products = result.config.products || [];
    state.sizeSets = result.config.sizeSets || [];
    refreshSizeSetOptions();
    renderProducts();
  }
  async function saveSizeSet(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.name.value.trim();
    const rows = form.elements.rows.value.split(/\r?\n/).map((line) => line.split("|").map((cell) => cell.trim())).filter((cells) => cells[0]).map(([size, chest = "", length = "", priceAdjustment = "0"]) => ({ size, chest, length, priceAdjustment: Number(priceAdjustment || 0) }));
    if (!name || !rows.length || rows.some((row) => !Number.isFinite(row.priceAdjustment) || row.priceAdjustment < 0)) { status("กรอกชื่อชุดและข้อมูลไซซ์ให้ถูกต้อง ราคาเพิ่มต้องเป็นตัวเลขตั้งแต่ 0 บาทขึ้นไป", true); return; }
    const baseId = name.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "size-chart";
    let id = state.editingSizeSetId || baseId;
    if (!state.editingSizeSetId && state.sizeSets.some((set) => set.id === id)) id = `${baseId}-${Date.now().toString(36)}`;
    const set = { id, name, unit: form.elements.unit.value, rows, description: form.elements.description.value.trim(), material: form.elements.material.value.trim(), fit: form.elements.fit.value.trim(), care: form.elements.care.value.trim(), tags: form.elements.tags.value.split(",").map((tag) => tag.trim()).filter(Boolean), notes: form.elements.notes.value.trim() };
    const sizeSets = state.sizeSets.filter((item) => item.id !== id).concat(set);
    try { await persistSizeSets(sizeSets); $("#size-set-dialog").close(); status("บันทึกชุดข้อมูลสินค้าแล้ว หน้าร้านอัปเดตทันที"); }
    catch (error) { status(error.message, true); }
  }
  async function deleteSizeSet() {
    const id = state.editingSizeSetId;
    const set = state.sizeSets.find((item) => item.id === id);
    if (!set) return;
    const linked = state.products.filter((product) => product.sizeSetId === id);
    if (linked.length) { status(`ยังลบไม่ได้: ชุดนี้ผูกกับสินค้า ${linked.map((product) => product.name).join(", ")} อยู่`, true); return; }
    if (!confirm(`ลบชุดข้อมูล “${set.name}” ใช่ไหม?`)) return;
    try { await persistSizeSets(state.sizeSets.filter((item) => item.id !== id)); $("#size-set-dialog").close(); status("ลบชุดข้อมูลสินค้าแล้ว"); }
    catch (error) { status(error.message, true); }
  }
  async function saveProduct(event) {
    event.preventDefault();
    const product = collectProduct(event.currentTarget);
    const exists = state.products.some((item) => item.handle === product.handle && item.handle !== state.editingProduct);
    if (exists) { status("รหัสสินค้านี้ถูกใช้งานแล้ว", true); return; }
    const products = state.products.filter((item) => item.handle !== state.editingProduct);
    products.push(product);
    try {
      const result = await api("/api/admin/products", { method: "PUT", body: JSON.stringify({ currency: "THB", products, sizeSets: state.sizeSets }) });
      state.products = result.config.products; state.sizeSets = result.config.sizeSets || []; $("#product-dialog").close(); renderProducts(); status("บันทึกสินค้าแล้ว หน้าร้านอัปเดตทันที");
    } catch (error) { status(error.message, true); }
  }
  function openOrder(order) {
    const address = order.shipping_address || {};
    const lines = (order.items || []).map((item) => `<div class="item-line"><span><strong>${esc(item.name)}</strong><span class="secondary">${esc(item.sku || item.handle)} · ไซซ์ ${esc(item.size)}${item.addon?.name ? ` · ${esc(item.addon.name)}` : ""} · ${item.quantity} ชิ้น</span></span><strong>${money(Number(item.price) * Number(item.quantity), order.currency)}</strong></div>`).join("");
    const fulfillment = order.fulfillment_method === "shipping" ? "ส่งไปรษณีย์" : "รับเองที่คณะ";
    const slipUrl = order.payment_slip_path ? `/api/admin/orders/${encodeURIComponent(order.id)}/slip` : "";
    const slip = slipUrl
      ? `<div class="slip-preview-wrap">
          <button type="button" class="slip-preview-trigger" data-slip-preview="${esc(slipUrl)}" data-slip-order="${esc(order.order_number || "")}" title="คลิกเพื่อดูภาพขนาดเต็ม">
            <img src="${esc(slipUrl)}" alt="สลิปโอนเงินคำสั่งซื้อ ${esc(order.order_number || "")}" loading="lazy">
            <span class="slip-preview-badge">คลิกดูภาพเต็ม ⤢</span>
          </button>
          <div class="slip-preview-actions">
            <button type="button" class="table-action" data-slip-preview="${esc(slipUrl)}" data-slip-order="${esc(order.order_number || "")}">ดูภาพเต็ม</button>
            <a class="table-action" href="${esc(slipUrl)}" target="_blank" rel="noopener">เปิดแท็บใหม่ ↗</a>
          </div>
        </div>`
      : "ยังไม่มีสลิป";
    $("#order-detail").innerHTML = `<div class="dialog-head"><div><p class="eyebrow">ORDER DETAILS / ${esc(order.order_number || "")}</p><h2>${esc(order.customer_name || "คำสั่งซื้อ")}</h2></div><button class="icon-button" id="close-order" aria-label="ปิด">×</button></div><div class="order-detail"><div class="detail-grid"><div class="detail-block"><small>อีเมล</small><p>${esc(order.customer_email)}</p></div><div class="detail-block"><small>เบอร์โทรศัพท์</small><p>${esc(order.phone || "—")}</p></div><div class="detail-block"><small>วิธีรับสินค้า</small><p>${fulfillment} · ค่าส่ง ${money(order.shipping_fee || 0, order.currency)}</p></div><div class="detail-block"><small>วันที่สั่งซื้อ</small><p>${date(order.created_at)}</p></div><div class="detail-block detail-wide"><small>ที่อยู่จัดส่ง</small><p>${[address.address1, address.address2, address.district, address.province, address.postalCode].filter(Boolean).map(esc).join(", ") || "—"}</p></div><div class="detail-block"><small>ช่องทางติดต่ออื่น</small><p>${esc(order.additional_contact || "—")}</p></div><div class="detail-block"><small>หลักฐานการชำระเงิน</small>${slipUrl ? slip : `<p>${slip}</p>`}</div><div class="detail-block"><small>ยอดรวม</small><p><strong>${money(order.total, order.currency)}</strong></p></div><div class="detail-block detail-wide"><small>รายการสินค้า</small><div class="item-list">${lines || "ไม่มีรายการสินค้า"}</div></div></div><div class="order-edit"><label class="field">สถานะ<select id="edit-order-status">${Object.entries(labels).map(([value, label]) => `<option value="${value}" ${order.status === value ? "selected" : ""}>${label}</option>`).join("")}</select></label><label class="field">เลขพัสดุ<input id="edit-order-tracking" value="${esc(order.tracking_number || "")}" maxlength="120"></label><label class="field detail-wide">บันทึกสำหรับแอดมิน (แสดงในอีเมลเมื่อยกเลิกหรือแจ้งนัดรับ)<textarea id="edit-order-note" rows="2" maxlength="1000">${esc(order.admin_note || "")}</textarea></label><label class="check-field detail-wide" style="margin-top:4px"><input type="checkbox" id="edit-order-send-email" checked> ส่งอีเมลแจ้งอัปเดตสถานะไปยัง ${esc(order.customer_email)}</label></div><div class="dialog-actions"><span></span><button type="button" id="save-order" class="pink-button">บันทึกคำสั่งซื้อ</button></div></div>`;
    const previewImg = $(".slip-preview-trigger img", $("#order-detail"));
    if (previewImg) {
      previewImg.addEventListener("error", () => {
        const trigger = previewImg.closest(".slip-preview-trigger");
        if (trigger) trigger.outerHTML = `<p class="slip-preview-error">โหลดภาพพรีวิวไม่สำเร็จ กดเปิดแท็บใหม่ด้านล่างเพื่อดูสลิป</p>`;
      });
    }
    $("#order-dialog").showModal();
    $("#close-order").addEventListener("click", () => $("#order-dialog").close());
    $("#save-order").addEventListener("click", async () => {
      try {
        const sendEmail = Boolean($("#edit-order-send-email")?.checked);
        const result = await api(`/api/admin/orders/${encodeURIComponent(order.id)}`, { method: "PATCH", body: JSON.stringify({ status: $("#edit-order-status").value, trackingNumber: $("#edit-order-tracking").value.trim(), adminNote: $("#edit-order-note").value.trim(), sendEmail }) });
        $("#order-dialog").close(); await loadOrders();
        if (sendEmail && result.email?.sent) status("อัปเดตคำสั่งซื้อและส่งอีเมลแจ้งลูกค้าแล้ว");
        else if (sendEmail && result.email?.reason === "missing_api_key") status("อัปเดตคำสั่งซื้อแล้ว (ตั้งค่า RESEND_API_KEY เพื่อเปิดส่งอีเมล)");
        else if (sendEmail && result.email && !result.email.sent) status(`อัปเดตคำสั่งซื้อแล้ว (ส่งอีเมลไม่สำเร็จ: ${result.email.reason || "ไม่ทราบสาเหตุ"})`, true);
        else status("อัปเดตคำสั่งซื้อแล้ว");
      } catch (error) { status(error.message, true); }
    });
  }
  function exportOrders() {
    const columns = ["เลขคำสั่งซื้อ", "วันที่", "ชื่อลูกค้า", "อีเมล", "โทรศัพท์", "ที่อยู่", "สินค้า", "จำนวน", "ยอดรวม", "สกุลเงิน", "สถานะ", "เลขพัสดุ"];
    const rows = state.orders.map((order) => {
      const address = order.shipping_address || {};
      return [order.order_number, date(order.created_at), order.customer_name, order.customer_email, order.phone, [address.address1, address.address2, address.district, address.province, address.postalCode].filter(Boolean).join(" "), (order.items || []).map((item) => `${item.name} (${item.size})`).join("; "), (order.items || []).reduce((sum, item) => sum + Number(item.quantity), 0), order.total, order.currency, labels[order.status] || order.status, order.tracking_number || ""];
    });
    const csv = [columns, ...rows].map((row) => row.map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`).join(",")).join("\r\n");
    const link = document.createElement("a"); link.href = URL.createObjectURL(new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" })); link.download = `c4c-orders-${new Date().toISOString().slice(0, 10)}.csv`; link.click(); URL.revokeObjectURL(link.href);
  }

  $$(".nav-item").forEach((button) => button.addEventListener("click", () => switchView(button.dataset.view)));
  $$(".dialog-close").forEach((button) => button.addEventListener("click", () => button.closest("dialog")?.close()));
  $$("[data-goto]").forEach((button) => button.addEventListener("click", () => switchView(button.dataset.goto)));
  $("#menu-toggle").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
  $("#refresh").addEventListener("click", async () => { await loadCore(); await Promise.all([loadUsers(), loadOrders()]); status("ข้อมูลหลังบ้านอัปเดตแล้ว"); });
  $("#sales-toggle").addEventListener("change", (event) => setSellingEnabled(event.target.checked));
  $("#save-content").addEventListener("click", saveSettings);
  $("#content-sales-toggle").addEventListener("change", (event) => { $("#sales-toggle").checked = event.target.checked; setSellingEnabled(event.target.checked); });
  $("#product-search").addEventListener("input", renderProducts);
  $("#user-search").addEventListener("input", renderUsers);
  $("#order-search").addEventListener("input", renderOrders);
  $("#order-status-filter").addEventListener("change", renderOrders);
  $("#reload-users").addEventListener("click", loadUsers);
  $("#reload-orders").addEventListener("click", loadOrders);
  $("#export-orders").addEventListener("click", exportOrders);
  $("#add-product").addEventListener("click", () => openProduct());
  $("#manage-size-sets").addEventListener("click", () => openSizeSet());
  $("#new-size-set").addEventListener("click", () => openSizeSet());
  $("#size-set-existing").addEventListener("change", (event) => { const set = state.sizeSets.find((item) => item.id === event.target.value); if (set) openSizeSet(set); });
  $("#size-set-form").addEventListener("submit", saveSizeSet);
  $("#cancel-size-set").addEventListener("click", () => $("#size-set-dialog").close());
  $("#delete-size-set").addEventListener("click", deleteSizeSet);
  $("#product-form").elements.sizeSetId.addEventListener("change", (event) => {
    const sizes = $("#product-form").elements.sizes;
    sizes.disabled = Boolean(event.target.value);
    if (event.target.value) { const set = state.sizeSets.find((item) => item.id === event.target.value); if (set) sizes.value = set.rows.map((row) => row.size).join(", "); }
  });
  $("#product-form").addEventListener("submit", saveProduct);
  $("#cancel-product").addEventListener("click", () => $("#product-dialog").close());
  $("#delete-product").addEventListener("click", async () => {
    const product = state.products.find((item) => item.handle === state.editingProduct);
    if (!product || !confirm(`ลบ ${product.name} ใช่ไหม?`)) return;
    try { const result = await api("/api/admin/products", { method: "PUT", body: JSON.stringify({ currency: "THB", products: state.products.filter((item) => item.handle !== product.handle), sizeSets: state.sizeSets }) }); state.products = result.config.products; state.sizeSets = result.config.sizeSets || []; $("#product-dialog").close(); renderProducts(); status("ลบสินค้าแล้ว หน้าร้านอัปเดตทันที"); }
    catch (error) { status(error.message, true); }
  });
  document.addEventListener("click", (event) => {
    const slipTrigger = event.target.closest("[data-slip-preview]");
    if (slipTrigger) {
      const url = slipTrigger.dataset.slipPreview;
      const orderNo = slipTrigger.dataset.slipOrder;
      $("#slip-lightbox-title").textContent = orderNo ? `สลิปโอนเงิน · ${orderNo}` : "หลักฐานการชำระเงิน";
      $("#slip-lightbox-img").src = url;
      $("#slip-lightbox-open").href = url;
      $("#slip-lightbox").showModal();
      return;
    }
    const edit = event.target.closest("[data-product-edit]"); if (edit) openProduct(state.products.find((item) => item.handle === edit.dataset.productEdit));
    const orderButton = event.target.closest("[data-order-open]"); const orderRowEl = event.target.closest("[data-order-id]");
    const order = state.orders.find((item) => item.id === (orderButton?.dataset.orderOpen || orderRowEl?.dataset.orderId)); if (order) openOrder(order);
    const userSave = event.target.closest("[data-user-save]");
    if (userSave) {
      const row = userSave.closest("tr"); const role = $(".role-select", row).value;
      api("/api/admin/users", { method: "PUT", body: JSON.stringify({ sub: userSave.dataset.userSave, role }) }).then((result) => { status(`บันทึกสิทธิ์ ${result.user.email} แล้ว`); loadUsers(); }).catch((error) => status(error.message, true));
    }
  });
  $("#order-dialog").addEventListener("click", (event) => { if (event.target === $("#order-dialog")) $("#order-dialog").close(); });
  $("#slip-lightbox-close").addEventListener("click", () => $("#slip-lightbox").close());
  $("#slip-lightbox").addEventListener("click", (event) => { if (event.target === $("#slip-lightbox")) $("#slip-lightbox").close(); });
  renderIcons();
  const initialTab = new URLSearchParams(location.search).get("tab");
  if (initialTab && $(`#view-${initialTab}`)) switchView(initialTab);
  connectLiveStorefront();
  Promise.all([loadCore(), loadUsers(), loadOrders()]).then(renderDashboard);
})();
