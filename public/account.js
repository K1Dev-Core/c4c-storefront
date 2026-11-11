(() => {
  const content = document.getElementById("account-content");
  const esc = (value) => String(value || "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);

  async function load() {
    try {
      const response = await fetch("/api/auth/session", { cache: "no-store", credentials: "same-origin" });
      const result = await response.json();
      if (!result.authenticated) {
        const loginAction = result.authConfigured ? `<a class="button" href="/auth/google"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 48 48"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.9 6.1-15Z"/><path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8V33A20 20 0 0 0 24 44Z"/><path fill="#FBBC05" d="M12.6 27.7a12 12 0 0 1 0-7.4v-5.3H5.8a20 20 0 0 0 0 18Z"/><path fill="#EA4335" d="M24 12c3 0 5.6 1 7.7 3.1l5.8-5.8C34 6 29.5 4 24 4A20 20 0 0 0 5.8 15l6.8 5.3C14.2 15.6 18.7 12 24 12Z"/></svg>เข้าสู่ระบบด้วย Google</a>` : `<button class="button" type="button" disabled>เข้าสู่ระบบด้วย Google</button>`;
        content.innerHTML = `<p>เข้าสู่ระบบด้วย Google เพื่อดูบัญชีของคุณ</p>${loginAction}${result.authConfigured ? "" : `<div class="notice">ตั้งค่า Supabase URL, publishable/anon key, service role key และเปิด Google provider ใน Supabase ก่อนล็อกอิน</div>`}`;
        return;
      }
      const user = result.user;
      const role = user.role === "admin" ? "แอดมิน" : "ผู้ใช้ทั่วไป";
      const adminLinks = user.role === "admin" ? `<div class="actions"><a class="button" href="/admin/products">จัดการสินค้า</a>${user.sub === "local-development" ? "" : `<a class="button secondary" href="/admin/users">จัดการสิทธิ์ผู้ใช้</a>`}</div>` : "";
      const devNotice = user.sub === "local-development" ? `<div class="notice">โหมดพัฒนาในเครื่อง · สิทธิ์แอดมินในเครื่องนี้ไม่ใช่บัญชี Google</div>` : "";
      content.innerHTML = `<div class="user">${user.picture ? `<img src="${esc(user.picture)}" alt="">` : ""}<h2>${esc(user.name)}</h2><p>${esc(user.email)}</p><span class="role ${user.role === "admin" ? "admin" : ""}">${role}</span></div>${devNotice}${adminLinks}<div class="actions"><button id="logout" class="button secondary" type="button">ออกจากระบบ</button></div><p class="status" id="account-status" role="status"></p>`;
      document.getElementById("logout").addEventListener("click", async () => {
        const status = document.getElementById("account-status");
        try {
          const logoutResponse = await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
          if (!logoutResponse.ok) throw new Error("ออกจากระบบไม่สำเร็จ");
          window.location.reload();
        } catch (error) { status.textContent = error.message; }
      });
    } catch {
      content.innerHTML = `<p role="alert">โหลดข้อมูลบัญชีไม่สำเร็จ กรุณารีเฟรชหน้า</p>`;
    }
  }

  load();
})();
