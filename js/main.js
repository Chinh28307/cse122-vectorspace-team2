/* VectorSpace — thành phần dùng chung: header/footer theo vai trò, theme, toast, guard, biểu đồ */
window.addEventListener("error", function (e) {
  document.documentElement.setAttribute("data-js-error", (e.message || "unknown").slice(0, 160));
});

(function () {
  const VS = (window.VS = window.VS || {});
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  VS.$ = $; VS.$$ = $$;
  VS.param = (n) => new URLSearchParams(location.search).get(n);
  VS.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  VS.initials = (name) => String(name || "?").trim().split(/\s+/).slice(-2).map((w) => w[0]).join("").toUpperCase();
  VS.fmtDate = (iso) => {
    if (!iso) return "—";
    const d = new Date(String(iso).replace(" ", "T"));
    if (isNaN(d)) return iso;
    return d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
  };
  VS.page = () => (location.pathname.split("/").pop() || "index.html");

  /* ---------- Icon ---------- */
  const ICONS = {
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    edit: '<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
    trash: '<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    arrowr: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    play: '<path d="M6 4l14 8-14 8z"/>',
    pause: '<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>',
    rotate: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    zoomin: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6M11 8v6"/>',
    zoomout: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>',
    send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
    thumb: '<path d="M7 10v12M15 5.9 14 10h6.3a2 2 0 0 1 2 2.3l-1.4 7.6a2 2 0 0 1-2 1.7H7V10l4.5-8A2.2 2.2 0 0 1 15 5.9z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    calc: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15v3M8 19h4"/>',
    cards: '<rect x="2" y="5" width="14" height="18" rx="2"/><path d="M6 5V3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-2"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-3.9 3.1-6 7-6s7 2.1 7 6"/><path d="M16 4.2a4 4 0 0 1 0 7.6M22 21c0-3.2-1.9-5.2-4.5-5.8"/>',
    cube: '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 12l9-5M12 12L3 7M12 12v10"/>',
    layers: '<path d="M12 2L2 7l10 5 10-5z"/><path d="M2 12l10 5 10-5M2 17l10 5 10-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    flag: '<path d="M4 22V3h13l-2 4.5 2 4.5H4"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    star: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8l-6.2 3.2L7 14.2 2 9.3l6.9-1z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-5M12 8h.01"/>',
    alert: '<path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18h.01"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 21h16"/>',
    upload: '<path d="M12 16V4m-5 5 5-5 5 5"/><path d="M4 21h16"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    spark: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1.1 1.3 1.1 2.2h5c0-.9.5-1.7 1.1-2.2A6 6 0 0 0 12 3z"/>'
  };
  VS.icon = (name, size = 18) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.info}</svg>`;

  const BRAND_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 12l9-5M12 12L3 7M12 12v10"/></svg>';

  /* ---------- Toast ---------- */
  VS.toast = (msg, type = "ok") => {
    let wrap = $(".toast-wrap");
    if (!wrap) { wrap = document.createElement("div"); wrap.className = "toast-wrap"; document.body.appendChild(wrap); }
    const t = document.createElement("div");
    t.className = "toast " + type;
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(() => { t.style.opacity = "0"; t.style.transition = "opacity .3s"; }, 2800);
    setTimeout(() => t.remove(), 3200);
  };

  /* ---------- Theme ---------- */
  VS.ui = VS.ui || {};
  VS.ui.initTheme = () => {
    const saved = localStorage.getItem("vs_theme");
    if (saved === "dark") document.body.classList.add("dark");
    if (localStorage.getItem("vs_reduce_motion") === "1") document.body.classList.add("reduce-motion");
  };
  VS.ui.toggleTheme = () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("vs_theme", document.body.classList.contains("dark") ? "dark" : "light");
    const b = $("#themeBtn");
    if (b) b.innerHTML = VS.icon(document.body.classList.contains("dark") ? "sun" : "moon", 18);
  };

  /* ---------- Header / Footer ---------- */
  const buildNav = (u) => {
    const cur = VS.page();
    const item = (href, label) => `<a href="${href}" class="${cur === href ? "active" : ""}">${label}</a>`;
    const trainChildren = [
      ["matrix-practice.html", "Máy tính ma trận"],
      ["puzzle-tower.html", "Tháp giải đố"],
      ["essay-practice.html", "Bài tập tự luận"],
      ["exam-taking.html", "Đề kiểm tra"]
    ];
    const trainOpen = trainChildren.some(([h]) => h === cur);
    const train = `<div class="menu ${trainOpen ? "active" : ""}"><button type="button">Luyện tập ${VS.icon("chev", 14)}</button><div class="menu-panel">
      <a href="matrix-practice.html">${VS.icon("calc", 15)} Máy tính ma trận từng bước</a>
      <a href="puzzle-tower.html">${VS.icon("layers", 15)} Tháp giải đố — leo tầng học toán</a>
      <a href="essay-practice.html">${VS.icon("edit", 15)} Bài tập tự luận (có câu khó)</a>
      <a href="exam-taking.html">${VS.icon("clock", 15)} Đề kiểm tra tính giờ</a>
    </div></div>`;
    let html = item("index.html", "Trang chủ") + (u && u.role === "admin" ? "" : item("courses.html", "Khóa học")) + item("vector-visual.html", "Lab 3D") + train + item("flashcards.html", "Flashcards") + item("qa.html", "Hỏi đáp");
    if (u && u.role === "student") html += item("my-progress.html", "Tiến độ");
    if (u && u.role === "teacher") {
      html += item("lesson-editor.html", "Bài giảng") + item("assignment-manager.html", "Bài tập") + item("grading.html", "Chấm bài") + item("class-stats.html", "Thống kê");
    }
    if (u && u.role === "admin") {
      html += item("admin-users.html", "Người dùng") + item("admin-courses.html", "Quản lý khóa") + item("admin-dashboard.html", "Dashboard");
    }
    return html;
  };

  const headerHTML = () => {
    const u = VS.session.get();
    const db = VS.db();
    const unread = (db.notifications || []).filter((n) => !n.read).length;
    const userBlock = u
      ? `<div class="menu user-menu">
          <button class="user-chip" type="button" aria-haspopup="true">
            <span class="avatar">${VS.initials(u.name)}</span>
            <span class="user-meta"><b>${VS.esc(u.name)}</b><span>${VS.ROLE[u.role] || u.role}</span></span>
            ${VS.icon("chev", 14)}
          </button>
          <div class="menu-panel">
            <div class="muted xs" style="padding:8px 12px;border-bottom:1px solid var(--line);margin-bottom:6px">${VS.esc(u.email)}</div>
            <a href="profile.html">${VS.icon("user", 15)} Hồ sơ cá nhân</a>
            ${u.role === "student" ? `<a href="my-progress.html">${VS.icon("chart", 15)} Bảng điểm của tôi</a>` : ""}
            <a href="settings.html">${VS.icon("settings", 15)} Cài đặt</a>
            <button type="button" data-action="logout">${VS.icon("logout", 15)} Đăng xuất</button>
          </div>
        </div>`
      : `<a class="btn btn-ghost btn-sm" href="login.html">Đăng nhập</a><a class="btn btn-primary btn-sm" href="register.html">Đăng ký</a>`;
    return `<header class="site-header"><div class="container header-in">
      <a class="brand" href="index.html"><span class="brand-mark">${BRAND_SVG}</span><span>VectorSpace<small>Đại số tuyến tính</small></span></a>
      <nav class="nav" id="nav" aria-label="Điều hướng chính">${buildNav(u)}</nav>
      <div class="header-right">
        <button class="icon-btn nav-toggle" id="navToggle" aria-label="Mở menu" aria-expanded="false">${VS.icon("menu")}</button>
        <button class="icon-btn" id="themeBtn" aria-label="Đổi giao diện sáng/tối">${VS.icon(document.body.classList.contains("dark") ? "sun" : "moon")}</button>
        <a class="icon-btn" href="notifications.html" aria-label="Thông báo">${VS.icon("bell")}${unread ? '<span class="bell-dot"></span>' : ""}</a>
        ${userBlock}
      </div>
    </div></header>`;
  };

  const footerHTML = () => `<footer class="site-footer"><div class="container">
    <div class="footer-in">
      <div>
        <a class="brand" href="index.html"><span class="brand-mark">${BRAND_SVG}</span><span>VectorSpace</span></a>
        <p class="muted small" style="margin-top:12px;max-width:280px">Hệ thống hỗ trợ dạy và học Đại số tuyến tính bằng trực quan 2D/3D, máy tính ma trận từng bước và ngân hàng câu hỏi.</p>
        <p class="xs muted" style="margin-top:10px">Đồ án CSE122 · Nhóm 3 sinh viên · Dữ liệu mock localStorage</p>
        <div class="footer-buddies" aria-hidden="true">
          <span data-mascot="shin" data-size="44"></span>
          <span data-mascot="kazama" data-size="44"></span>
          <span data-mascot="nene" data-size="44"></span>
          <span data-mascot="bo" data-size="44"></span>
          <span data-mascot="pencil" data-size="44"></span>
        </div>
      </div>
      <div><h4>Học tập</h4><a href="courses.html">Khóa học</a><a href="lesson-view.html?id=1">Bài giảng</a><a href="exam-taking.html">Đề kiểm tra</a><a href="flashcards.html">Flashcards</a></div>
      <div><h4>Công cụ</h4><a href="vector-visual.html">Phòng lab 3D</a><a href="matrix-practice.html">Máy tính ma trận</a><a href="puzzle-tower.html">Tháp giải đố</a><a href="essay-practice.html">Luyện tự luận</a><a href="qa.html">Hỏi đáp</a></div>
      <div><h4>Tài khoản</h4><a href="login.html">Đăng nhập</a><a href="register.html">Đăng ký</a><a href="profile.html">Hồ sơ</a><a href="settings.html">Cài đặt</a></div>
    </div>
    <div class="footer-bottom"><span>© 2026 VectorSpace — CSE122 · Phát triển ứng dụng web cơ bản</span><span>Nguyên mẫu frontend · Mock API · Responsive</span></div>
  </div></footer>`;

  VS.ui.renderChrome = () => {
    const h = $("#header-root"), f = $("#footer-root");
    if (h) h.innerHTML = headerHTML();
    if (f) f.innerHTML = footerHTML();
    const nav = $("#nav"), toggle = $("#navToggle");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", nav.classList.contains("open") ? "true" : "false");
      });
    }
    $$(".menu > button, .user-chip").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const m = btn.closest(".menu");
        m.classList.toggle("open");
      });
    });
    document.addEventListener("click", () => $$(".menu.open").forEach((m) => m.classList.remove("open")));
    const themeBtn = $("#themeBtn");
    if (themeBtn) themeBtn.addEventListener("click", VS.ui.toggleTheme);
    $$("[data-action='logout']").forEach((b) => b.addEventListener("click", () => {
      VS.session.clear();
      VS.toast("Đã đăng xuất khỏi VectorSpace.");
      setTimeout(() => (location.href = "index.html"), 500);
    }));
  };

  /* ---------- Guard ---------- */
  VS.guard = () => {
    const need = (document.body.getAttribute("data-auth") || "").split(",").map((s) => s.trim()).filter(Boolean);
    const s = VS.session.get();
    if (!need.length) return s;
    if (!s) {
      location.replace("login.html?next=" + encodeURIComponent(VS.page()));
      return null;
    }
    if (!need.includes(s.role)) {
      location.replace("403.html?need=" + encodeURIComponent(need.join(",")));
      return null;
    }
    return s;
  };
  VS.requireRole = (roles) => {
    const s = VS.session.get();
    if (!s) { location.replace("login.html?next=" + encodeURIComponent(location.pathname.split("/").pop() + location.search)); return false; }
    if (roles && !roles.includes(s.role)) { VS.toast("Bạn không có quyền thực hiện thao tác này.", "err"); return false; }
    return true;
  };

  /* ---------- Biểu đồ cột (Canvas) ---------- */
  VS.chart = {
    bar(canvas, data, opts = {}) {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(rect.width, 200), h = Math.max(rect.height, 140);
      canvas.width = w * dpr; canvas.height = h * dpr;
      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
      const pad = { l: 34, r: 10, t: 16, b: 30 };
      const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
      const max = opts.max ?? Math.max(...data.map((d) => d.value), 1);
      const steps = 4;
      const css = getComputedStyle(document.body);
      const line = css.getPropertyValue("--line").trim() || "#e2e8f1";
      const muted = css.getPropertyValue("--muted").trim() || "#5b6b80";
      const brand = css.getPropertyValue("--brand").trim() || "#0e9f8a";
      const accent = css.getPropertyValue("--accent").trim() || "#4f46e5";
      ctx.clearRect(0, 0, w, h);
      ctx.font = "11px Inter, sans-serif";
      for (let i = 0; i <= steps; i++) {
        const y = pad.t + (ih * i) / steps;
        ctx.strokeStyle = line; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
        ctx.fillStyle = muted;
        ctx.textAlign = "right";
        ctx.fillText(String(Math.round(max - (max * i) / steps)), pad.l - 6, y + 4);
      }
      const n = data.length || 1;
      const slot = iw / n;
      const bw = Math.min(46, slot * 0.55);
      data.forEach((d, i) => {
        const x = pad.l + slot * i + (slot - bw) / 2;
        const bh = Math.max(2, (Math.min(d.value, max) / max) * ih);
        const g = ctx.createLinearGradient(0, pad.t + ih - bh, 0, pad.t + ih);
        g.addColorStop(0, d.color || brand); g.addColorStop(1, d.color || accent);
        ctx.fillStyle = g;
        const y = pad.t + ih - bh;
        const r = Math.min(6, bw / 2);
        ctx.beginPath();
        ctx.moveTo(x, y + bh); ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.lineTo(x + bw - r, y); ctx.quadraticCurveTo(x + bw, y, x + bw, y + r);
        ctx.lineTo(x + bw, y + bh); ctx.closePath(); ctx.fill();
        ctx.fillStyle = muted; ctx.textAlign = "center";
        ctx.fillText(d.label, x + bw / 2, h - 10);
        if (opts.values !== false) {
          ctx.fillStyle = css.getPropertyValue("--ink").trim() || "#0e1726";
          ctx.font = "600 11px Inter, sans-serif";
          ctx.fillText(d.display ?? String(d.value), x + bw / 2, y - 6);
          ctx.font = "11px Inter, sans-serif";
        }
      });
    }
  };

  /* ---------- Mount ---------- */
  VS.mount = () => {
    VS.ui.initTheme();
    VS.ui.renderChrome();
    VS.guard();
  };
  document.addEventListener("DOMContentLoaded", () => {
    VS.ui.initTheme();
    VS.ui.renderChrome();
    VS.guard();
  });
})();
