(() => {
  const content = document.getElementById("account-content");
  const esc = (value) => String(value || "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  const icons = {
    home: '<svg class="action-icon" aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="square" stroke-linejoin="miter"><path d="m5 22 19-16 19 16M10 19v23h28V19M19 42V28h10v14"/></svg>',
    cart: '<svg class="action-icon" aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="square" stroke-linejoin="miter"><path d="M5 8h6l5 24h22l5-17H13"/><path d="M17 25h23M20 38a2 2 0 1 0 0 .1M36 38a2 2 0 1 0 0 .1"/></svg>',
    orders: '<i class="action-icon" data-lucide="receipt-text" aria-hidden="true"></i>',
    code: '<svg class="action-icon" aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="square"><path d="m17 13-11 11 11 11M31 13l11 11-11 11M27 8l-6 32"/></svg>',
    logout: '<svg class="action-icon" aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="square" stroke-linejoin="miter"><path d="M27 8H9v32h18M22 24h21M34 15l9 9-9 9"/></svg>',
    arrow: '<svg class="action-arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m8 4 8 8-8 8"/></svg>',
    crown: '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m2 7 5 4 5-7 5 7 5-4-2 13H4L2 7Z"/><path d="M5 17h14"/></svg>',
  };

  const card = (href, icon, title, meta = "") => `<a class="action-card" href="${href}">${icons[icon]}<span class="action-divider" aria-hidden="true"></span><span class="action-label">${title}${meta ? `<small class="action-meta">${meta}</small>` : ""}</span>${icons.arrow}</a>`;
  const homeButton = `<a class="button button-secondary" href="/"><i data-lucide="house" aria-hidden="true"></i>กลับหน้าหลัก</a>`;
  const renderIcons = () => window.lucide?.createIcons({ root: content, attrs: { "stroke-width": 2.2 } });

  function sanitizeNextPath(value, fallback = "") {
    const raw = String(value || "").trim();
    if (!raw || !raw.startsWith("/") || raw.startsWith("//") || /[\x00-\x1f\x7f\\]/.test(raw)) return fallback;
    try {
      const parsed = new URL(raw, window.location.origin);
      if (parsed.origin !== window.location.origin || !parsed.pathname.startsWith("/") || parsed.pathname.startsWith("//")) return fallback;
      const decodedPathname = decodeURIComponent(parsed.pathname);
      if (!decodedPathname.startsWith("/") || decodedPathname.startsWith("//") || decodedPathname.includes("\\")) return fallback;
      if (parsed.pathname === "/auth/google" || parsed.pathname === "/auth/callback" || parsed.pathname.startsWith("/api/")) return fallback;
      return `${parsed.pathname}${parsed.search}${parsed.hash}`;
    } catch {
      return fallback;
    }
  }

  const nextPath = sanitizeNextPath(new URLSearchParams(window.location.search).get("next"), "");
  const googleAuthHref = nextPath
    ? (nextPath === "/checkout" ? "/auth/google?next=/checkout" : `/auth/google?next=${encodeURIComponent(nextPath)}`)
    : "/auth/google";

  async function load() {
    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 8000);
      let response;
      try {
        response = await fetch("/api/auth/session", { cache: "no-store", credentials: "same-origin", signal: controller.signal });
      } finally {
        window.clearTimeout(timeout);
      }
      if (!response.ok) throw new Error("เซิร์ฟเวอร์ตรวจสอบบัญชีไม่สำเร็จ");
      const result = await response.json();
      const isGoogleUser = Boolean(result.authenticated && result.user?.sub && result.user.sub !== "local-development");
      if (!result.authenticated || (nextPath && !isGoogleUser)) {
        const loginCopy = nextPath.startsWith("/checkout")
          ? "กรุณาเข้าสู่ระบบด้วย Google ก่อนดำเนินการชำระเงิน"
          : "เข้าสู่ระบบด้วย Google เพื่อดูบัญชีของคุณ";
        const loginAction = result.authConfigured
          ? `<a class="button" href="${esc(googleAuthHref)}"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 48 48"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.9 6.1-15Z"/><path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8V33A20 20 0 0 0 24 44Z"/><path fill="#FBBC05" d="M12.6 27.7a12 12 0 0 1 0-7.4v-5.3H5.8a20 20 0 0 0 0 18Z"/><path fill="#EA4335" d="M24 12c3 0 5.6 1 7.7 3.1l5.8-5.8C34 6 29.5 4 24 4A20 20 0 0 0 5.8 15l6.8 5.3C14.2 15.6 18.7 12 24 12Z"/></svg>เข้าสู่ระบบด้วย Google</a>`
          : `<button class="button" type="button" disabled>เข้าสู่ระบบด้วย Google</button>`;
        content.innerHTML = `<section class="login-card"><h2>บัญชีผู้ใช้</h2><p>${loginCopy}</p>${loginAction}${homeButton}${result.authConfigured ? "" : `<div class="notice">ตั้งค่า Supabase URL, publishable key, secret key และเปิด Google provider ใน Supabase ก่อนล็อกอิน</div>`}<p class="status-center" id="account-status" role="status"></p></section>`;
        renderIcons();
        return;
      }

      if (nextPath && nextPath !== "/account") {
        window.location.replace(nextPath);
        return;
      }

      const user = result.user;
      const initials = (String(user.name || user.email || "C").trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("") || "C").toUpperCase();
      const profileImage = user.picture
        ? `<span class="profile-brand"><img src="${esc(user.picture)}" alt="รูปโปรไฟล์ของ ${esc(user.name || "ผู้ใช้")}" referrerpolicy="no-referrer"></span>`
        : `<span class="profile-brand profile-initial" aria-hidden="true">${esc(initials)}</span>`;
      const isAdmin = user.role === "admin";
      const role = isAdmin ? "แอดมิน" : "ผู้ใช้ทั่วไป";
      const devNotice = user.sub === "local-development" ? `<p class="dev-notice">โหมดพัฒนาในเครื่อง · สิทธิ์แอดมินในเครื่องนี้ไม่ใช่บัญชี Google</p>` : "";
      const adminCard = isAdmin ? card("/admin/products", "code", `เมนูแอดมิน ${icons.crown}`, "ADMIN DASHBOARD").replace('class="action-card"', 'class="action-card admin-card"') : "";
      content.innerHTML = `<section class="profile-card">${profileImage}<div class="profile-details"><h2 class="section-tag">ข้อมูลบัญชี</h2><p class="profile-line"><strong>ชื่อผู้ใช้:</strong><span>${esc(user.name) || "สมาชิก C4C"}</span></p><p class="profile-line"><strong>อีเมล:</strong><span>${esc(user.email) || "ไม่พบอีเมล"}</span></p><span class="role ${isAdmin ? "admin" : ""}">${role}</span>${devNotice}</div></section><div class="actions">${card("/account/orders", "orders", "ประวัติการสั่งซื้อ")}${adminCard}${card("/", "home", "กลับหน้าร้าน")}<button id="logout" class="action-card logout-card" type="button">${icons.logout}<span class="action-divider" aria-hidden="true"></span><span class="action-label">ออกจากระบบ</span>${icons.arrow}</button><p class="status" id="account-status" role="status"></p></div>`;
      window.lucide?.createIcons({ root: content, attrs: { "stroke-width": 2.2 } });
      document.getElementById("logout").addEventListener("click", () => {
        const dialog = document.createElement("dialog");
        dialog.className = "logout-confirm";
        dialog.setAttribute("aria-labelledby", "logout-confirm-title");
        dialog.innerHTML = `<div class="confirm-inner"><p class="confirm-tag">C4C STORE / ACCOUNT</p><h2 id="logout-confirm-title">ยืนยันออกจากระบบ</h2><p>คุณต้องการออกจากบัญชี C4C Store ใช่ไหม?</p><div class="confirm-actions"><button class="confirm-cancel" type="button">ยกเลิก</button><button class="confirm-logout" type="button">ออกจากระบบ</button></div><p class="confirm-status" role="status" aria-live="polite"></p></div>`;
        document.body.append(dialog);
        const removeDialog = () => { dialog.close(); dialog.remove(); };
        dialog.querySelector(".confirm-cancel").addEventListener("click", removeDialog);
        dialog.addEventListener("click", (event) => { if (event.target === dialog) removeDialog(); });
        dialog.addEventListener("close", () => dialog.remove(), { once: true });
        dialog.querySelector(".confirm-logout").addEventListener("click", async (event) => {
          const button = event.currentTarget;
          const status = dialog.querySelector(".confirm-status");
          button.disabled = true;
          button.textContent = "กำลังออกจากระบบ…";
          try {
            const logoutResponse = await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
            if (!logoutResponse.ok) throw new Error("ออกจากระบบไม่สำเร็จ กรุณาลองอีกครั้ง");
            window.location.reload();
          } catch (error) {
            status.textContent = error.message;
            button.disabled = false;
            button.textContent = "ออกจากระบบ";
          }
        });
        dialog.showModal();
        dialog.querySelector(".confirm-cancel").focus();
      });
    } catch (error) {
      const message = error?.name === "AbortError"
        ? "การเชื่อมต่อใช้เวลานานกว่าปกติ ลองตรวจสอบเซิร์ฟเวอร์แล้วลองอีกครั้ง"
        : "โหลดข้อมูลบัญชีไม่สำเร็จ ลองอีกครั้งได้เลย";
      content.innerHTML = `<section class="login-card"><h2>บัญชีผู้ใช้</h2><p role="alert">${message}</p><button id="retry-account" class="button" type="button">ลองอีกครั้ง</button>${homeButton}</section>`;
      renderIcons();
      document.getElementById("retry-account").addEventListener("click", load, { once: true });
    }
  }

  renderIcons();
  load();
})();
