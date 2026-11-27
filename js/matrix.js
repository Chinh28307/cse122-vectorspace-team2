/* VectorSpace — Số hữu tỉ + khử Gauss từng bước, hạng, định thức, nghịch đảo, giải hệ */
(function () {
  const VS = (window.VS = window.VS || {});
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a || 1; };
  const fr = (n, d = 1) => {
    if (!Number.isFinite(n) || !Number.isFinite(d) || d === 0) throw new Error("Phân số không hợp lệ");
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    return { n: n / g, d: d / g };
  };
  const F = {
    zero: fr(0), one: fr(1),
    add: (a, b) => fr(a.n * b.d + b.n * a.d, a.d * b.d),
    sub: (a, b) => fr(a.n * b.d - b.n * a.d, a.d * b.d),
    mul: (a, b) => fr(a.n * b.n, a.d * b.d),
    div: (a, b) => fr(a.n * b.d, a.d * b.n),
    neg: (a) => fr(-a.n, a.d),
    isZero: (a) => a.n === 0,
    str: (a) => (a.d === 1 ? String(a.n) : `${a.n}/${a.d}`),
    num: (a) => a.n / a.d,
    parse(s) {
      s = String(s).trim().replace(/,/g, ".");
      if (s.includes("/")) {
        const [a, b] = s.split("/");
        const x = F.parse(a), y = F.parse(b);
        if (F.isZero(y)) throw new Error("Mẫu bằng 0");
        return F.div(x, y);
      }
      if (!/^-?\d+(\.\d+)?$/.test(s)) throw new Error("Giá trị không hợp lệ");
      const [ip, dp = ""] = s.split(".");
      return fr(parseInt((ip === "-0" ? "-" : ip) + dp, 10) || 0, Math.pow(10, dp.length));
    }
  };
  const SUB = "₀₁₂₃₄₅₆₇₈₉";
  const sub = (n) => String(n).split("").map((c) => SUB[+c]).join("");

  const Mx = {
    clone: (m) => m.map((r) => r.slice()),
    from: (rows) => rows.map((r) => r.map((x) => (typeof x === "object" ? x : F.parse(x)))),
    isSquare: (m) => m.length > 0 && m.every((r) => r.length === m.length),
    rank(m) {
      const g = gauss(m);
      return g.rank;
    }
  };

  function gauss(rows) {
    const m = Mx.from(rows);
    const steps = [{ note: "Ma trận ban đầu", m: Mx.clone(m) }];
    let swaps = 0, lead = 0, pivots = [];
    for (let col = 0; col < m[0].length && lead < m.length; col++) {
      let piv = -1;
      for (let r = lead; r < m.length; r++) if (!F.isZero(m[r][col])) { piv = r; break; }
      if (piv < 0) continue;
      if (piv !== lead) {
        [m[piv], m[lead]] = [m[lead], m[piv]];
        swaps++;
        steps.push({ note: `Đổi chỗ R${lead + 1} ↔ R${piv + 1}`, m: Mx.clone(m), pivot: [lead, col], changed: [lead, piv] });
      }
      for (let r = lead + 1; r < m.length; r++) {
        if (F.isZero(m[r][col])) continue;
        const f = F.div(m[r][col], m[lead][col]);
        for (let c = 0; c < m[0].length; c++) m[r][c] = F.sub(m[r][c], F.mul(f, m[lead][c]));
        const op = f.n < 0 ? `+ ${F.str(F.neg(f))}·` : `− ${F.str(f)}·`;
        steps.push({ note: `R${sub(r + 1)} ← R${sub(r + 1)} ${op}R${sub(lead + 1)}`, m: Mx.clone(m), pivot: [lead, col], changed: [r] });
      }
      pivots.push([lead, col]);
      lead++;
    }
    const rank = m.filter((r) => r.some((x) => !F.isZero(x))).length;
    return { matrix: m, steps, rank, swaps, pivots };
  }

  function det(rows) {
    const m = Mx.from(rows);
    if (!Mx.isSquare(m)) return null;
    const g = gauss(rows);
    let d = g.swaps % 2 ? F.neg(F.one) : F.one;
    for (let i = 0; i < g.matrix.length; i++) d = F.mul(d, g.matrix[i][i]);
    return d;
  }

  function inverse(rows) {
    const n = rows.length;
    if (!Mx.isSquare(rows.map((r) => r.map(() => 0))) || n === 0) return { ok: false };
    let m = rows.map((r, i) => [...r.map((x) => F.parse(x)), ...Array.from({ length: n }, (_, j) => fr(i === j ? 1 : 0))]);
    const steps = [{ note: "Bổ sung ma trận đơn vị: [A | I]", m: Mx.clone(m) }];
    let lead = 0;
    for (let col = 0; col < n; col++) {
      let piv = -1;
      for (let r = lead; r < n; r++) if (!F.isZero(m[r][col])) { piv = r; break; }
      if (piv < 0) continue;
      if (piv !== lead) {
        [m[piv], m[lead]] = [m[lead], m[piv]];
        steps.push({ note: `Đổi chỗ R${lead + 1} ↔ R${piv + 1}`, m: Mx.clone(m), changed: [lead, piv] });
      }
      const p = m[lead][col];
      if (!(p.n === 1 && p.d === 1)) {
        const inv = F.div(F.one, p);
        for (let c = 0; c < 2 * n; c++) m[lead][c] = F.mul(m[lead][c], inv);
        steps.push({ note: `R${sub(lead + 1)} ← (${F.str(inv)})·R${sub(lead + 1)} — chuẩn hoá phần tử trụ về 1`, m: Mx.clone(m), changed: [lead] });
      }
      for (let r = 0; r < n; r++) {
        if (r === lead || F.isZero(m[r][col])) continue;
        const f = m[r][col];
        for (let c = 0; c < 2 * n; c++) m[r][c] = F.sub(m[r][c], F.mul(f, m[lead][c]));
        const op = f.n < 0 ? `+ ${F.str(F.neg(f))}·` : `− ${F.str(f)}·`;
        steps.push({ note: `R${sub(r + 1)} ← R${sub(r + 1)} ${op}R${sub(lead + 1)}`, m: Mx.clone(m), changed: [r] });
      }
      lead++;
    }
    const ok = lead === n && m.every((r, i) => r.slice(0, n).every((x, j) => F.isZero(F.sub(x, fr(i === j ? 1 : 0)))));
    const inv = ok ? m.map((r) => r.slice(n)) : null;
    return { ok, steps, inverse: inv };
  }

  function solve(rows, b) {
    const m = rows.map((r, i) => [...r.map((x) => F.parse(x)), F.parse(b[i])]);
    const g = gauss(m);
    const n = rows[0].length;
    for (const r of g.matrix) {
      const allZero = r.slice(0, n).every((x) => F.isZero(x));
      if (allZero && !F.isZero(r[n])) return { status: "none", steps: g.steps };
    }
    if (g.rank < n) return { status: "infinite", steps: g.steps, rank: g.rank, free: n - g.rank };
    // Khử ngược (Gauss–Jordan) để đọc nghiệm trực tiếp
    const mm = g.matrix;
    for (let r = mm.length - 1; r >= 0; r--) {
      const c = mm[r].findIndex((x) => !F.isZero(x));
      if (c < 0) continue;
      for (let rr = r - 1; rr >= 0; rr--) {
        if (F.isZero(mm[rr][c])) continue;
        const f = F.div(mm[rr][c], mm[r][c]);
        for (let k = 0; k < n + 1; k++) mm[rr][k] = F.sub(mm[rr][k], F.mul(f, mm[r][k]));
      }
    }
    const sol = [];
    for (let r = 0; r < n; r++) {
      const c = mm[r].findIndex((x) => !F.isZero(x));
      sol.push(c >= 0 ? mm[r][n] : F.zero);
    }
    return { status: "unique", solution: sol, steps: g.steps };
  }

  function renderMatrix(m, opts = {}) {
    const cols = m[0].length;
    const cells = [];
    m.forEach((row, r) => row.forEach((x, c) => {
      let cls = "";
      if (opts.changed && opts.changed.includes(r)) cls = "hl-cell";
      if (opts.pivot && opts.pivot[0] === r && opts.pivot[1] === c) cls = "hl-cell2";
      cells.push(`<span class="${cls}">${F.str(x)}</span>`);
    }));
    return `<span class="mat" style="grid-template-columns:repeat(${cols},auto)">${cells.join("")}</span>`;
  }

  VS.M = { F, Mx, gauss, det, inverse, solve, renderMatrix, sub };
})();
