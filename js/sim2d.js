/* VectorSpace — mô phỏng vector 2D: kéo thả, tổng vector, biến đổi tuyến tính & diện tích định thức */
(function () {
  const VS = (window.VS = window.VS || {});

  function theme() {
    const css = getComputedStyle(document.body);
    const get = (n, d) => css.getPropertyValue(n).trim() || d;
    return {
      ink: get("--ink", "#0e1726"), muted: get("--muted", "#5b6b80"), line: get("--line", "#e2e8f1"),
      surface: get("--surface", "#fff"), brand: get("--brand", "#0e9f8a"), accent: get("--accent", "#4f46e5"),
      danger: get("--danger", "#d92d20"), warn: get("--warn", "#b45309")
    };
  }
  const fmt = (n) => (Math.round(n * 100) / 100).toString();

  function fitCanvas(canvas, range) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(rect.width, 200), h = Math.max(rect.height, 160);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h, dpr, cx: w / 2, cy: h / 2, scale: Math.min(w, h) / (2 * range) };
  }

  function drawArrow(ctx, x0, y0, x1, y1, color, width = 2.6, dash = []) {
    const ang = Math.atan2(y1 - y0, x1 - x0);
    const size = 10;
    ctx.save();
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width;
    ctx.lineCap = "round"; ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - size * Math.cos(ang - 0.42), y1 - size * Math.sin(ang - 0.42));
    ctx.lineTo(x1 - size * Math.cos(ang + 0.42), y1 - size * Math.sin(ang + 0.42));
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawBase(ctx, g, range) {
    const c = theme();
    const step = 1;
    ctx.save();
    ctx.lineWidth = 1;
    ctx.strokeStyle = c.line;
    for (let t = -range; t <= range; t += step) {
      const x = g.cx + t * g.scale;
      const y = g.cy - t * g.scale;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, g.h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(g.w, y); ctx.stroke();
    }
    drawArrow(ctx, g.cx, g.cy, g.w - 8, g.cy, c.muted, 1.4, []);
    drawArrow(ctx, g.cx, g.cy, g.cx, 8, c.muted, 1.4, []);
    ctx.font = "600 11px Inter, sans-serif";
    ctx.fillStyle = c.muted;
    ctx.fillText("x", g.w - 16, g.cy - 8);
    ctx.fillText("y", g.cx + 8, 16);
    ctx.restore();
  }

  function pos(g, p) { return { x: g.cx + p[0] * g.scale, y: g.cy - p[1] * g.scale }; }

  /* ---------- Bản vẽ tĩnh: span (dùng cho lesson-view) ---------- */
  VS.SIM2 = VS.SIM2 || {};
  VS.SIM2.span = function (canvas, { u = [2, 1], v = [1, 2], a = 1, b = 1, range = 5 } = {}) {
    const g = fitCanvas(canvas, range);
    const c = theme();
    const { ctx } = g;
    drawBase(ctx, g, range);
    const cross = u[0] * v[1] - u[1] * v[0];
    const dependent = Math.abs(cross) < 1e-9;
    if (dependent) {
      const len = Math.hypot(u[0], u[1]) || 1;
      const n = [u[0] / len, u[1] / len];
      const A = pos(g, [-n[0] * range * 1.6, -n[1] * range * 1.6]);
      const B = pos(g, [n[0] * range * 1.6, n[1] * range * 1.6]);
      ctx.save();
      ctx.strokeStyle = c.brand + "66"; ctx.lineWidth = 10; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
      ctx.restore();
    } else {
      const P1 = pos(g, [-range * 2, 0]), P2 = pos(g, [range * 2, 0]), P3 = pos(g, [range * 2, range * 2]), P4 = pos(g, [0, range * 2]);
      ctx.save();
      ctx.fillStyle = c.brand + "0f";
      ctx.beginPath();
      [P1, P2, P3, P4].forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    const O = pos(g, [0, 0]);
    const drawVec = (vv, col, label, dash = []) => {
      const P = pos(g, vv);
      drawArrow(ctx, O.x, O.y, P.x, P.y, col, 2.6, dash);
      ctx.save();
      ctx.font = "700 12.5px Inter, sans-serif";
      ctx.fillStyle = col;
      ctx.fillText(label, P.x + 8, P.y - 8);
      ctx.restore();
    };
    drawVec(u, c.brand, "u");
    drawVec(v, c.accent, "v");
    const w = [a * u[0] + b * v[0], a * u[1] + b * v[1]];
    const W = pos(g, w);
    if (Math.abs(a) + Math.abs(b) > 0.001) {
      ctx.save();
      ctx.strokeStyle = c.muted + "88"; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.2;
      const U = pos(g, [a * u[0], a * u[1]]);
      const V = pos(g, [b * v[0], b * v[1]]);
      ctx.beginPath(); ctx.moveTo(U.x, U.y); ctx.lineTo(W.x, W.y); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(V.x, V.y); ctx.lineTo(W.x, W.y); ctx.stroke();
      ctx.restore();
      drawArrow(ctx, O.x, O.y, W.x, W.y, c.warn, 2.8);
      ctx.save();
      ctx.font = "700 12px Inter, sans-serif";
      ctx.fillStyle = c.warn;
      ctx.fillText("αu + βv", W.x + 8, W.y + 16);
      ctx.restore();
    }
    return { dependent, cross, w };
  };

  /* ---------- Bản vẽ tương tác ---------- */
  VS.SIM2.create = function (canvas, opts = {}) {
    const state = {
      range: opts.range ?? 5,
      vectors: (opts.vectors || []).map((v) => ({ ...v })),
      matrix: opts.matrix || null,
      showSum: !!opts.showSum,
      scaled: opts.scaled || null,
      showArea: !!opts.showArea,
      drag: null,
      g: null
    };
    const view = {};
    const redraw = () => {
      const g = fitCanvas(canvas, state.range);
      state.g = g;
      const c = theme();
      const { ctx } = g;
      drawBase(ctx, g, state.range);
      const O = pos(g, [0, 0]);
      const apply = (p) => state.matrix
        ? [state.matrix.a * p[0] + state.matrix.b * p[1], state.matrix.c * p[0] + state.matrix.d * p[1]]
        : p;

      // diện tích ảnh của hình vuông đơn vị
      if (state.matrix && state.showArea) {
        const pts = [[0, 0], [1, 0], [1, 1], [0, 1]].map(apply).map((p) => pos(g, p));
        ctx.save();
        ctx.beginPath();
        pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        ctx.closePath();
        ctx.fillStyle = c.accent + "1f";
        ctx.strokeStyle = c.accent + "aa";
        ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
        ctx.fill(); ctx.stroke();
        ctx.restore();
        const det = state.matrix.a * state.matrix.d - state.matrix.b * state.matrix.c;
        ctx.save();
        const mid = pos(g, apply([0.5, 0.5]));
        ctx.font = "700 12px Inter, sans-serif";
        ctx.fillStyle = c.accent;
        ctx.fillText(`|det| = ${fmt(Math.abs(det))}`, mid.x + 4, mid.y);
        ctx.restore();
      }

      if (state.showSum && state.vectors.length >= 2) {
        const u = state.vectors[0], v = state.vectors[1];
        const sum = [u.x + v.x, u.y + v.y];
        const S = pos(g, apply(sum));
        const U = pos(g, apply([u.x, u.y]));
        const V = pos(g, apply([v.x, v.y]));
        ctx.save();
        ctx.strokeStyle = c.muted + "77";
        ctx.setLineDash([4, 4]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(U.x, U.y); ctx.lineTo(S.x, S.y); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(V.x, V.y); ctx.lineTo(S.x, S.y); ctx.stroke();
        ctx.restore();
        drawArrow(ctx, O.x, O.y, S.x, S.y, c.warn, 2.4);
        ctx.save();
        ctx.font = "700 12px Inter, sans-serif";
        ctx.fillStyle = c.warn;
        ctx.fillText("u + v", S.x + 8, S.y + 14);
        ctx.restore();
      }

      if (state.scaled) {
        const vec = state.vectors.find((x) => x.id === state.scaled.id);
        if (vec) {
          const P = pos(g, apply([vec.x * state.scaled.k, vec.y * state.scaled.k]));
          drawArrow(ctx, O.x, O.y, P.x, P.y, c.warn, 2.2, [6, 4]);
          ctx.save();
          ctx.font = "700 12px Inter, sans-serif";
          ctx.fillStyle = c.warn;
          ctx.fillText(`${state.scaled.k}·${vec.label}`, P.x + 8, P.y - 8);
          ctx.restore();
        }
      }

      state.vectors.forEach((v) => {
        const P = pos(g, apply([v.x, v.y]));
        if (state.matrix) {
          const P0 = pos(g, [v.x, v.y]);
          drawArrow(ctx, O.x, O.y, P0.x, P0.y, v.color, 1.6, [3, 4]);
        }
        drawArrow(ctx, O.x, O.y, P.x, P.y, v.color, 3);
        ctx.save();
        ctx.font = "700 13px Inter, sans-serif";
        ctx.fillStyle = v.color;
        ctx.fillText(v.label + (state.matrix ? "′" : ""), P.x + 9, P.y - 9);
        ctx.fillStyle = c.muted;
        ctx.font = "11.5px Inter, sans-serif";
        ctx.fillText(`(${fmt(v.x)}, ${fmt(v.y)})`, P.x + 9, P.y + 6);
        ctx.beginPath();
        ctx.fillStyle = v.color;
        ctx.arc(P.x, P.y, 5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = c.surface; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
      });

      if (typeof opts.extraRender === "function") opts.extraRender(ctx, { ...g, pos: (p) => pos(g, p), apply, theme: c });
      if (typeof opts.onChange === "function") opts.onChange(view);
    };

    const toWorld = (e) => {
      const r = canvas.getBoundingClientRect();
      const g = state.g;
      return [(e.clientX - r.left - g.cx) / g.scale, -(e.clientY - r.top - g.cy) / g.scale];
    };
    const snap = (v, shift) => { const s = shift ? 0.25 : 0.5; return Math.round(v / s) * s; };

    canvas.addEventListener("pointerdown", (e) => {
      const r = canvas.getBoundingClientRect();
      const g = state.g;
      let hit = null;
      state.vectors.forEach((v) => {
        const p = state.matrix
          ? [state.matrix.a * v.x + state.matrix.b * v.y, state.matrix.c * v.x + state.matrix.d * v.y]
          : [v.x, v.y];
        const x = g.cx + p[0] * g.scale, y = g.cy - p[1] * g.scale;
        if (Math.hypot(e.clientX - r.left - x, e.clientY - r.top - y) < 16) hit = v;
      });
      if (hit) {
        state.drag = hit;
        canvas.setPointerCapture(e.pointerId);
      }
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!state.drag) return;
      const [x, y] = toWorld(e);
      const lim = state.range - 0.5;
      state.drag.x = Math.max(-lim, Math.min(lim, snap(x, e.shiftKey)));
      state.drag.y = Math.max(-lim, Math.min(lim, snap(y, e.shiftKey)));
      redraw();
    });
    const endDrag = () => (state.drag = null);
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    if (window.ResizeObserver) new ResizeObserver(() => redraw()).observe(canvas.parentElement || canvas);
    else window.addEventListener("resize", redraw);

    view.vectors = state.vectors;
    view.get = (id) => state.vectors.find((v) => v.id === id);
    view.setMatrix = (m) => { state.matrix = m; redraw(); };
    view.setSum = (v) => { state.showSum = v; redraw(); };
    view.setScaled = (s) => { state.scaled = s; redraw(); };
    view.setArea = (v) => { state.showArea = v; redraw(); };
    view.redraw = redraw;
    view.state = state;
    redraw();
    return view;
  };
})();
