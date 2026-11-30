(() => {
  const CART_KEY = "c4c-store-cart";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  const money = (value, currency = "THB") => new Intl.NumberFormat("th-TH", { style: "currency", currency, maximumFractionDigits: 2 }).format(Number(value) || 0);
  const state = { products: [], sizeSets: [], settings: {}, items: [], step: 1, method: "pickup", slip: null, customer: null };
  const catalog = new Map();

  function notice(message, good = false) {
    const node = $("#notice");
    node.textContent = message;
    node.className = `notice show${good ? " ok" : ""}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cart() {
    try {
      const parsed = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  const cleanItems = () => state.items
    .map((item) => ({ ...item, product: catalog.get(item.handle) }))
    .filter((item) => item.product && Number.isInteger(Number(item.quantity)) && Number(item.quantity) > 0);
  const itemUnitPrice = (item) => { const set = state.sizeSets.find((entry) => entry.id === item.product.sizeSetId); const adjustment = Number(set?.rows.find((row) => row.size === item.size)?.priceAdjustment || 0); return Number(item.product.price) + adjustment + (item.addon && item.product.addon?.enabled ? Number(item.product.addon.price || 0) : 0); };
  const subtotal = () => cleanItems().reduce((sum, item) => sum + itemUnitPrice(item) * Number(item.quantity), 0);
  const shipping = () => state.method === "shipping" ? Number(state.settings.shippingFee || 0) : 0;
  const total = () => subtotal() + shipping();
  const productImage = (product) => product?.images?.[0]?.url || product?.image || "/c4c/c4c-logo-white.png";

  function lineItems() {
    return cleanItems().map((item) => { const { product, size, quantity } = item; return `
      <article class="line-item">
        <img src="${esc(productImage(product))}" alt="${esc(product.name)}">
        <div><strong>${esc(product.name)}</strong><small>ไซซ์ ${esc(size)} × ${Number(quantity)}${item.addon && product.addon?.enabled ? ` · ${esc(product.addon.name || "ริสแบนด์ C4C")}` : ""}</small></div>
        <b>${money(itemUnitPrice(item) * Number(quantity), product.currency || "THB")}</b>
      </article>`; }).join("");
  }

  function summary() {
    return `<section class="box">
      <div class="section-title"><span class="slash">//</span><h2>รายการสินค้า</h2></div>
      <div class="line-items">${lineItems()}</div>
      <div class="totals">
        <div class="total-row"><span>ยอดสินค้า</span><strong>${money(subtotal())}</strong></div>
        <div class="total-row"><span>ค่าจัดส่ง</span><strong>${shipping() ? money(shipping()) : "ฟรี"}</strong></div>
        <div class="total-row grand"><span>ยอดชำระทั้งหมด</span><strong>${money(total())}</strong></div>
      </div>
    </section>`;
  }

  function setStep(step) {
    state.step = step;
    $$(".step-panel").forEach((panel) => panel.classList.toggle("active", panel.id === `checkout-step-${step}`));
    $$('[data-step-indicator]').forEach((node) => {
      const index = Number(node.dataset.stepIndicator);
      node.classList.toggle("active", index === step);
      node.classList.toggle("complete", index < step);
    });
    $$(".steps>i").forEach((node, index) => node.classList.toggle("done", index + 1 < step));
    $("#notice").className = "notice";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderPayment() {
    $("#checkout-step-1").innerHTML = `<div class="checkout-grid">
      <div class="column summary-column">
        <section class="box">
          <div class="section-title"><span class="slash">//</span><h2>วิธีรับสินค้า</h2></div>
          <div class="fulfillment-options">
            <label class="fulfillment ${state.method === "pickup" ? "selected" : ""}">
              <input type="radio" name="fulfillment" value="pickup" ${state.method === "pickup" ? "checked" : ""}>
              <svg viewBox="0 0 48 48" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 20h38l-4-11H9L5 20Z"/><path d="M8 20v21h32V20M5 20c0 5 8 5 8 0 0 5 9 5 9 0 0 5 9 5 9 0 0 5 8 5 8 0M18 41V29h12v12"/></svg>
              <span><strong>รับเองที่คณะ</strong><small>ไม่มีค่าจัดส่ง</small></span>
            </label>
            <label class="fulfillment ${state.method === "shipping" ? "selected" : ""}">
              <input type="radio" name="fulfillment" value="shipping" ${state.method === "shipping" ? "checked" : ""}>
              <svg viewBox="0 0 48 48" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h25v22H4zM29 20h8l7 8v6H29z"/><circle cx="13" cy="37" r="4"/><circle cx="36" cy="37" r="4"/><path d="M8 18h16M8 24h11"/></svg>
              <span><strong>ส่งไปรษณีย์</strong><small>ค่าจัดส่ง ${money(state.settings.shippingFee || 0)}</small></span>
            </label>
          </div>
        </section>
        ${summary()}
      </div>
    </div>
    <div class="actions checkout-step-actions"><a class="button" href="/">← กลับ</a><button class="button primary" id="to-slip">ถัดไป <span aria-hidden="true">→</span></button></div>`;

    $$('input[name="fulfillment"]').forEach((input) => input.addEventListener("change", () => {
      state.method = input.value;
      renderPayment();
    }));
    $("#to-slip")?.addEventListener("click", () => {
      renderSlip();
      setStep(2);
    });
  }

  function renderSlip() {
    const configured = Boolean(state.settings.bankName && state.settings.bankAccountName && state.settings.bankAccountNumber);
    $("#checkout-step-2").innerHTML = `<div class="slip-step-layout">
      <section class="box transfer-account-box">
        <div class="section-title"><span class="slash">//</span><h2>โอนยอด</h2></div>
        <p class="subcopy">โอนเงิน <strong class="slip-total">${money(total())}</strong> ไปยังบัญชีนี้ จากนั้นแนบสลิปเพื่อดำเนินการต่อ</p>
        ${configured ? `<div class="account-grid">
          <div class="account-row"><span>ธนาคาร</span><strong>${esc(state.settings.bankName)}</strong></div>
          <div class="account-row"><span>ชื่อบัญชี</span><strong>${esc(state.settings.bankAccountName)}</strong></div>
          <div class="account-row account-number-row"><span>เลขบัญชี</span><div class="account-number-value"><strong>${esc(state.settings.bankAccountNumber)}</strong><button type="button" class="copy-account-button" aria-label="คัดลอกเลขบัญชี">คัดลอก</button></div></div>
        </div>` : `<div class="missing-account">ยังไม่มีข้อมูลบัญชีรับโอน กรุณาติดต่อร้านค้า</div>`}
      </section>
      <section class="box slip-box">
        <div class="section-title"><span class="slash">//</span><h2>แนบสลิปโอนเงิน</h2></div>
        <p class="subcopy">รองรับ JPG, PNG หรือ WEBP</p>
        <div id="slip-upload-area"></div>
      </section>
      <aside class="box slip-order-summary"><h2>สรุปคำสั่งซื้อ</h2><div class="total-row grand"><span>ยอดรวม</span><strong>${money(total())}</strong></div></aside>
      <div class="actions slip-actions"><button type="button" class="button" id="back-payment">← กลับ</button><button type="button" class="button primary" id="to-recipient" ${configured ? "" : "disabled"}>ถัดไป <span aria-hidden="true">→</span></button></div>
    </div>`;
    drawSlipUpload();
    $(".copy-account-button")?.addEventListener("click", async (event) => {
      const button = event.currentTarget;
      const accountNumber = String(state.settings.bankAccountNumber || "");
      try {
        if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(accountNumber);
        else {
          const field = document.createElement("textarea");
          field.value = accountNumber;
          field.setAttribute("readonly", "");
          field.style.cssText = "position:fixed;left:-9999px;opacity:0";
          document.body.append(field);
          field.select();
          const copied = document.execCommand("copy");
          field.remove();
          if (!copied) throw new Error("คัดลอกไม่ได้");
        }
        button.textContent = "คัดลอกแล้ว";
        button.classList.add("copied");
        window.setTimeout(() => {
          if (!button.isConnected) return;
          button.textContent = "คัดลอก";
          button.classList.remove("copied");
        }, 1800);
      } catch {
        button.textContent = "คัดลอกไม่สำเร็จ";
        window.setTimeout(() => { if (button.isConnected) button.textContent = "คัดลอก"; }, 2200);
      }
    });
    $("#back-payment").addEventListener("click", () => { renderPayment(); setStep(1); });
    $("#to-recipient").addEventListener("click", () => {
      if (!configured) { notice("ยังไม่มีข้อมูลบัญชีรับโอน กรุณาติดต่อร้านค้า"); return; }
      if (!state.slip) { notice("กรุณาแนบสลิปก่อนดำเนินการต่อ"); return; }
      renderRecipient();
      setStep(3);
    });
  }

  function drawSlipUpload() {
    const area = $("#slip-upload-area");
    if (!state.slip) {
      area.innerHTML = `<label class="slip-label" for="slip-file">
        <input id="slip-file" type="file" accept="image/*,.heic,.heif,.jfif,.avif,.bmp,.gif,.pdf">
        <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M16 21V4m0 0-7 7m7-7 7 7M5 19v8h22v-8"/></svg>
        <strong>เลือกภาพสลิป</strong><small>รองรับไฟล์ภาพทุกชนิด (JPG, PNG, WEBP, HEIC, GIF, PDF) · ย่อขนาดให้อัตโนมัติ</small>
      </label>`;
      $("#slip-file").addEventListener("change", readSlip);
      return;
    }
    const isPdf = state.slip.type === "application/pdf";
    const previewHtml = isPdf
      ? `<div class="slip-preview" style="display:grid;place-items:center;background:#18181c;color:#fc44a1;font-weight:700;font-size:13px">PDF</div>`
      : `<img class="slip-preview" src="data:${esc(state.slip.type)};base64,${state.slip.data}" alt="ตัวอย่างสลิปที่เลือก">`;
    area.innerHTML = `<div class="slip-preview-card">
      ${previewHtml}
      <div class="slip-file-info"><strong>${esc(state.slip.name)}</strong><small>แนบหลักฐานแล้ว</small></div>
      <button class="remove-slip" type="button" id="remove-slip">ลบไฟล์</button>
    </div>`;
    $("#remove-slip").addEventListener("click", () => {
      state.slip = null;
      drawSlipUpload();
    });
  }

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("อ่านไฟล์สลิปไม่สำเร็จ"));
      reader.readAsDataURL(file);
    });
  }

  function convertImageToJpeg(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          const maxSide = 1800;
          const scale = Math.min(1, maxSide / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
          const width = Math.max(1, Math.round((img.naturalWidth || 1) * scale));
          const height = Math.max(1, Math.round((img.naturalHeight || 1) * scale));
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
          URL.revokeObjectURL(url);
          resolve(dataUrl);
        } catch (err) {
          URL.revokeObjectURL(url);
          reject(err);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("ไม่สามารถแปลงภาพได้"));
      };
      img.src = url;
    });
  }

  async function readSlip(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 20 * 1024 * 1024) {
      notice("ไฟล์ใหญ่เกินไป (กรุณาเลือกไฟล์ขนาดไม่เกิน 20 MB)");
      event.target.value = "";
      return;
    }
    const lowerName = String(file.name || "").toLowerCase();
    const isPdf = file.type === "application/pdf" || lowerName.endsWith(".pdf");
    try {
      if (!isPdf) {
        try {
          const jpegDataUrl = await convertImageToJpeg(file);
          const base64 = jpegDataUrl.split(",")[1] || "";
          if (base64) {
            state.slip = { name: file.name, type: "image/jpeg", data: base64 };
            drawSlipUpload();
            return;
          }
        } catch {
          // Fall back to sending original file bytes (e.g. raw HEIC on non-Safari browsers)
        }
      }
      if (file.size > 8 * 1024 * 1024) {
        notice("ไฟล์นี้มีขนาดเกิน 8 MB กรุณาแคปหน้าจอสลิปแล้วอัปโหลดใหม่");
        event.target.value = "";
        return;
      }
      const dataUrl = await fileToDataUrl(file);
      const base64 = dataUrl.split(",")[1] || "";
      const fallbackType = isPdf ? "application/pdf" : (file.type || "image/jpeg");
      state.slip = { name: file.name, type: fallbackType, data: base64 };
      drawSlipUpload();
    } catch {
      notice("อ่านไฟล์สลิปไม่สำเร็จ กรุณาลองเลือกไฟล์ใหม่อีกครั้ง");
      event.target.value = "";
    }
  }

  function renderRecipient() {
    const addressRequired = state.method === "shipping";
    $("#checkout-step-3").innerHTML = `<section class="box form-box">
      <div class="section-title"><span class="slash">//</span><h2>ข้อมูลผู้รับ</h2></div>
      <p class="subcopy">กรอกข้อมูลติดต่อ${addressRequired ? "และที่อยู่จัดส่ง" : "สำหรับรับสินค้า"}</p>
      <form id="recipient-form" class="recipient-form">
        <label class="field"><span>ชื่อ-นามสกุล <i>*</i></span><input name="customerName" autocomplete="name" required maxlength="160" placeholder="ชื่อและนามสกุล" value="${esc(state.user?.name || "")}"></label>
        <label class="field"><span>เบอร์โทรศัพท์ <i>*</i></span><input name="phone" type="tel" autocomplete="tel" required minlength="8" maxlength="32" placeholder="เบอร์โทรศัพท์"></label>
        <label class="field"><span>อีเมล (จากบัญชี Google) <i>*</i></span><input name="customerEmail" type="email" autocomplete="email" readonly value="${esc(state.user?.email || "")}" style="background:#18181b;color:#f4f4f5;cursor:default"></label>
        <label class="field wide"><span>ช่องทางติดต่ออื่น</span><input name="additionalContact" maxlength="180" placeholder="Facebook, Instagram หรือ LINE (ถ้ามี)"></label>
        ${addressRequired ? `<label class="field wide"><span>ที่อยู่จัดส่ง <i>*</i></span><textarea name="address1" autocomplete="street-address" required placeholder="บ้านเลขที่ ถนน แขวง/ตำบล"></textarea></label>
          <label class="field"><span>อำเภอ / เขต <i>*</i></span><input name="district" autocomplete="address-level2" required maxlength="180"></label>
          <label class="field"><span>จังหวัด <i>*</i></span><input name="province" autocomplete="address-level1" required maxlength="180"></label>
          <label class="field"><span>รหัสไปรษณีย์ <i>*</i></span><input name="postalCode" autocomplete="postal-code" required maxlength="20"></label>
          <label class="field"><span>รายละเอียดเพิ่มเติม</span><input name="address2" autocomplete="address-line2" maxlength="180"></label>` : `<input type="hidden" name="address1"><input type="hidden" name="district"><input type="hidden" name="province"><input type="hidden" name="postalCode"><input type="hidden" name="address2">`}
        <div class="actions wide"><button type="button" class="button" id="back-slip">← กลับ</button><button type="submit" class="button primary">ยืนยันคำสั่งซื้อ <span aria-hidden="true">→</span></button></div>
      </form>
    </section>`;
    $("#back-slip").addEventListener("click", () => { renderSlip(); setStep(2); });
    $("#recipient-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      state.customer = Object.fromEntries(new FormData(event.currentTarget).entries());
      await submitOrder();
    });
  }

  async function submitOrder() {
    const button = $('#recipient-form button[type="submit"]');
    button.disabled = true;
    button.textContent = "กำลังบันทึกคำสั่งซื้อ…";
    try {
      const customer = state.customer;
      const payload = {
        customerName: customer.customerName,
        customerEmail: state.user?.email || customer.customerEmail,
        phone: customer.phone,
        additionalContact: customer.additionalContact,
        fulfillmentMethod: state.method,
        shippingAddress: { address1: customer.address1, address2: customer.address2, district: customer.district, province: customer.province, postalCode: customer.postalCode },
        items: cleanItems().map(({ handle, size, quantity, addon }) => ({ handle, size, quantity, addon: Boolean(addon) })),
        paymentSlip: state.slip,
      };
      const response = await fetch("/api/orders", { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (response.status === 401) {
        window.location.replace("/account?next=/checkout");
        return;
      }
      if (!response.ok) throw new Error(result.error || "บันทึกคำสั่งซื้อไม่สำเร็จ");
      localStorage.removeItem(CART_KEY);
      renderSuccess(result.order);
      setStep(4);
    } catch (error) {
      button.disabled = false;
      button.textContent = "ยืนยันคำสั่งซื้อ →";
      notice(error.message);
    }
  }

  function renderSuccess(order) {
    $("#checkout-step-4").innerHTML = `<section class="box success-grid">
      <div class="success-card"><div class="success-icon" aria-hidden="true">✓</div><h2>สั่งซื้อสำเร็จ!</h2>
        <p class="status-note">ได้รับคำสั่งซื้อและสลิปแล้ว คุณตรวจสอบสถานะได้ที่ประวัติการสั่งซื้อ</p>
        <div class="order-number"><span>หมายเลขคำสั่งซื้อ</span><strong>#${esc(order.orderNumber)}</strong></div>
        <div class="success-actions"><a class="button primary" href="/account?tab=orders">ดูประวัติคำสั่งซื้อ</a><a class="button" href="/">กลับไปยังร้านค้า</a></div>
      </div><div class="column">${summary()}</div>
    </section>`;
  }

  async function start() {
    try {
      const [sessionResponse, catalogResponse, settingsResponse] = await Promise.all([
        fetch("/api/auth/session", { cache: "no-store", credentials: "same-origin" }),
        fetch("/api/products"),
        fetch("/api/storefront"),
      ]);
      if (!sessionResponse.ok) throw new Error("ตรวจสอบการเข้าสู่ระบบไม่สำเร็จ");
      const sessionData = await sessionResponse.json();
      if (!sessionData.authenticated || !sessionData.user?.sub || sessionData.user.sub === "local-development") {
        window.location.replace("/account?next=/checkout");
        return;
      }
      state.user = sessionData.user;
      if (!catalogResponse.ok || !settingsResponse.ok) throw new Error("โหลดข้อมูลสินค้าไม่สำเร็จ");
      const catalogData = await catalogResponse.json();
      const settingsData = await settingsResponse.json();
      state.products = catalogData.products || [];
      state.sizeSets = catalogData.sizeSets || [];
      state.settings = settingsData.settings || catalogData.storefront || {};
      state.items = cart().filter((item) => state.products.some((product) => product.handle === item.handle));
      for (const product of state.products) catalog.set(product.handle, product);
      if (!state.items.length) {
        $("#checkout-step-1").innerHTML = `<section class="box empty"><h2>ยังไม่มีสินค้าในตะกร้า</h2><p class="status-note">กลับไปเลือกรายการสินค้าก่อนดำเนินการชำระเงิน</p><a class="button primary" href="/">กลับไปยังร้านค้า</a></section>`;
        return;
      }
      if (state.settings.sellingEnabled === false) throw new Error("ร้านปิดรับคำสั่งซื้อชั่วคราว");
      renderPayment();
    } catch (error) {
      $("#checkout-step-1").innerHTML = `<section class="box empty"><h2>ยังไม่สามารถชำระเงินได้</h2><p class="status-note">${esc(error.message)}</p><a class="button primary" href="/">กลับไปยังร้านค้า</a></section>`;
    }
  }

  start();
})();
