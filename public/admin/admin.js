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
  const resolveSlipUrl = (order) => order?.payment_slip_url || (order?.payment_slip_path ? `/api/admin/orders/${encodeURIComponent(order.id)}/slip` : "");
  const statusSelectHtml = (order) => `<select class="inline-status-select ${esc(order.status)}" data-quick-status="${esc(order.id)}" aria-label="เปลี่ยนสถานะ ${esc(order.order_number || "")}">${Object.entries(labels).map(([value, label]) => `<option value="${value}" ${order.status === value ? "selected" : ""}>${label}</option>`).join("")}</select>`;

  function upsertLocalOrder(updated) {
    if (!updated?.id) return;
    const idx = state.orders.findIndex((o) => o.id === updated.id);
    if (idx >= 0) {
      state.orders[idx] = { ...state.orders[idx], ...updated, payment_slip_url: updated.payment_slip_url || state.orders[idx].payment_slip_url };
    } else {
      state.orders.unshift(updated);
    }
    renderOrders();
    renderDashboard();
    if (state.currentView === "analytics") renderAnalytics();
    if (state.currentView === "summary") renderSummary();
    if ($("#sheet-dialog")?.open) renderSheet();
  }

  async function quickUpdateStatus(orderId, newStatus, selectEl) {
    const order = state.orders.find((o) => o.id === orderId);
    if (!order || order.status === newStatus) return;
    const prevStatus = order.status;
    order.status = newStatus;
    if (selectEl) {
      selectEl.className = `inline-status-select ${newStatus} is-saving`;
      selectEl.disabled = true;
    }
    renderDashboard();
    if ($("#sheet-dialog")?.open) renderSheet();
    try {
      const result = await api(`/api/admin/orders/${encodeURIComponent(orderId)}`, {
        method: "PATCH",
        body: JSON.stringify({
          status: newStatus,
          trackingNumber: order.tracking_number || "",
          adminNote: order.admin_note || "",
          sendEmail: true,
        }),
      });
      upsertLocalOrder(result.order || order);
      const mailNote = result.email?.sent ? " · ส่งอีเมลแล้ว" : "";
      status(`อัปเดต #${order.order_number} → ${labels[newStatus] || newStatus}${mailNote}`);
    } catch (error) {
      order.status = prevStatus;
      renderOrders();
      renderDashboard();
      if (state.currentView === "analytics") renderAnalytics();
      if (state.currentView === "summary") renderSummary();
      if ($("#sheet-dialog")?.open) renderSheet();
      status(error.message, true);
    }
  }

  function orderRow(order) {
    const slipUrl = resolveSlipUrl(order);
    const slipBtn = slipUrl
      ? `<button type="button" class="table-action" data-slip-preview="${esc(slipUrl)}" data-slip-order="${esc(order.order_number || "")}" title="ดูภาพสลิปทันที"><i data-lucide="image" aria-hidden="true"></i> สลิป</button>`
      : "";
    return `<tr data-order-id="${esc(order.id)}"><td><strong>${esc(order.order_number || order.id)}</strong><span class="secondary">${date(order.created_at)}</span></td><td>${esc(order.customer_name)}<span class="secondary">${esc(order.customer_email)}</span></td><td>${(order.items || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0)} ชิ้น</td><td><strong>${money(order.total, order.currency)}</strong></td><td>${statusSelectHtml(order)}</td><td><span class="row-actions">${slipBtn}<button type="button" class="table-action" data-order-open="${esc(order.id)}"><i data-lucide="file-search" aria-hidden="true"></i> รายละเอียด</button></span></td></tr>`;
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
  let lastOrdersSignature = "";
  async function loadOrders({ silent = false } = {}) {
    try {
      const result = await api("/api/admin/orders");
      const incoming = result.orders || [];
      const sig = incoming.map((o) => `${o.id}:${o.status}:${o.updated_at || ""}:${o.tracking_number || ""}:${o.admin_note || ""}`).join("|");
      if (silent && sig === lastOrdersSignature) return;
      lastOrdersSignature = sig;
      state.orders = incoming;
      renderOrders();
      renderDashboard();
      if (state.currentView === "analytics") renderAnalytics();
      if (state.currentView === "summary") renderSummary();
      if ($("#sheet-dialog")?.open) renderSheet();
    } catch (error) {
      if (!silent) {
        renderTable($("#orders-table"), [], [], error.message);
        renderTable($("#recent-orders"), [], [], error.message);
        $("#order-count").textContent = "";
      }
    }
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
    const titles = { dashboard: "ภาพรวมร้าน", orders: "คำสั่งซื้อ", summary: "สรุปยอดเสื้อ", analytics: "สถิติสินค้า", pickup: "สแกนรับสินค้า", products: "จัดการสินค้า", users: "ผู้ใช้และสิทธิ์", content: "ข้อความหน้าร้าน" };
    $("#page-title").textContent = titles[view] || titles.dashboard;
    history.replaceState(null, "", `/admin${view === "dashboard" ? "" : `?tab=${view}`}`);
    $("#sidebar").classList.remove("open");
    if (view !== "pickup") void stopPickupScanner();
    if (view === "orders") loadOrders();
    if (view === "summary") renderSummary();
    if (view === "analytics") renderAnalytics();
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
    const slipUrl = resolveSlipUrl(order);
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
        const saveBtn = $("#save-order");
        saveBtn.disabled = true;
        saveBtn.textContent = "กำลังบันทึก…";
        const result = await api(`/api/admin/orders/${encodeURIComponent(order.id)}`, { method: "PATCH", body: JSON.stringify({ status: $("#edit-order-status").value, trackingNumber: $("#edit-order-tracking").value.trim(), adminNote: $("#edit-order-note").value.trim(), sendEmail }) });
        $("#order-dialog").close();
        upsertLocalOrder(result.order);
        if (sendEmail && result.email?.sent) status("อัปเดตคำสั่งซื้อและส่งอีเมลแจ้งลูกค้าแล้ว");
        else if (sendEmail && result.email?.reason === "missing_api_key") status("อัปเดตคำสั่งซื้อแล้ว (ตั้งค่า RESEND_API_KEY เพื่อเปิดส่งอีเมล)");
        else if (sendEmail && result.email && !result.email.sent) status(`อัปเดตคำสั่งซื้อแล้ว (ส่งอีเมลไม่สำเร็จ: ${result.email.reason || "ไม่ทราบสาเหตุ"})`, true);
        else status("อัปเดตคำสั่งซื้อแล้ว");
      } catch (error) {
        const saveBtn = $("#save-order");
        if (saveBtn) { saveBtn.disabled = false; saveBtn.textContent = "บันทึกคำสั่งซื้อ"; }
        status(error.message, true);
      }
    });
  }
  const sheetState = { tab: "orders", sortKey: "created_at", sortDir: "desc" };
  const sheetOrderColumns = [
    { key: "order_number", label: "เลขคำสั่งซื้อ" },
    { key: "created_at", label: "วันที่สั่งซื้อ", format: (v) => date(v) },
    { key: "status_label", label: "สถานะ", rawHtml: (row) => statusSelectHtml(row) },
    { key: "customer_name", label: "ชื่อลูกค้า" },
    { key: "customer_email", label: "อีเมล (Google)" },
    { key: "phone", label: "โทรศัพท์" },
    { key: "additional_contact", label: "ช่องทางติดต่ออื่น" },
    { key: "fulfillment_label", label: "วิธีรับสินค้า" },
    { key: "address_text", label: "ที่อยู่จัดส่ง", wrap: true },
    { key: "items_text", label: "รายการสินค้า (ไซซ์ / ของแถม)", wrap: true },
    { key: "qty", label: "จำนวน (ชิ้น)", num: true },
    { key: "shipping_fee", label: "ค่าส่ง (฿)", num: true, format: (v) => Number(v || 0).toFixed(2) },
    { key: "total", label: "ยอดรวม (฿)", num: true, format: (v) => Number(v || 0).toFixed(2) },
    { key: "tracking_number", label: "เลขพัสดุ" },
    { key: "admin_note", label: "หมายเหตุแอดมิน", wrap: true },
  ];
  const sheetSummaryColumns = [
    { key: "name", label: "ชื่อสินค้า" },
    { key: "sku", label: "SKU" },
    { key: "size", label: "ไซซ์" },
    { key: "addon", label: "ของแถม / แอดออน" },
    { key: "qty", label: "จำนวนรวม (ชิ้น)", num: true },
    { key: "revenue", label: "ยอดรวมสินค้า (฿)", num: true, format: (v) => Number(v || 0).toFixed(2) },
  ];

  function buildSheetOrderRows() {
    const query = ($("#sheet-search")?.value || "").trim().toLowerCase();
    const statusFilter = $("#sheet-status")?.value || "";
    const methodFilter = $("#sheet-method")?.value || "";
    const rows = state.orders
      .filter((order) => {
        if (statusFilter && order.status !== statusFilter) return false;
        if (methodFilter && (order.fulfillment_method === "shipping" ? "shipping" : "pickup") !== methodFilter) return false;
        return true;
      })
      .map((order) => {
        const addr = order.shipping_address || {};
        const isShipping = order.fulfillment_method === "shipping";
        const addressText = isShipping ? [addr.address1, addr.address2, addr.district, addr.province, addr.postalCode].filter(Boolean).join(", ") : "รับเองที่คณะ";
        const items = Array.isArray(order.items) ? order.items : [];
        const itemsText = items.map((item) => `${item.name} [${item.size}] ×${item.quantity}${item.addon?.name ? ` (+${item.addon.name})` : ""}`).join(" | ");
        const qty = items.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
        return {
          id: order.id,
          order_number: order.order_number || "",
          created_at: order.created_at || "",
          status: order.status || "pending",
          status_label: labels[order.status] || order.status || "",
          customer_name: order.customer_name || "",
          customer_email: order.customer_email || "",
          phone: order.phone || "",
          additional_contact: order.additional_contact || "",
          fulfillment_method: isShipping ? "shipping" : "pickup",
          fulfillment_label: isShipping ? "ส่งไปรษณีย์" : "รับเองที่คณะ",
          address_text: addressText,
          items_text: itemsText,
          items,
          qty,
          shipping_fee: Number(order.shipping_fee || 0),
          total: Number(order.total || 0),
          tracking_number: order.tracking_number || "",
          admin_note: order.admin_note || "",
        };
      })
      .filter((row) => !query || Object.values(row).some((val) => typeof val !== "object" && String(val).toLowerCase().includes(query)));
    return rows;
  }

  function buildSheetSummaryRows(orderRows) {
    const map = new Map();
    for (const row of orderRows) {
      for (const item of row.items || []) {
        const addonName = item.addon?.name || "—";
        const key = `${item.name || ""}|${item.sku || ""}|${item.size || ""}|${addonName}`;
        const existing = map.get(key) || { name: item.name || "สินค้า C4C", sku: item.sku || item.handle || "—", size: item.size || "—", addon: addonName, qty: 0, revenue: 0 };
        const qty = Number(item.quantity || 0);
        existing.qty += qty;
        existing.revenue += Number(item.price || 0) * qty;
        map.set(key, existing);
      }
    }
    return [...map.values()];
  }

  function sortSheetRows(rows, columns) {
    const col = columns.find((c) => c.key === sheetState.sortKey);
    if (!col) return rows;
    const dir = sheetState.sortDir === "asc" ? 1 : -1;
    return [...rows].sort((a, b) => {
      const av = a[col.key];
      const bv = b[col.key];
      if (col.num) return (Number(av || 0) - Number(bv || 0)) * dir;
      return String(av ?? "").localeCompare(String(bv ?? ""), "th", { numeric: true, sensitivity: "base" }) * dir;
    });
  }

  function renderSheet() {
    const orderRows = buildSheetOrderRows();
    const isOrdersTab = sheetState.tab === "orders";
    const columns = isOrdersTab ? sheetOrderColumns : sheetSummaryColumns;
    const rawRows = isOrdersTab ? orderRows : buildSheetSummaryRows(orderRows);
    const rows = sortSheetRows(rawRows, columns);

    const totalOrders = orderRows.length;
    const totalPieces = orderRows.reduce((sum, r) => sum + r.qty, 0);
    const totalAmount = orderRows.reduce((sum, r) => sum + r.total, 0);
    $("#sheet-summary-bar").innerHTML = `<span>แสดง <strong>${rows.length}</strong> แถว (${totalOrders} คำสั่งซื้อ)</span><span>จำนวนสินค้ารวม <strong>${totalPieces}</strong> ชิ้น</span><span>ยอดรวมที่กรอง <b>${money(totalAmount)}</b></span><span style="margin-left:auto">คลิกหัวคอลัมน์เพื่อเรียงลำดับ ↑↓</span>`;

    if (!rows.length) {
      $("#sheet-table-wrap").innerHTML = `<div class="empty-state">ไม่พบข้อมูลตามตัวกรองที่เลือก</div>`;
      return;
    }

    const head = columns.map((col) => {
      const active = sheetState.sortKey === col.key;
      const ind = active ? (sheetState.sortDir === "asc" ? "▲" : "▼") : "⇅";
      return `<th class="sortable" data-sort-key="${esc(col.key)}">${esc(col.label)}<span class="sort-ind" style="opacity:${active ? 1 : 0.35}">${ind}</span></th>`;
    }).join("");

    const body = rows.map((row) => `<tr ${row.id ? `data-order-id="${esc(row.id)}" style="cursor:pointer"` : ""}>${columns.map((col) => {
      const cls = [col.num ? "num" : "", col.wrap ? "wrap-cell" : ""].filter(Boolean).join(" ");
      const content = col.rawHtml ? col.rawHtml(row) : esc(col.format ? col.format(row[col.key]) : (row[col.key] === "" || row[col.key] == null ? "—" : row[col.key]));
      const title = col.rawHtml ? esc(row[col.key] ?? "") : esc(col.format ? col.format(row[col.key]) : (row[col.key] ?? ""));
      return `<td${cls ? ` class="${cls}"` : ""} title="${title}">${content}</td>`;
    }).join("")}</tr>`).join("");

    $("#sheet-table-wrap").innerHTML = `<table class="sheet-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
  }

  function exportSheetCsv() {
    const orderRows = buildSheetOrderRows();
    const isOrdersTab = sheetState.tab === "orders";
    const columns = isOrdersTab ? sheetOrderColumns : sheetSummaryColumns;
    const rows = sortSheetRows(isOrdersTab ? orderRows : buildSheetSummaryRows(orderRows), columns);
    const header = columns.map((c) => c.label);
    const dataRows = rows.map((row) => columns.map((c) => (c.format ? c.format(row[c.key]) : (row[c.key] ?? ""))));
    const csv = [header, ...dataRows].map((r) => r.map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`).join(",")).join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }));
    link.download = `c4c-${isOrdersTab ? "orders" : "summary"}-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
    status("ดาวน์โหลดไฟล์ CSV แล้ว");
  }

  function exportSheetXlsx() {
    if (typeof window.XLSX === "undefined") {
      status("ไลบรารี Excel กำลังโหลด กรุณาลองอีกครั้งในสักครู่", true);
      return;
    }
    const orderRows = sortSheetRows(buildSheetOrderRows(), sheetOrderColumns);
    const summaryRows = buildSheetSummaryRows(orderRows).sort((a, b) => a.name.localeCompare(b.name, "th") || a.size.localeCompare(b.size, "th"));
    const wb = window.XLSX.utils.book_new();

    const ordersSheetData = [
      sheetOrderColumns.map((c) => c.label),
      ...orderRows.map((row) => sheetOrderColumns.map((c) => (c.num ? Number(row[c.key] || 0) : (c.format ? c.format(row[c.key]) : (row[c.key] ?? ""))))),
    ];
    const wsOrders = window.XLSX.utils.aoa_to_sheet(ordersSheetData);
    wsOrders["!cols"] = sheetOrderColumns.map((c, idx) => ({
      wch: Math.min(44, Math.max(c.label.length + 4, ...ordersSheetData.slice(1).map((r) => String(r[idx] ?? "").length + 2))),
    }));
    window.XLSX.utils.book_append_sheet(wb, wsOrders, "คำสั่งซื้อทั้งหมด");

    const summarySheetData = [
      sheetSummaryColumns.map((c) => c.label),
      ...summaryRows.map((row) => sheetSummaryColumns.map((c) => (c.num ? Number(row[c.key] || 0) : (row[c.key] ?? "")))),
    ];
    const wsSummary = window.XLSX.utils.aoa_to_sheet(summarySheetData);
    wsSummary["!cols"] = sheetSummaryColumns.map((c, idx) => ({
      wch: Math.min(40, Math.max(c.label.length + 4, ...summarySheetData.slice(1).map((r) => String(r[idx] ?? "").length + 2))),
    }));
    window.XLSX.utils.book_append_sheet(wb, wsSummary, "สรุปสินค้าและไซซ์");

    window.XLSX.writeFile(wb, `c4c-orders-${new Date().toISOString().slice(0, 10)}.xlsx`);
    status("ดาวน์โหลดไฟล์ Excel (.xlsx) ที่มี 2 ชีตเรียบร้อยแล้ว");
  }

  async function copySheetTsv() {
    const orderRows = buildSheetOrderRows();
    const isOrdersTab = sheetState.tab === "orders";
    const columns = isOrdersTab ? sheetOrderColumns : sheetSummaryColumns;
    const rows = sortSheetRows(isOrdersTab ? orderRows : buildSheetSummaryRows(orderRows), columns);
    const lines = [
      columns.map((c) => c.label).join("\t"),
      ...rows.map((row) => columns.map((c) => String(c.format ? c.format(row[c.key]) : (row[c.key] ?? "")).replace(/[\t\r\n]+/g, " ")).join("\t")),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      status("คัดลอกตารางแล้ว กด Ctrl+V / Cmd+V วางลง Google Sheets หรือ Excel ได้เลย");
    } catch {
      status("คัดลอกไม่สำเร็จ กรุณาใช้ปุ่มดาวน์โหลด Excel หรือ CSV แทน", true);
    }
  }

  function openSheetDialog() {
    $("#sheet-search").value = $("#order-search")?.value || "";
    $("#sheet-status").value = $("#order-status-filter")?.value || "";
    $("#sheet-method").value = "";
    renderSheet();
    $("#sheet-dialog").showModal();
    renderIcons($("#sheet-dialog"));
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
  $("#open-sheet").addEventListener("click", openSheetDialog);
  $("#close-sheet").addEventListener("click", () => $("#sheet-dialog").close());
  $("#sheet-dialog").addEventListener("click", (event) => { if (event.target === $("#sheet-dialog")) $("#sheet-dialog").close(); });
  $("#sheet-search").addEventListener("input", renderSheet);
  $("#sheet-status").addEventListener("change", renderSheet);
  $("#sheet-method").addEventListener("change", renderSheet);
  $("#sheet-download-csv").addEventListener("click", exportSheetCsv);
  $("#sheet-download-xlsx").addEventListener("click", exportSheetXlsx);
  $("#sheet-copy").addEventListener("click", copySheetTsv);
  $$("[data-sheet-tab]").forEach((btn) => btn.addEventListener("click", () => {
    sheetState.tab = btn.dataset.sheetTab;
    sheetState.sortKey = sheetState.tab === "orders" ? "created_at" : "qty";
    sheetState.sortDir = "desc";
    $$("[data-sheet-tab]").forEach((b) => b.classList.toggle("active", b === btn));
    renderSheet();
  }));
  $("#sheet-table-wrap").addEventListener("click", (event) => {
    const th = event.target.closest("th[data-sort-key]");
    if (!th) return;
    const key = th.dataset.sortKey;
    if (sheetState.sortKey === key) sheetState.sortDir = sheetState.sortDir === "asc" ? "desc" : "asc";
    else { sheetState.sortKey = key; sheetState.sortDir = "asc"; }
    renderSheet();
  });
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
    if (event.target.closest("[data-quick-status]")) return;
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
  let pickupScanner = null;
  let pickupScanning = false;
  let lastScannedCode = "";
  let lastScannedAt = 0;

  async function stopPickupScanner() {
    if (!pickupScanner || !pickupScanning) return;
    pickupScanning = false;
    try { await pickupScanner.stop(); } catch {}
    try { await pickupScanner.clear(); } catch {}
    const wrap = $("#pickup-reader-wrap");
    if (wrap) wrap.hidden = true;
    const btn = $("#pickup-toggle-cam");
    if (btn) btn.innerHTML = `<i data-lucide="qr-code" aria-hidden="true"></i> <span>เปิดกล้องสแกน QR</span>`;
    renderIcons(btn);
  }

  async function startPickupScanner() {
    if (pickupScanning) return;
    if (typeof window.Html5Qrcode === "undefined") {
      status("ไลบรารีสแกน QR กำลังโหลด กรุณารอสักครู่แล้วลองใหม่", true);
      return;
    }
    const wrap = $("#pickup-reader-wrap");
    const btn = $("#pickup-toggle-cam");
    wrap.hidden = false;
    try {
      const qrOnly = window.Html5QrcodeSupportedFormats ? [window.Html5QrcodeSupportedFormats.QR_CODE] : undefined;
      pickupScanner = new window.Html5Qrcode("pickup-reader", {
        formatsToSupport: qrOnly,
        experimentalFeatures: { useBarCodeDetectorIfSupported: true },
        verbose: false,
      });
      await pickupScanner.start(
        { facingMode: "environment" },
        {
          fps: 24,
          aspectRatio: 1,
          disableFlip: false,
          qrbox: (viewfinderWidth, viewfinderHeight) => {
            const edge = Math.max(180, Math.floor(Math.min(viewfinderWidth, viewfinderHeight) * 0.78));
            return { width: edge, height: edge };
          },
          videoConstraints: {
            facingMode: "environment",
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
        },
        (decodedText) => {
          const code = String(decodedText || "").trim();
          const now = Date.now();
          if (!code || (code === lastScannedCode && now - lastScannedAt < 2500)) return;
          lastScannedCode = code;
          lastScannedAt = now;
          try { navigator.vibrate?.(50); } catch {}
          $("#pickup-code-input").value = code;
          void stopPickupScanner();
          void lookupPickupOrder(code);
        },
        () => {}
      );
      pickupScanning = true;
      btn.innerHTML = `<i data-lucide="camera-off" aria-hidden="true"></i> <span>ปิดกล้อง</span>`;
      renderIcons(btn);
    } catch (error) {
      wrap.hidden = true;
      status(`เปิดกล้องไม่สำเร็จ: ${error?.message || "กรุณาอนุญาตการใช้กล้องหรือกรอกรหัส 4 ตัวท้าย"}`, true);
    }
  }

  async function togglePickupScanner() {
    if (pickupScanning) await stopPickupScanner();
    else await startPickupScanner();
  }

  function renderPickupResult(order, justConfirmed = false) {
    const panel = $("#pickup-result");
    const isPickup = order.fulfillment_method !== "shipping";
    const isCompleted = order.status === "completed";
    const isCancelled = order.status === "cancelled";
    const items = Array.isArray(order.items) ? order.items : [];
    const totalQty = items.reduce((sum, item) => sum + Number(item.quantity || 0), 0);

    let alertHtml = "";
    if (justConfirmed) alertHtml = `<div class="pickup-alert ok">✓ ยืนยันรับสินค้าแล้ว — สถานะเปลี่ยนเป็น "สำเร็จ"</div>`;
    else if (!isPickup) alertHtml = `<div class="pickup-alert danger">⚠️ ออเดอร์นี้เป็น "ส่งไปรษณีย์" ไม่ใช่รับที่คณะ</div>`;
    else if (isCancelled) alertHtml = `<div class="pickup-alert danger">❌ คำสั่งซื้อนี้ถูกยกเลิกแล้ว</div>`;
    else if (isCompleted) alertHtml = `<div class="pickup-alert warn">ℹ️ รับสินค้าไปแล้ว (สำเร็จ)</div>`;
    else if (order.status === "pending") alertHtml = `<div class="pickup-alert warn">⏳ สถานะยังรอตรวจสลิป</div>`;

    const itemsHtml = items.map((item) => `
      <div class="pickup-item-row">
        ${item.image ? `<img src="${esc(item.image)}" alt="">` : `<div style="width:48px;height:54px;display:grid;place-items:center;border:1px solid #333;font-size:11px;font-weight:700">C4C</div>`}
        <div>
          <strong style="font-size:15px;display:block">${esc(item.name || "สินค้า C4C")}</strong>
          <div style="margin-top:4px"><span class="pickup-size-badge">${esc(item.size || "-")}</span><span class="pickup-qty-badge">× ${Number(item.quantity || 0)}</span>${item.addon?.name ? `<span class="secondary" style="display:inline;margin-left:6px">+ ${esc(item.addon.name)}</span>` : ""}</div>
        </div>
        <strong style="font-size:14px">${money(Number(item.price || 0) * Number(item.quantity || 0), order.currency)}</strong>
      </div>`).join("");

    const canConfirm = !isCancelled && !isCompleted;
    panel.innerHTML = `
      <div class="pickup-card">
        <div class="pickup-card-head">
          <div>
            <h3>${esc(order.customer_name || "ลูกค้า")}</h3>
            <div class="pickup-card-meta">#${esc(order.order_number || "")} · ${esc(order.phone || "—")} · ${totalQty} ชิ้น (${money(order.total, order.currency)})</div>
          </div>
          <span class="status-tag ${esc(order.status)}">${esc(labels[order.status] || order.status)}</span>
        </div>
        ${alertHtml}
        <div class="pickup-items">${itemsHtml}</div>
        <div class="pickup-actions">
          ${canConfirm ? `<button type="button" id="pickup-confirm-btn" class="pink-button"><i data-lucide="check-circle-2" aria-hidden="true"></i> ยืนยันรับสินค้า (สำเร็จ)</button>` : ""}
          <button type="button" id="pickup-next-btn" class="outline-button"><i data-lucide="qr-code" aria-hidden="true"></i> สแกนต่อ</button>
        </div>
      </div>`;
    renderIcons(panel);

    $("#pickup-confirm-btn")?.addEventListener("click", async () => {
      const btn = $("#pickup-confirm-btn");
      btn.disabled = true;
      btn.textContent = "กำลังยืนยัน…";
      try {
        const result = await api(`/api/admin/orders/${encodeURIComponent(order.id)}`, {
          method: "PATCH",
          body: JSON.stringify({
            status: "completed",
            trackingNumber: order.tracking_number || "",
            adminNote: order.admin_note || "",
            sendEmail: true,
          }),
        });
        const updated = result.order || { ...order, status: "completed" };
        upsertLocalOrder(updated);
        renderPickupResult(updated, true);
        status(`ยืนยันรับสินค้า #${order.order_number} เรียบร้อยแล้ว`);
      } catch (error) {
        btn.disabled = false;
        btn.innerHTML = `<i data-lucide="check-circle-2" aria-hidden="true"></i> ยืนยันรับสินค้า (สำเร็จ)`;
        renderIcons(btn);
        status(error.message, true);
      }
    });

    $("#pickup-next-btn")?.addEventListener("click", () => {
      $("#pickup-code-input").value = "";
      panel.innerHTML = "";
      void startPickupScanner();
    });
  }

  async function lookupPickupOrder(code) {
    const clean = String(code || "").trim().replace(/^#/, "").replace(/^C4C-PICKUP:/i, "").trim().toUpperCase();
    if (clean.length < 4) { status("กรุณากรอกอย่างน้อย 4 ตัวอักษร", true); return; }
    const panel = $("#pickup-result");

    // Instant 0ms lookup from already-loaded state.orders first
    const exactLocal = state.orders.find((o) => String(o.order_number || "").toUpperCase() === clean);
    if (exactLocal) { renderPickupResult(exactLocal, false); return; }
    const suffixLocal = state.orders.filter((o) => String(o.order_number || "").toUpperCase().endsWith(clean));
    if (suffixLocal.length === 1) { renderPickupResult(suffixLocal[0], false); return; }
    if (suffixLocal.length > 1) {
      panel.innerHTML = `<div class="pickup-card"><div class="pickup-alert warn" style="margin:0">พบ ${suffixLocal.length} รายการที่ลงท้ายด้วย "${esc(clean)}" เลือกรายการที่ต้องการ:</div><div class="pickup-match-list">${suffixLocal.map((o) => `<button type="button" class="pickup-match-btn" data-pick-id="${esc(o.id)}"><span><strong>${esc(o.customer_name)}</strong><span class="secondary">#${esc(o.order_number)}</span></span><span class="status-tag ${esc(o.status)}">${esc(labels[o.status] || o.status)}</span></button>`).join("")}</div></div>`;
      panel.querySelectorAll("[data-pick-id]").forEach((btn) => btn.addEventListener("click", () => {
        const chosen = suffixLocal.find((o) => o.id === btn.dataset.pickId);
        if (chosen) renderPickupResult(chosen, false);
      }));
      return;
    }

    panel.innerHTML = `<div class="pickup-card"><div class="empty-state" style="padding:18px">กำลังค้นหา ${esc(clean)}…</div></div>`;
    try {
      const result = await api(`/api/admin/pickup/lookup?code=${encodeURIComponent(clean)}`);
      upsertLocalOrder(result.order);
      renderPickupResult(result.order, false);
    } catch (error) {
      panel.innerHTML = `<div class="pickup-alert danger">❌ ${esc(error.message)}</div>`;
      status(error.message, true);
    }
  }

  $("#pickup-toggle-cam").addEventListener("click", togglePickupScanner);
  $("#pickup-lookup-form").addEventListener("submit", (event) => {
    event.preventDefault();
    void lookupPickupOrder($("#pickup-code-input").value);
  });

  const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL", "6XL"];
  function renderAnalytics() {
    const scope = $("#analytics-scope")?.value || "paid";
    const validStatuses = scope === "all_active"
      ? ["pending", "paid", "processing", "shipped", "completed"]
      : ["paid", "processing", "shipped", "completed"];
    const orders = state.orders.filter((o) => validStatuses.includes(o.status));

    const productStats = new Map();
    const sizeStats = new Map();
    const buyerStats = new Map();
    let totalUnits = 0;
    let totalProductRev = 0;
    let totalShipping = 0;
    let totalGross = 0;
    let totalAddons = 0;
    let pickupCount = 0;
    let shippingCount = 0;

    for (const order of orders) {
      const orderTotal = Number(order.total || 0);
      const shipFee = Number(order.shipping_fee || 0);
      totalGross += orderTotal;
      totalShipping += shipFee;
      if (order.fulfillment_method === "shipping") shippingCount += 1;
      else pickupCount += 1;

      const buyerKey = (order.customer_email || order.customer_name || order.id).toLowerCase();
      const buyer = buyerStats.get(buyerKey) || { name: order.customer_name || "ลูกค้า", email: order.customer_email || "", orders: 0, qty: 0, total: 0 };
      buyer.orders += 1;
      buyer.total += orderTotal;

      for (const item of order.items || []) {
        const qty = Number(item.quantity || 0);
        const lineRev = Number(item.price || 0) * qty;
        totalUnits += qty;
        totalProductRev += lineRev;
        buyer.qty += qty;
        if (item.addon?.name) totalAddons += qty;

        const pKey = item.name || item.handle || "สินค้า C4C";
        const pStat = productStats.get(pKey) || { name: pKey, qty: 0, revenue: 0 };
        pStat.qty += qty;
        pStat.revenue += lineRev;
        productStats.set(pKey, pStat);

        const sizeKey = String(item.size || "-").toUpperCase();
        sizeStats.set(sizeKey, (sizeStats.get(sizeKey) || 0) + qty);
      }
      buyerStats.set(buyerKey, buyer);
    }

    const avgOrder = orders.length ? totalGross / orders.length : 0;
    $("#analytics-kpis").innerHTML = `
      <article class="stat-card"><span>ยอดขายรวม</span><strong>${money(totalGross)}</strong><small>ค่าสินค้า ${money(totalProductRev)} · ค่าส่ง ${money(totalShipping)}</small></article>
      <article class="stat-card"><span>เสื้อที่ขายได้</span><strong>${totalUnits.toLocaleString("th-TH")} ตัว</strong><small>แอดออนริสแบนด์ ${totalAddons.toLocaleString("th-TH")} ชิ้น</small></article>
      <article class="stat-card"><span>จำนวนคำสั่งซื้อ</span><strong>${orders.length.toLocaleString("th-TH")}</strong><small>รับที่คณะ ${pickupCount} · ไปรษณีย์ ${shippingCount}</small></article>
      <article class="stat-card"><span>ยอดเฉลี่ยต่อบิล</span><strong>${money(avgOrder)}</strong><small>${scope === "paid" ? "เฉพาะรายการที่ชำระแล้ว" : "รวมรายการรอตรวจสลิป"}</small></article>`;

    const byQty = [...productStats.values()].sort((a, b) => b.qty - a.qty);
    const maxQty = byQty[0]?.qty || 1;
    $("#analytics-units-total").textContent = `รวม ${totalUnits.toLocaleString("th-TH")} ตัว`;
    $("#analytics-qty-chart").innerHTML = byQty.length
      ? byQty.map((p) => {
          const pct = Math.max(4, Math.round((p.qty / maxQty) * 100));
          const share = totalUnits ? Math.round((p.qty / totalUnits) * 100) : 0;
          return `<div class="bar-row"><div class="bar-meta"><span class="bar-label" title="${esc(p.name)}">${esc(p.name)}</span><span class="bar-val"><strong>${p.qty} ตัว</strong> (${share}%)</span></div><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div></div>`;
        }).join("")
      : `<div class="empty-state">ยังไม่มีข้อมูลยอดขาย</div>`;

    const byRev = [...productStats.values()].sort((a, b) => b.revenue - a.revenue);
    const maxRev = byRev[0]?.revenue || 1;
    $("#analytics-rev-total").textContent = money(totalProductRev);
    $("#analytics-rev-chart").innerHTML = byRev.length
      ? byRev.map((p) => {
          const pct = Math.max(4, Math.round((p.revenue / maxRev) * 100));
          return `<div class="bar-row"><div class="bar-meta"><span class="bar-label" title="${esc(p.name)}">${esc(p.name)}</span><span class="bar-val"><strong>${money(p.revenue)}</strong> (${p.qty} ตัว)</span></div><div class="bar-track"><div class="bar-fill green" style="width:${pct}%"></div></div></div>`;
        }).join("")
      : `<div class="empty-state">ยังไม่มีข้อมูลยอดขาย</div>`;

    const topBuyers = [...buyerStats.values()].sort((a, b) => b.total - a.total || b.qty - a.qty).slice(0, 10);
    $("#analytics-top-buyers").innerHTML = topBuyers.length
      ? topBuyers.map((b, i) => `
          <div class="buyer-row ${i < 3 ? `top-${i + 1}` : ""}">
            <span class="buyer-rank">${i + 1}</span>
            <div style="min-width:0"><div class="buyer-name">${esc(b.name)}</div><div class="buyer-sub">${esc(b.email)}</div></div>
            <div class="buyer-total"><strong>${money(b.total)}</strong><span>${b.qty} ตัว · ${b.orders} ออเดอร์</span></div>
          </div>`).join("")
      : `<div class="empty-state">ยังไม่มีข้อมูลผู้ซื้อ</div>`;

    const sizes = [...sizeStats.entries()].sort((a, b) => {
      const ia = SIZE_ORDER.indexOf(a[0]);
      const ib = SIZE_ORDER.indexOf(b[0]);
      if (ia >= 0 && ib >= 0) return ia - ib;
      if (ia >= 0) return -1;
      if (ib >= 0) return 1;
      return a[0].localeCompare(b[0]);
    });
    const maxSizeQty = Math.max(1, ...sizes.map(([, q]) => q));
    $("#analytics-addon-note").textContent = `ริสแบนด์ ${totalAddons} ชิ้น`;
    $("#analytics-size-chart").innerHTML = sizes.length
      ? sizes.map(([size, qty]) => {
          const pct = Math.max(4, Math.round((qty / maxSizeQty) * 100));
          const share = totalUnits ? Math.round((qty / totalUnits) * 100) : 0;
          return `<div class="bar-row"><div class="bar-meta"><span class="bar-label">ไซซ์ ${esc(size)}</span><span class="bar-val"><strong>${qty} ตัว</strong> (${share}%)</span></div><div class="bar-track"><div class="bar-fill blue" style="width:${pct}%"></div></div></div>`;
        }).join("")
      : `<div class="empty-state">ยังไม่มีข้อมูลไซซ์</div>`;
  }

  $("#analytics-scope")?.addEventListener("change", renderAnalytics);

  function buildProductionSummary() {
    const scope = $("#summary-scope")?.value || "paid";
    const methodFilter = $("#summary-method")?.value || "";
    const validStatuses = scope === "all_active"
      ? ["pending", "paid", "processing", "shipped", "completed"]
      : scope === "pending_delivery"
        ? ["paid", "processing", "shipped"]
        : ["paid", "processing", "shipped", "completed"];

    const orders = state.orders.filter((o) => {
      if (!validStatuses.includes(o.status)) return false;
      if (methodFilter && (o.fulfillment_method === "shipping" ? "shipping" : "pickup") !== methodFilter) return false;
      return true;
    });

    const sizeSet = new Set(["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"]);
    const matrixMap = new Map();
    const detailMap = new Map();
    let totalUnits = 0;
    let totalAddons = 0;
    let totalProductRev = 0;
    let totalGross = 0;
    let totalShipping = 0;
    let crewneckUnits = 0;
    let poloUnits = 0;
    let otherUnits = 0;
    let pickupOrders = 0;
    let shippingOrders = 0;

    for (const order of orders) {
      totalGross += Number(order.total || 0);
      totalShipping += Number(order.shipping_fee || 0);
      if (order.fulfillment_method === "shipping") shippingOrders += 1;
      else pickupOrders += 1;

      for (const item of order.items || []) {
        const qty = Number(item.quantity || 0);
        if (qty <= 0) continue;
        const name = item.name || item.handle || "สินค้า C4C";
        const sku = item.sku || item.handle || "—";
        const size = String(item.size || "-").toUpperCase();
        const addonName = item.addon?.name || "";
        const lineRev = Number(item.price || 0) * qty;
        sizeSet.add(size);

        totalUnits += qty;
        totalProductRev += lineRev;
        if (addonName) totalAddons += qty;
        if (/โปโล|polo/i.test(name) || /polo/i.test(sku)) poloUnits += qty;
        else if (/คอกลม|tee|crew/i.test(name) || /tee/i.test(sku)) crewneckUnits += qty;
        else otherUnits += qty;

        const mKey = `${name}|${sku}`;
        const mRow = matrixMap.get(mKey) || { name, sku, sizes: {}, totalQty: 0, addons: 0, revenue: 0 };
        mRow.sizes[size] = (mRow.sizes[size] || 0) + qty;
        mRow.totalQty += qty;
        if (addonName) mRow.addons += qty;
        mRow.revenue += lineRev;
        matrixMap.set(mKey, mRow);

        const dKey = `${name}|${sku}|${size}|${addonName || "ไม่มี"}`;
        const dRow = detailMap.get(dKey) || { name, sku, size, addon: addonName || "—", qty: 0, revenue: 0, orderNumbers: [] };
        dRow.qty += qty;
        dRow.revenue += lineRev;
        if (order.order_number && !dRow.orderNumbers.includes(order.order_number)) dRow.orderNumbers.push(order.order_number);
        detailMap.set(dKey, dRow);
      }
    }

    const sizes = [...sizeSet].sort((a, b) => {
      const ia = SIZE_ORDER.indexOf(a);
      const ib = SIZE_ORDER.indexOf(b);
      if (ia >= 0 && ib >= 0) return ia - ib;
      if (ia >= 0) return -1;
      if (ib >= 0) return 1;
      return a.localeCompare(b);
    });

    const matrixRows = [...matrixMap.values()].sort((a, b) => b.totalQty - a.totalQty || a.name.localeCompare(b.name, "th"));
    const sizeTotals = Object.fromEntries(sizes.map((s) => [s, matrixRows.reduce((sum, r) => sum + (r.sizes[s] || 0), 0)]));
    const detailRows = [...detailMap.values()].sort((a, b) => a.name.localeCompare(b.name, "th") || (SIZE_ORDER.indexOf(a.size) - SIZE_ORDER.indexOf(b.size)) || a.size.localeCompare(b.size));

    return { scope, methodFilter, orders, sizes, matrixRows, sizeTotals, detailRows, totalUnits, totalAddons, totalProductRev, totalGross, totalShipping, crewneckUnits, poloUnits, otherUnits, pickupOrders, shippingOrders };
  }

  function renderSummary() {
    const s = buildProductionSummary();
    $("#summary-meta").textContent = `${s.orders.length} คำสั่งซื้อ · ${s.matrixRows.length} แบบ/สี · รวม ${s.totalUnits} ตัว`;
    $("#summary-kpis").innerHTML = `
      <article class="stat-card"><span>เสื้อทั้งหมดที่ต้องสั่ง</span><strong>${s.totalUnits.toLocaleString("th-TH")} ตัว</strong><small>จาก ${s.orders.length} คำสั่งซื้อ (รับที่คณะ ${s.pickupOrders} · ไปรษณีย์ ${s.shippingOrders})</small></article>
      <article class="stat-card"><span>เสื้อคอกลม / เสื้อโปโล</span><strong>${s.crewneckUnits.toLocaleString("th-TH")} / ${s.poloUnits.toLocaleString("th-TH")} ตัว</strong><small>${s.otherUnits ? `อื่นๆ ${s.otherUnits} ตัว · ` : ""}แยกตามประเภทชัดเจน</small></article>
      <article class="stat-card"><span>ริสแบนด์ / ของแถม</span><strong>${s.totalAddons.toLocaleString("th-TH")} ชิ้น</strong><small>รวมแอดออนทั้งหมดตามเงื่อนไข</small></article>
      <article class="stat-card"><span>ยอดรวมทั้งหมด</span><strong>${money(s.totalGross)}</strong><small>ค่าสินค้า ${money(s.totalProductRev)} · ค่าส่ง ${money(s.totalShipping)}</small></article>`;

    if (!s.matrixRows.length) {
      $("#summary-matrix-wrap").innerHTML = `<div class="empty-state">ยังไม่มีรายการเสื้อตามตัวกรองที่เลือก</div>`;
      $("#summary-detail-wrap").innerHTML = `<div class="empty-state">ยังไม่มีข้อมูลรายละเอียด</div>`;
      $("#summary-detail-count").textContent = "0 รายการ";
      return;
    }

    const headCells = [
      `<th>แบบ / สี (SKU)</th>`,
      ...s.sizes.map((sz) => `<th>${esc(sz)}</th>`),
      `<th class="col-total">รวม (ตัว)</th>`,
      `<th>ริสแบนด์</th>`,
      `<th>ยอดสินค้า (฿)</th>`,
    ].join("");

    const bodyRows = s.matrixRows.map((row) => `
      <tr>
        <td><strong>${esc(row.name)}</strong><span class="secondary">${esc(row.sku)}</span></td>
        ${s.sizes.map((sz) => {
          const q = row.sizes[sz] || 0;
          return `<td class="${q ? "has-qty" : "zero"}">${q || "—"}</td>`;
        }).join("")}
        <td class="col-total">${row.totalQty}</td>
        <td class="${row.addons ? "has-qty" : "zero"}">${row.addons || "—"}</td>
        <td style="text-align:right">${money(row.revenue)}</td>
      </tr>`).join("");

    const footRow = `
      <tr>
        <td>รวมทั้งหมด (${s.matrixRows.length} แบบ/สี)</td>
        ${s.sizes.map((sz) => `<td>${s.sizeTotals[sz] || 0}</td>`).join("")}
        <td class="col-total">${s.totalUnits}</td>
        <td>${s.totalAddons}</td>
        <td style="text-align:right">${money(s.totalProductRev)}</td>
      </tr>`;

    $("#summary-matrix-wrap").innerHTML = `<table class="matrix-table"><thead><tr>${headCells}</tr></thead><tbody>${bodyRows}</tbody><tfoot>${footRow}</tfoot></table>`;

    $("#summary-detail-count").textContent = `${s.detailRows.length} แถว`;
    renderTable(
      $("#summary-detail-wrap"),
      ["แบบ / สี", "SKU", "ไซซ์", "ริสแบนด์ / แอดออน", "จำนวน (ตัว)", "ยอดสินค้า", "จำนวนออเดอร์"],
      s.detailRows.map((row) => `<tr><td><strong>${esc(row.name)}</strong></td><td>${esc(row.sku)}</td><td><span class="pickup-size-badge" style="font-size:12px">${esc(row.size)}</span></td><td>${esc(row.addon)}</td><td><strong>${row.qty} ตัว</strong></td><td>${money(row.revenue)}</td><td>${row.orderNumbers.length} ออเดอร์</td></tr>`),
      "ยังไม่มีข้อมูล"
    );
  }

  function exportSummaryXlsx() {
    if (typeof window.XLSX === "undefined") {
      status("ไลบรารี Excel กำลังโหลด กรุณาลองอีกครั้งในสักครู่", true);
      return;
    }
    const s = buildProductionSummary();
    const wb = window.XLSX.utils.book_new();

    // Sheet 1: Matrix (Product/Color x Size)
    const matrixHeader = ["แบบ / สี", "SKU", ...s.sizes, "รวม (ตัว)", "ริสแบนด์ (ชิ้น)", "ยอดสินค้า (บาท)"];
    const matrixAoa = [
      matrixHeader,
      ...s.matrixRows.map((r) => [r.name, r.sku, ...s.sizes.map((sz) => r.sizes[sz] || 0), r.totalQty, r.addons, Number(r.revenue.toFixed(2))]),
      ["รวมทั้งหมด", "", ...s.sizes.map((sz) => s.sizeTotals[sz] || 0), s.totalUnits, s.totalAddons, Number(s.totalProductRev.toFixed(2))],
    ];
    const wsMatrix = window.XLSX.utils.aoa_to_sheet(matrixAoa);
    wsMatrix["!cols"] = matrixHeader.map((h, i) => ({ wch: i === 0 ? 34 : i === 1 ? 16 : i >= matrixHeader.length - 3 ? 16 : 8 }));
    window.XLSX.utils.book_append_sheet(wb, wsMatrix, "สรุปแบบสีxไซซ์");

    // Sheet 2: Overview by Category & Fulfillment
    const overviewAoa = [
      ["หัวข้อสรุป", "จำนวน / ยอด"],
      ["จำนวนคำสั่งซื้อทั้งหมด", s.orders.length],
      ["จำนวนเสื้อรวมทั้งหมด (ตัว)", s.totalUnits],
      ["เสื้อคอกลม (ตัว)", s.crewneckUnits],
      ["เสื้อโปโล (ตัว)", s.poloUnits],
      ["สินค้าประเภทอื่น (ตัว)", s.otherUnits],
      ["ริสแบนด์ / แอดออน (ชิ้น)", s.totalAddons],
      ["ออเดอร์รับเองที่คณะ", s.pickupOrders],
      ["ออเดอร์ส่งไปรษณีย์", s.shippingOrders],
      ["ยอดค่าสินค้ารวม (บาท)", Number(s.totalProductRev.toFixed(2))],
      ["ยอดค่าส่งรวม (บาท)", Number(s.totalShipping.toFixed(2))],
      ["ยอดรวมสุทธิทั้งหมด (บาท)", Number(s.totalGross.toFixed(2))],
    ];
    const wsOverview = window.XLSX.utils.aoa_to_sheet(overviewAoa);
    wsOverview["!cols"] = [{ wch: 30 }, { wch: 18 }];
    window.XLSX.utils.book_append_sheet(wb, wsOverview, "ภาพรวมยอดสั่งผลิต");

    // Sheet 3: Detailed rows + Order Numbers
    const detailHeader = ["แบบ / สี", "SKU", "ไซซ์", "ริสแบนด์ / แอดออน", "จำนวน (ตัว)", "ยอดสินค้า (บาท)", "เลขคำสั่งซื้อที่เกี่ยวข้อง"];
    const detailAoa = [
      detailHeader,
      ...s.detailRows.map((r) => [r.name, r.sku, r.size, r.addon, r.qty, Number(r.revenue.toFixed(2)), r.orderNumbers.join(", ")]),
    ];
    const wsDetail = window.XLSX.utils.aoa_to_sheet(detailAoa);
    wsDetail["!cols"] = [{ wch: 34 }, { wch: 16 }, { wch: 10 }, { wch: 20 }, { wch: 14 }, { wch: 16 }, { wch: 48 }];
    window.XLSX.utils.book_append_sheet(wb, wsDetail, "รายละเอียดตามไซซ์");

    window.XLSX.writeFile(wb, `c4c-shirt-summary-${new Date().toISOString().slice(0, 10)}.xlsx`);
    status("ส่งออกไฟล์ Excel สรุปยอดเสื้อ (3 ชีต) เรียบร้อยแล้ว");
  }

  function exportSummaryCsv() {
    const s = buildProductionSummary();
    const header = ["แบบ / สี", "SKU", ...s.sizes, "รวม (ตัว)", "ริสแบนด์ (ชิ้น)", "ยอดสินค้า (บาท)"];
    const rows = [
      ...s.matrixRows.map((r) => [r.name, r.sku, ...s.sizes.map((sz) => r.sizes[sz] || 0), r.totalQty, r.addons, r.revenue.toFixed(2)]),
      ["รวมทั้งหมด", "", ...s.sizes.map((sz) => s.sizeTotals[sz] || 0), s.totalUnits, s.totalAddons, s.totalProductRev.toFixed(2)],
    ];
    const csv = [header, ...rows].map((row) => row.map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`).join(",")).join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }));
    link.download = `c4c-shirt-summary-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
    status("ดาวน์โหลดไฟล์ CSV สรุปยอดเสื้อแล้ว");
  }

  async function copySummaryTsv() {
    const s = buildProductionSummary();
    const header = ["แบบ / สี", "SKU", ...s.sizes, "รวม (ตัว)", "ริสแบนด์", "ยอดสินค้า (บาท)"];
    const rows = [
      ...s.matrixRows.map((r) => [r.name, r.sku, ...s.sizes.map((sz) => r.sizes[sz] || 0), r.totalQty, r.addons, r.revenue.toFixed(2)]),
      ["รวมทั้งหมด", "", ...s.sizes.map((sz) => s.sizeTotals[sz] || 0), s.totalUnits, s.totalAddons, s.totalProductRev.toFixed(2)],
    ];
    try {
      await navigator.clipboard.writeText([header, ...rows].map((r) => r.join("\t")).join("\n"));
      status("คัดลอกตารางสรุปยอดเสื้อแล้ว วางลง Google Sheets / Excel ได้เลย");
    } catch {
      status("คัดลอกไม่สำเร็จ กรุณากดปุ่มส่งออก Excel แทน", true);
    }
  }

  $("#summary-scope")?.addEventListener("change", renderSummary);
  $("#summary-method")?.addEventListener("change", renderSummary);
  $("#summary-export-xlsx")?.addEventListener("click", exportSummaryXlsx);
  $("#summary-export-csv")?.addEventListener("click", exportSummaryCsv);
  $("#summary-copy")?.addEventListener("click", copySummaryTsv);

  document.addEventListener("change", (event) => {
    const quick = event.target.closest("[data-quick-status]");
    if (quick) void quickUpdateStatus(quick.dataset.quickStatus, quick.value, quick);
  });

  setInterval(() => {
    if (document.visibilityState !== "visible") return;
    if (state.currentView === "orders" || state.currentView === "dashboard" || state.currentView === "analytics" || state.currentView === "summary" || $("#sheet-dialog")?.open) {
      void loadOrders({ silent: true });
    }
  }, 25000);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && (state.currentView === "orders" || state.currentView === "dashboard" || state.currentView === "analytics" || state.currentView === "summary" || $("#sheet-dialog")?.open)) {
      void loadOrders({ silent: true });
    }
  });

  $("#order-dialog").addEventListener("click", (event) => { if (event.target === $("#order-dialog")) $("#order-dialog").close(); });
  $("#slip-lightbox-close").addEventListener("click", () => $("#slip-lightbox").close());
  $("#slip-lightbox").addEventListener("click", (event) => { if (event.target === $("#slip-lightbox")) $("#slip-lightbox").close(); });
  renderIcons();
  const initialTab = new URLSearchParams(location.search).get("tab");
  if (initialTab && $(`#view-${initialTab}`)) switchView(initialTab);
  connectLiveStorefront();
  Promise.all([loadCore(), loadUsers(), loadOrders()]).then(() => { renderDashboard(); renderAnalytics(); renderSummary(); });
})();
