(() => {
  const list = document.getElementById("orders");
  const dialog = document.getElementById("order-dialog");
  let orders = [];
  let activeFilter = "all";
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const money = (value, currency = "THB") => `${currency === "THB" ? "฿" : ""}${Number(value || 0).toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}${currency === "THB" ? "" : ` ${esc(currency)}`}`;
  const date = (value) => {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? "ไม่ทราบวันที่" : new Intl.DateTimeFormat("th-TH", { day: "numeric", month: "short", year: "numeric" }).format(parsed);
  };
  const statusInfo = (status) => {
    if (status === "completed") return { label: "สำเร็จ", group: "success", icon: "✓" };
    if (status === "cancelled") return { label: "ยกเลิก", group: "cancelled", icon: "×" };
    if (status === "shipped") return { label: "กำลังจัดส่ง", group: "progress", icon: "↗" };
    if (status === "processing") return { label: "กำลังดำเนินการ", group: "progress", icon: "↻" };
    if (status === "paid") return { label: "ตรวจสอบแล้ว", group: "progress", icon: "✓" };
    return { label: "รอตรวจสอบ", group: "pending", icon: "◷" };
  };
  const visibleOrders = () => orders.filter((order) => {
    const group = statusInfo(order.status).group;
    return activeFilter === "all" || (activeFilter === "progress" ? ["progress", "pending"].includes(group) : group === activeFilter);
  });
  function showDetails(order) {
    const items = Array.isArray(order.items) ? order.items : [];
    const address = order.fulfillment_method === "shipping"
      ? [order.shipping_address?.address1, order.shipping_address?.address2, order.shipping_address?.district, order.shipping_address?.province, order.shipping_address?.postalCode].filter(Boolean).join(" ")
      : "รับสินค้าด้วยตนเอง";
    const body = dialog.querySelector(".dialog-body");
    body.innerHTML = `<div class="detail-row"><span>สถานะ</span><strong>${esc(statusInfo(order.status).label)}</strong></div><div class="detail-row"><span>วันที่สั่งซื้อ</span><strong>${esc(date(order.created_at))}</strong></div><div class="detail-row"><span>ผู้รับ</span><strong>${esc(order.customer_name || "—")}</strong></div><div class="detail-row"><span>เบอร์โทร</span><strong>${esc(order.phone || "—")}</strong></div><div class="detail-row"><span>อีเมล</span><strong>${esc(order.customer_email || "—")}</strong></div><div class="detail-row"><span>ที่อยู่ / วิธีรับ</span><strong>${esc(address || "—")}</strong></div>${order.tracking_number ? `<div class="detail-row"><span>เลขพัสดุ</span><strong>${esc(order.tracking_number)}</strong></div>` : ""}<div class="detail-items">${items.map((item) => `<div class="detail-item">${item.image ? `<img src="${esc(item.image)}" alt="">` : ""}<p><strong>${esc(item.name)}</strong><br><span>ไซซ์ ${esc(item.size)}${item.addon?.name ? ` · ${esc(item.addon.name)}` : ""} × ${Number(item.quantity) || 0}</span></p><strong>${money(Number(item.price || 0) * Number(item.quantity || 0), order.currency)}</strong></div>`).join("")}</div><div class="detail-row"><span>ค่าจัดส่ง</span><strong>${Number(order.shipping_fee || 0) ? money(order.shipping_fee, order.currency) : "ฟรี"}</strong></div>${order.admin_note ? `<div class="detail-row"><span>หมายเหตุจากร้าน</span><strong>${esc(order.admin_note)}</strong></div>` : ""}<div class="dialog-total"><span>ยอดรวม</span><strong>${money(order.total, order.currency)}</strong></div>`;
    dialog.querySelector("#dialog-title").textContent = `คำสั่งซื้อ ${order.order_number ? `#${order.order_number}` : ""}`;
    dialog.showModal();
  }
  function render() {
    const visible = visibleOrders();
    if (!visible.length) {
      list.innerHTML = orders.length
        ? `<div class="empty"><h2>ไม่พบรายการในหมวดนี้</h2><p>ลองเลือกตัวกรองสถานะอื่น</p></div>`
        : `<div class="empty"><h2>ยังไม่มีประวัติการสั่งซื้อ</h2><p>เมื่อคุณสั่งซื้อสินค้า รายการจะแสดงที่นี่</p><a href="/">เลือกชมสินค้า</a></div>`;
      return;
    }
    list.innerHTML = visible.map((order, index) => {
      const info = statusInfo(order.status);
      const item = Array.isArray(order.items) ? order.items[0] : null;
      const count = (order.items || []).reduce((sum, row) => sum + Number(row.quantity || 0), 0);
      return `<article class="order-card"><div class="order-main"><span class="thumb">${item?.image ? `<img src="${esc(item.image)}" alt="${esc(item.name || "สินค้า")}" loading="lazy">` : `<span class="thumb-empty">C4C</span>`}</span><div class="order-info"><h2>คำสั่งซื้อ #${esc(order.order_number || String(index + 1).padStart(6, "0"))}</h2><p>สั่งซื้อเมื่อ ${esc(date(order.created_at))}　|　${count} รายการ</p></div></div><span class="status ${info.group}">${info.icon}　${info.label}</span><div class="total"><span>ยอดรวม</span><strong>${money(order.total, order.currency)}</strong></div><button class="details" type="button" data-order="${esc(order.id)}">ดูรายละเอียด <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h15m-6-7 7 7-7 7"/></svg></button></article>`;
    }).join("");
    list.querySelectorAll("[data-order]").forEach((button) => button.addEventListener("click", () => {
      const order = orders.find((entry) => String(entry.id) === button.dataset.order);
      if (order) showDetails(order);
    }));
  }
  document.querySelectorAll(".filter").forEach((button) => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter").forEach((filter) => filter.setAttribute("aria-pressed", String(filter === button)));
    render();
  }));
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  fetch("/api/account/orders", { credentials: "same-origin", cache: "no-store" }).then(async (response) => {
    const result = await response.json().catch(() => ({}));
    if (response.status === 401) { list.innerHTML = `<div class="empty"><h2>เข้าสู่ระบบเพื่อดูรายการสั่งซื้อ</h2><p>ประวัติการสั่งซื้อจะแสดงเฉพาะบัญชีของคุณ</p><a href="/account">ไปหน้าเข้าสู่ระบบ</a></div>`; return; }
    if (!response.ok) throw new Error(result.error || "โหลดประวัติการสั่งซื้อไม่สำเร็จ");
    orders = Array.isArray(result.orders) ? result.orders : [];
    render();
  }).catch(() => { list.innerHTML = `<div class="error">โหลดประวัติการสั่งซื้อไม่สำเร็จ <button class="retry" type="button">ลองอีกครั้ง</button></div>`; list.querySelector(".retry").addEventListener("click", () => location.reload()); });
})();
