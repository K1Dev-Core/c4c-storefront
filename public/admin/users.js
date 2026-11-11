(() => {
  const table = document.getElementById("users");
  const status = document.getElementById("status");
  const esc = (value) => String(value || "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);

  async function load() {
    try {
      const response = await fetch("/api/admin/users", { cache: "no-store", credentials: "same-origin" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "โหลดรายชื่อไม่สำเร็จ");
      if (!data.users.length) { table.innerHTML = `<tr><td colspan="5" class="empty">ยังไม่มีผู้ใช้ล็อกอินด้วย Google</td></tr>`; return; }
      table.innerHTML = data.users.map((user) => `<tr data-sub="${esc(user.sub)}"><td><div class="email">${esc(user.name)}</div><div class="subline">${esc(user.sub)}</div></td><td>${esc(user.email)}</td><td>${user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString("th-TH") : "—"}</td><td><select aria-label="สิทธิ์ ${esc(user.email)}"><option value="user" ${user.role === "user" ? "selected" : ""}>ผู้ใช้ทั่วไป</option><option value="admin" ${user.role === "admin" ? "selected" : ""}>แอดมิน</option></select></td><td><button type="button">บันทึก</button></td></tr>`).join("");
      table.querySelectorAll("tr[data-sub]").forEach((row) => row.querySelector("button").addEventListener("click", async () => {
        const role = row.querySelector("select").value;
        status.classList.remove("error"); status.textContent = "กำลังบันทึก...";
        try {
          const update = await fetch("/api/admin/users", { method: "PUT", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify({ sub: row.dataset.sub, role }) });
          const result = await update.json();
          if (!update.ok) throw new Error(result.error || "บันทึกสิทธิ์ไม่สำเร็จ");
          status.textContent = `บันทึกสิทธิ์ ${result.user.email} แล้ว`;
        } catch (error) { status.classList.add("error"); status.textContent = error.message; }
      }));
    } catch (error) {
      table.innerHTML = `<tr><td colspan="5" class="empty">${esc(error.message)}</td></tr>`;
    }
  }
  load();
})();
