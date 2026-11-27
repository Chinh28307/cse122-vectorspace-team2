/* VectorSpace — banner động: cảnh đại số tuyến tính vẽ trên canvas 2D */
(function () {
  const VS = (window.VS = window.VS || {});

  const PALETTE = ["#0e9f8a", "#7c3aed", "#ec4899", "#f59e0b", "#2563eb", "#65a30d"];
  const SYMBOLS = ["λ", "∑", "→", "×", "det", "ℝ²", "A⁻¹", "θ"];

  const reduced = () =>
    document.body.classList.contains("reduce-motion") ||
    (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

  function makeScene(variant) {
    const parts = Array.from({ length: variant === "hero" ? 34 : 18 }, (_, i) => ({
      x: Math.random(), y: Math.random(),
      s: 0.00016 + Math.random() * 0.00035,
      r: 1.4 + Math.random() * 2.6,
      c: PALETTE[i % PALETTE.length],
      sym: i % 4 === 0 ? SYMBOLS[i % SYMBOLS.length] : null,
      ph: Math.random() * Math.PI * 2
    }));

    return function draw(ctx, w, h, t) {
      ctx.clearRect(0, 0, w, h);
      const dark = document.body.classList.contains("dark");
      const ink = dark ? "rgba(232,238,248," : "rgba(14,23,38,";
      const cx = w * 0.5;
      const cy = h * 0.56;
      const s = Math.min(w, h) * (variant === "hero" ? 0.16 : 0.2);

      /* lưới biến đổi theo ma trận A(t) */
      const th = 0.42 * Math.sin(t * 0.45);
      const k = 0.55 * Math.sin(t * 0.7 + 1.2);
      const cos = Math.cos(th), sin = Math.sin(th);
      const A = [[cos, cos * k - sin], [sin, sin * k + cos]];
      const map = (x, y) => [cx + s * (A[0][0] * x + A[0][1] * y), cy - s * (A[1][0] * x + A[1][1] * y)];
      const det = A[0][0] * A[1][1] - A[0][1] * A[1][0];

      if (variant !== "wave") {
        ctx.lineWidth = 1;
        for (let i = -4; i <= 4; i++) {
          ctx.strokeStyle = ink + (i === 0 ? "0.28)" : "0.10)");
          ctx.beginPath();
          for (let j = -4; j <= 4; j++) { const [x, y] = map(i, j); j === -4 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke();
          ctx.beginPath();
          for (let j = -4; j <= 4; j++) { const [x, y] = map(j, i); j === -4 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke();
        }

        /* hình bình hành ảnh của ô vuông đơn vị */
        const P = [map(0, 0), map(1, 0), map(1, 1), map(0, 1)];
        ctx.beginPath();
        P.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.closePath();
        ctx.fillStyle = "rgba(245,158,11,.20)";
        ctx.fill();
        ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 1.6; ctx.stroke();

        /* hai vector cơ sở */
        const arrow = (to, color, label) => {
          const [x, y] = to;
          const ang = Math.atan2(y - cy, x - cx);
          ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 3; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x - 10 * Math.cos(ang - 0.42), y - 10 * Math.sin(ang - 0.42));
          ctx.lineTo(x - 10 * Math.cos(ang + 0.42), y - 10 * Math.sin(ang + 0.42));
          ctx.closePath(); ctx.fill();
          ctx.font = "700 12px 'JetBrains Mono', monospace";
          ctx.fillText(label, x + 8 * Math.cos(ang) - 4, y + 8 * Math.sin(ang) + 4);
        };
        arrow(map(1.35, 0), "#ec4899", "e₁");
        arrow(map(0, 1.35), "#2563eb", "e₂");

        /* nhãn định thức */
        ctx.font = "600 12px 'JetBrains Mono', monospace";
        ctx.fillStyle = ink + "0.75)";
        const dTxt = "det A = " + det.toFixed(2);
        ctx.fillText(dTxt, cx - s * 2.1, Math.min(cy + s * 2.35, h - 8));

        /* ma trận trôi nổi */
        if (variant === "matrix") {
          const mx = w * 0.82, my = h * 0.24 + 4 * Math.sin(t * 0.9);
          ctx.strokeStyle = ink + "0.65)"; ctx.lineWidth = 2; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(mx - 6, my - 4); ctx.lineTo(mx - 12, my - 4); ctx.lineTo(mx - 12, my + 40); ctx.lineTo(mx - 6, my + 40); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(mx + 66, my - 4); ctx.lineTo(mx + 72, my - 4); ctx.lineTo(mx + 72, my + 40); ctx.lineTo(mx + 66, my + 40); ctx.stroke();
          ctx.font = "600 13px 'JetBrains Mono', monospace";
          ctx.fillStyle = ink + "0.8)";
          const vals = [A[0][0], A[0][1], A[1][0], A[1][1]];
          vals.forEach((v, i) => ctx.fillText(v.toFixed(2), mx + (i % 2) * 34, my + 12 + Math.floor(i / 2) * 22));
        }
      }

      if (variant === "coords") {
        /* điểm quay trên đường tròn + hình chiếu */
        const ang = t * 0.8;
        const px = cx + s * 1.7 * Math.cos(ang), py = cy - s * 1.7 * Math.sin(ang);
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = ink + "0.3)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, cy); ctx.moveTo(px, py); ctx.lineTo(cx, py); ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = "#7c3aed"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(cx, cy, s * 1.7, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#7c3aed";
        ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
      }

      if (variant === "vectors" || variant === "hero") {
        /* chùm vector quay quanh gốc */
        for (let i = 0; i < 3; i++) {
          const a = t * 0.5 + (i * Math.PI * 2) / 3;
          const r = s * (1.1 + 0.35 * Math.sin(t * 0.9 + i));
          const x = cx + r * Math.cos(a), y = cy - r * Math.sin(a);
          const color = PALETTE[(i + 2) % PALETTE.length];
          ctx.strokeStyle = color; ctx.globalAlpha = 0.75; ctx.lineWidth = 2.4; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke();
          ctx.fillStyle = color;
          ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      /* sóng sin đáy banner */
      ctx.beginPath();
      for (let x = 0; x <= w; x += 6) {
        const y = h - 14 + 7 * Math.sin(x * 0.02 + t * 1.4) + 3 * Math.sin(x * 0.045 - t);
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      const wg = ctx.createLinearGradient(0, 0, w, 0);
      wg.addColorStop(0, "rgba(14,159,138,.55)");
      wg.addColorStop(0.5, "rgba(124,58,237,.5)");
      wg.addColorStop(1, "rgba(236,72,153,.55)");
      ctx.strokeStyle = wg; ctx.lineWidth = 2; ctx.stroke();

      /* hạt + ký hiệu toán trôi */
      parts.forEach((p) => {
        p.y -= p.s * 16;
        p.x += Math.sin(t * 0.6 + p.ph) * 0.0004;
        if (p.y < -0.06) { p.y = 1.06; p.x = Math.random(); }
        const x = p.x * w, y = p.y * h;
        ctx.globalAlpha = 0.5 + 0.3 * Math.sin(t + p.ph);
        if (p.sym) {
          ctx.font = "600 " + (11 + p.r * 2) + "px 'JetBrains Mono', monospace";
          ctx.fillStyle = p.c;
          ctx.fillText(p.sym, x, y);
        } else {
          ctx.fillStyle = p.c;
          ctx.beginPath(); ctx.arc(x, y, p.r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
      });
    };
  }

  const loops = [];
  function mount(canvas, variant) {
    if (!canvas || canvas.dataset.bannerDone) return;
    canvas.dataset.bannerDone = "1";
    const ctx = canvas.getContext("2d");
    const draw = makeScene(variant);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let w = 0, h = 0, raf = 0, running = false, visible = true, paused = false;
    const t0 = performance.now();

    function resize() {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, r.width); h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!running) draw(ctx, w, h, 1.35);
    }
    function frame(now) {
      raf = 0;
      if (!running) return;
      draw(ctx, w, h, (now - t0) / 1000);
      raf = requestAnimationFrame(frame);
    }
    function start() {
      if (running || paused || !visible || document.hidden || reduced()) return;
      running = true;
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }
    resize();
    if (reduced()) { draw(ctx, w, h, 1.35); }
    else start();

    if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
    else window.addEventListener("resize", resize);
    if (window.IntersectionObserver) {
      new IntersectionObserver((es) => {
        visible = es[0].isIntersecting;
        visible ? start() : stop();
      }, { threshold: 0.05 }).observe(canvas);
    }
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    loops.push({ start, stop, setPaused(v) { paused = v; v ? stop() : start(); }, isPaused: () => paused });
    return loops[loops.length - 1];
  }

  VS.banner = { mount };

  /* ---------- Banner tự động cho các trang ---------- */
  const PAGE_BANNERS = {
    "courses.html":            { v: "matrix",  m: "shin",   tag: "Học liệu",        text: "Mỗi bài giảng là một thí nghiệm nhỏ — bấm, kéo và nhìn thấy toán học." },
    "vector-visual.html":      { v: "coords",  m: "kazama", tag: "Phòng lab 3D",    text: "Kéo để xoay không gian — mọi phép biến đổi đều là một ma trận." },
    "lesson-view.html":        { v: "vectors", m: "nene", tag: "Bài giảng",       text: "Đọc xong nhớ mở mô phỏng — kiến thức ở lại lâu hơn khi được nhìn thấy." },
    "matrix-practice.html":    { v: "matrix",  m: "bo",   tag: "Máy tính ma trận", text: "Khử Gauss từng bước, tua tiến lùi như xem một video." },
    "essay-practice.html":     { v: "det",     m: "pencil",    tag: "Tự luận",         text: "Câu khó không đáng sợ — viết từng bước, có đáp án mẫu đối chiếu." },
    "exam-taking.html":        { v: "wave",    m: "shin",    tag: "Phòng thi",       text: "Bình tĩnh, đọc kỹ, làm chắc — đồng hồ chỉ chạy khi cậu sẵn sàng." },
    "flashcards.html":         { v: "wave",    m: "nene",   tag: "Flashcards",      text: "Lật thẻ mỗi ngày một chút, khái niệm sẽ ở lại rất lâu." },
    "qa.html":                 { v: "wave",    m: "kazama", tag: "Cộng đồng",       text: "Không có câu hỏi ngây ngô — chỉ có câu hỏi chưa được hỏi." },
    "my-progress.html":        { v: "det",     m: "bo",    tag: "Tiến độ",         text: "Mỗi bài nộp là một bước tiến — xem cậu đã đi được bao xa." },
    "lesson-editor.html":      { v: "matrix",  m: "pencil",   tag: "Giảng viên",      text: "Soạn bài như dựng thí nghiệm: chữ nghĩa đi kèm hình ảnh động." },
    "assignment-manager.html": { v: "matrix",  m: "shin",   tag: "Bài tập & đề",    text: "Ra đề rõ ràng, chấm công bằng — trò chơi học tập công bằng cho mọi sinh viên." },
    "grading.html":            { v: "det",     m: "kazama",    tag: "Chấm bài",        text: "Chấm bài là trao phản hồi, không chỉ là trao một con điểm." },
    "class-stats.html":        { v: "wave",    m: "nene",   tag: "Thống kê",        text: "Nhìn lớp học bằng dữ liệu — biết chỗ nào cần giảng lại." },
    "admin-users.html":        { v: "coords",  m: "kazama", tag: "Quản trị",        text: "Mỗi tài khoản là một toạ độ trong không gian VectorSpace." },
    "admin-courses.html":      { v: "matrix",  m: "pencil",   tag: "Quản trị",        text: "Sắp xếp chương như sắp xếp các cột của một ma trận đẹp." },
    "admin-dashboard.html":    { v: "coords",  m: "bo",    tag: "Quản trị",        text: "Toàn cảnh hệ thống trong một cái nhìn — như det của cả không gian." },
    "profile.html":            { v: "wave",    m: "kazama", tag: "Hồ sơ",           text: "Góc nhỏ của cậu trong không gian VectorSpace." },
    "settings.html":           { v: "wave",    m: "nene",   tag: "Cài đặt",         text: "Chỉnh giao diện vừa mắt — sáng, tối hay giảm chuyển động đều được." },
    "notifications.html":      { v: "wave",    m: "bo",    tag: "Thông báo",       text: "Điểm mới, câu trả lời mới — những tín hiệu nhỏ từ lớp học." }
  };

  function autoBanner() {
    const page = VS.page();
    const cfg = PAGE_BANNERS[page];
    const main = document.getElementById("main");
    if (!cfg || !main || main.querySelector(".page-banner")) return;
    const wrap = document.createElement("div");
    wrap.className = "container pb-wrap";
    wrap.innerHTML = `
      <div class="page-banner pb-${cfg.v}">
        <canvas aria-hidden="true"></canvas>
        <div class="pb-copy">
          <span class="pb-tag">${cfg.tag}</span>
          <span class="pb-text">${cfg.text}</span>
        </div>
        <div class="pb-mascot" data-mascot="${cfg.m}" data-size="92"></div>
        <button class="pb-pause" type="button" aria-label="Tạm dừng hình động" aria-pressed="false">${VS.icon("pause", 14)}</button>
      </div>`;
    main.prepend(wrap);
    if (VS.mascot) VS.mascot.mountSlots(wrap);
    const cv = wrap.querySelector("canvas");
    const ctl = mount(cv, cfg.v);
    const btn = wrap.querySelector(".pb-pause");
    if (reduced()) { btn.hidden = true; return; }
    btn.addEventListener("click", () => {
      const p = !ctl.isPaused();
      ctl.setPaused(p);
      btn.setAttribute("aria-pressed", String(p));
      btn.setAttribute("aria-label", p ? "Tiếp tục hình động" : "Tạm dừng hình động");
      btn.innerHTML = VS.icon(p ? "play" : "pause", 14);
      wrap.querySelector(".page-banner").classList.toggle("pb-still", p);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", autoBanner);
  else autoBanner();
})();
