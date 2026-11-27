/* VectorSpace — engine 3D mini trên Canvas 2D: tự chiếu phối cảnh bằng ma trận, orbit + zoom */
(function () {
  const VS = (window.VS = window.VS || {});
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  VS.GL3D = {
    create(canvas, opts = {}) {
      const state = {
        yaw: opts.yaw ?? 0.62,
        pitch: opts.pitch ?? 0.38,
        dist: opts.dist ?? 7.4,
        auto: false,
        w: 300, h: 300, dpr: 1, cx: 150, cy: 150, focal: 300,
        dirty: true
      };
      const ctx = canvas.getContext("2d");
      const view = {
        range: opts.range ?? 2.6,
        scene: null,
        colors: () => {
          const css = getComputedStyle(document.body);
          const get = (n, d) => css.getPropertyValue(n).trim() || d;
          return { ink: get("--ink", "#0e1726"), muted: get("--muted", "#5b6b80"), line: get("--line", "#e2e8f1"), surface: get("--surface", "#fff"), brand: get("--brand", "#0e9f8a"), accent: get("--accent", "#4f46e5"), danger: get("--danger", "#d92d20") };
        }
      };

      function project(p) {
        const cY = Math.cos(state.yaw), sY = Math.sin(state.yaw);
        const cP = Math.cos(state.pitch), sP = Math.sin(state.pitch);
        const x1 = p[0] * cY + p[2] * sY;
        const z1 = -p[0] * sY + p[2] * cY;
        const y2 = p[1] * cP - z1 * sP;
        const z2 = p[1] * sP + z1 * cP;
        const zc = z2 + state.dist;
        if (zc < 0.25) return null;
        const f = state.focal / zc;
        return { x: state.cx + x1 * f, y: state.cy - y2 * f, z: zc };
      }
      view.project = project;

      function fit() {
        const r = canvas.getBoundingClientRect();
        state.dpr = Math.min(window.devicePixelRatio || 1, 2);
        state.w = Math.max(200, r.width);
        state.h = Math.max(180, r.height);
        canvas.width = Math.round(state.w * state.dpr);
        canvas.height = Math.round(state.h * state.dpr);
        state.cx = state.w / 2;
        state.cy = state.h / 2 + state.h * 0.02;
        state.focal = state.h * 1.02;
        state.dirty = true;
      }
      view.fit = fit;

      view.drawLine = (a, b, { color = "#888", width = 1.5, dash = [] } = {}) => {
        const A = project(a), B = project(b);
        if (!A || !B) return;
        ctx.save();
        ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash);
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
        ctx.restore();
      };

      view.drawArrow = (a, b, { color = "#0e9f8a", width = 2.5, label = "", labelColor = null } = {}) => {
        const A = project(a), B = project(b);
        if (!A || !B) return;
        ctx.save();
        ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
        const ang = Math.atan2(B.y - A.y, B.x - A.x);
        const size = Math.max(8, 11 - state.dist * 0.25);
        ctx.beginPath();
        ctx.moveTo(B.x, B.y);
        ctx.lineTo(B.x - size * Math.cos(ang - 0.42), B.y - size * Math.sin(ang - 0.42));
        ctx.lineTo(B.x - size * Math.cos(ang + 0.42), B.y - size * Math.sin(ang + 0.42));
        ctx.closePath(); ctx.fill();
        ctx.restore();
        if (label) view.drawLabel(b, label, { color: labelColor || color, dx: 10, dy: -10 });
      };

      view.drawLabel = (p, text, { color = "#333", dx = 8, dy = -8, size = 12, bold = true } = {}) => {
        const P = project(p);
        if (!P) return;
        ctx.save();
        ctx.font = `${bold ? "700 " : ""}${size}px Inter, sans-serif`;
        ctx.fillStyle = color;
        ctx.textAlign = "left"; ctx.textBaseline = "middle";
        ctx.fillText(text, P.x + dx, P.y + dy);
        ctx.restore();
      };

      view.fillPoly = (points, { fill = "rgba(14,159,138,.14)", stroke = null, width = 1.2, dash = [] } = {}) => {
        const pts = points.map(project).filter(Boolean);
        if (pts.length < 3) return;
        ctx.save();
        ctx.beginPath();
        pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        ctx.closePath();
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.setLineDash(dash); ctx.stroke(); }
        ctx.restore();
      };

      view.drawGrid = ({ plane = "xz", size = 2.5, step = 0.5, color = null, axisColor = null } = {}) => {
        const c = view.colors();
        const col = color || c.line, acol = axisColor || c.muted;
        for (let t = -size; t <= size + 1e-9; t += step) {
          const v = Math.round(t * 1000) / 1000;
          if (Math.abs(v) < 1e-9) continue;
          if (plane === "xz") {
            view.drawLine([-size, 0, v], [size, 0, v], { color: col, width: 1 });
            view.drawLine([v, 0, -size], [v, 0, size], { color: col, width: 1 });
          }
        }
        view.drawLine([-size, 0, 0], [size, 0, 0], { color: acol, width: 1.4 });
        view.drawLine([0, 0, -size], [0, 0, size], { color: acol, width: 1.4 });
      };

      view.drawAxes = ({ size = 2.6, labels = ["x₁", "x₂", "x₃"] } = {}) => {
        const c = view.colors();
        const cols = ["#d95c5c", "#0e9f8a", "#4c6ef5"];
        const ends = [[size, 0, 0], [0, size, 0], [0, 0, size]];
        ends.forEach((e, i) => {
          view.drawArrow([0, 0, 0], e, { color: cols[i], width: 2 });
          view.drawLabel(e, labels[i], { color: cols[i], dx: 8, dy: 0, size: 12 });
        });
        view.drawLine([-size, 0, 0], [0, 0, 0], { color: cols[0], width: 1, dash: [4, 5] });
        view.drawLine([0, 0, 0], [0, -size, 0], { color: cols[1], width: 1, dash: [4, 5] });
        view.drawLine([0, 0, -size], [0, 0, 0], { color: cols[2], width: 1, dash: [4, 5] });
      };

      view.drawParallelepiped = (a, b, c, { color = "14,159,138", opacity = 0.16 } = {}) => {
        const O = [0, 0, 0];
        const add = (p, q) => [p[0] + q[0], p[1] + q[1], p[2] + q[2]];
        const ab = add(a, b), ac = add(a, c), bc = add(b, c), abc = add(ab, c);
        const faces = [
          [O, a, ab, b], [O, a, ac, c], [O, b, bc, c],
          [a, ab, abc, ac], [b, ab, abc, bc], [c, ac, abc, bc]
        ];
        // sắp xếp theo độ sâu trung bình để mặt xa vẽ trước
        faces
          .map((f) => ({ f, d: f.reduce((s, p) => s + ((project(p) || { z: 50 }).z), 0) / 4 }))
          .sort((x, y) => y.d - x.d)
          .forEach(({ f }) => {
            view.fillPoly(f, { fill: `rgba(${color},${opacity})`, stroke: `rgba(${color},.55)`, width: 1.1 });
          });
      };

      view.drawCube = (M, { t = 1, color = null, wire = true, faceOpacity = 0.07 } = {}) => {
        const c = view.colors();
        const col = color || c.accent;
        const I = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
        const Mt = I.map((row, i) => row.map((v, j) => (v + t * (M[i][j] - v))));
        const mul = (p) => [
          Mt[0][0] * p[0] + Mt[0][1] * p[1] + Mt[0][2] * p[2],
          Mt[1][0] * p[0] + Mt[1][1] * p[1] + Mt[1][2] * p[2],
          Mt[2][0] * p[0] + Mt[2][1] * p[1] + Mt[2][2] * p[2]
        ];
        const verts = [];
        for (let x = 0; x <= 1; x++) for (let y = 0; y <= 1; y++) for (let z = 0; z <= 1; z++) verts.push(mul([x, y, z]));
        const edges = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
        if (faceOpacity > 0) {
          const faces = [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]];
          faces
            .map((f) => ({ f, d: f.reduce((s, i) => s + ((project(verts[i]) || { z: 50 }).z), 0) / 4 }))
            .sort((x, y) => y.d - x.d)
            .forEach(({ f }) => {
              view.fillPoly(f.map((i) => verts[i]), { fill: col.replace("rgb", "rgba").includes("rgba") ? col : hexA(col, 0.06) });
            });
        }
        if (wire) edges.forEach(([i, j]) => view.drawLine(verts[i], verts[j], { color: col, width: 1.6 }));
      };

      function hexA(hex, a) {
        if (!hex.startsWith("#")) return `rgba(79,70,229,${a})`;
        const h = hex.replace("#", "");
        const v = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
        return `rgba(${parseInt(v.slice(0, 2), 16)},${parseInt(v.slice(2, 4), 16)},${parseInt(v.slice(4, 6), 16)},${a})`;
      }
      view.hexA = hexA;

      view.reset = () => {
        state.yaw = opts.yaw ?? 0.62;
        state.pitch = opts.pitch ?? 0.38;
        state.dist = opts.dist ?? 7.4;
        state.dirty = true;
      };
      view.setAuto = (on) => { state.auto = on; state.dirty = true; };
      view.zoomBy = (k) => { state.dist = clamp(state.dist * k, 3.4, 16); state.dirty = true; };
      view.invalidate = () => { state.dirty = true; };

      /* ---------- Tương tác ---------- */
      let drag = null;
      canvas.addEventListener("pointerdown", (e) => {
        drag = { x: e.clientX, y: e.clientY };
        canvas.setPointerCapture(e.pointerId);
      });
      canvas.addEventListener("pointermove", (e) => {
        if (!drag) return;
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        drag = { x: e.clientX, y: e.clientY };
        state.yaw -= dx * 0.007;
        state.pitch = clamp(state.pitch + dy * 0.007, -1.42, 1.42);
        state.dirty = true;
      });
      canvas.addEventListener("pointerup", () => (drag = null));
      canvas.addEventListener("pointercancel", () => (drag = null));
      canvas.addEventListener("wheel", (e) => {
        e.preventDefault();
        state.dist = clamp(state.dist * Math.exp(e.deltaY * 0.0011), 3.4, 16);
        state.dirty = true;
      }, { passive: false });
      canvas.addEventListener("dblclick", view.reset);

      /* ---------- Vòng vẽ ---------- */
      function frame() {
        if (state.auto) { state.yaw += 0.006; state.dirty = true; }
        if (state.dirty) {
          state.dirty = false;
          ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
          ctx.clearRect(0, 0, state.w, state.h);
          if (view.scene) view.scene(ctx, view);
        }
        requestAnimationFrame(frame);
      }

      if (window.ResizeObserver) new ResizeObserver(() => { fit(); }).observe(canvas.parentElement || canvas);
      else window.addEventListener("resize", fit);
      fit();
      requestAnimationFrame(frame);
      return view;
    }
  };

  /* ---------- Tiện ích ma trận 3x3 ---------- */
  VS.M3 = {
    det(m) {
      return (
        m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
        m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
        m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
      );
    },
    rank(m) {
      const a = m.map((r) => r.slice());
      let rank = 0;
      for (let col = 0; col < 3 && rank < 3; col++) {
        let piv = -1, best = 1e-9;
        for (let r = rank; r < 3; r++) if (Math.abs(a[r][col]) > best) { best = Math.abs(a[r][col]); piv = r; }
        if (piv < 0) continue;
        [a[rank], a[piv]] = [a[piv], a[rank]];
        for (let r = 0; r < 3; r++) {
          if (r === rank) continue;
          const f = a[r][col] / a[rank][col];
          for (let c = col; c < 3; c++) a[r][c] -= f * a[rank][c];
        }
        rank++;
      }
      return rank;
    },
    columns(m) {
      return [0, 1, 2].map((j) => [m[0][j], m[1][j], m[2][j]]);
    }
  };
})();
