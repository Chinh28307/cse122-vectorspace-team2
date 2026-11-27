/* VectorSpace — nhân vật hoạt hình (SVG thuần, animate bằng CSS) */
(function () {
  const VS = (window.VS = window.VS || {});
  let uid = 0;

  const face = (cx1, cx2, cy, mood, pupilClass) => {
    const mouth = mood === "sad"
      ? `M${cx1 + 6} ${cy + 22} Q${(cx1 + cx2) / 2} ${cy + 15} ${cx2 - 6} ${cy + 22}`
      : mood === "wow"
        ? ""
        : `M${cx1 + 6} ${cy + 14} Q${(cx1 + cx2) / 2} ${cy + 21} ${cx2 - 6} ${cy + 14}`;
    return `
      <g class="m-eye" style="transform-origin:${cx1}px ${cy}px"><circle cx="${cx1}" cy="${cy}" r="7" fill="#fff"/><circle class="${pupilClass}" cx="${cx1}" cy="${cy + 1}" r="3.1" fill="#1e293b"/></g>
      <g class="m-eye m-eye2" style="transform-origin:${cx2}px ${cy}px"><circle cx="${cx2}" cy="${cy}" r="7" fill="#fff"/><circle class="${pupilClass}" cx="${cx2}" cy="${cy + 1}" r="3.1" fill="#1e293b"/></g>
      <circle cx="${cx1 - 8}" cy="${cy + 10}" r="4" fill="#fb7185" opacity=".55"/>
      <circle cx="${cx2 + 8}" cy="${cy + 10}" r="4" fill="#fb7185" opacity=".55"/>
      ${mood === "wow"
        ? `<ellipse cx="${(cx1 + cx2) / 2}" cy="${cy + 17}" rx="5" ry="6.5" fill="#1e293b"/>`
        : `<path d="${mouth}" stroke="#1e293b" stroke-width="2.6" fill="none" stroke-linecap="round"/>`}`;
  };

  const kidFace = (mood, brows = true, glasses = false) => {
    const mouth = mood === "sad"
      ? `<path d="M62 66 Q70 60 78 66" stroke="#7c2d12" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
      : mood === "wow"
        ? `<ellipse cx="70" cy="64" rx="4.5" ry="6" fill="#7c2d12"/>`
        : `<path d="M62 62 Q70 69 78 62" stroke="#7c2d12" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    return `
      ${brows ? '<path d="M50 41 Q58 37 65 41M75 41 Q82 37 90 41" stroke="#292524" stroke-width="3.2" fill="none" stroke-linecap="round"/>' : ""}
      <g class="m-eye" style="transform-origin:58px 53px"><ellipse cx="58" cy="53" rx="4.2" ry="6" fill="#292524"/><circle cx="59.2" cy="51" r="1.4" fill="#fff"/></g>
      <g class="m-eye m-eye2" style="transform-origin:82px 53px"><ellipse cx="82" cy="53" rx="4.2" ry="6" fill="#292524"/><circle cx="83.2" cy="51" r="1.4" fill="#fff"/></g>
      ${glasses ? '<g fill="none" stroke="#475569" stroke-width="1.8"><circle cx="58" cy="53" r="9"/><circle cx="82" cy="53" r="9"/><path d="M67 53h6M49 52l-5-2M91 52l5-2"/></g>' : ""}
      <ellipse cx="50" cy="62" rx="5" ry="3" fill="#fb7185" opacity=".45"/>
      <ellipse cx="90" cy="62" rx="5" ry="3" fill="#fb7185" opacity=".45"/>
      ${mouth}`;
  };

  const kid = (mood, colors, details = "") => `
    <g class="m-bob">
      <ellipse cx="70" cy="132" rx="33" ry="5" fill="#0f172a" opacity=".09"/>
      <path d="M53 112 L52 126" stroke="${colors.skin}" stroke-width="10" stroke-linecap="round"/>
      <path d="M87 112 L88 126" stroke="${colors.skin}" stroke-width="10" stroke-linecap="round"/>
      <rect x="47" y="122" width="12" height="8" rx="3" fill="#fff"/>
      <rect x="81" y="122" width="12" height="8" rx="3" fill="#fff"/>
      <path d="M44 129 Q52 126 60 130 L59 135 H43Z" fill="${colors.shoes}"/>
      <path d="M80 130 Q88 126 96 129 L97 135 H81Z" fill="${colors.shoes}"/>
      <path d="M45 88 Q34 94 31 106" stroke="${colors.skin}" stroke-width="9" fill="none" stroke-linecap="round"/>
      <g class="m-wave" style="transform-origin:95px 88px"><path d="M95 88 Q110 83 109 67" stroke="${colors.skin}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="109" cy="64" r="5" fill="${colors.skin}"/></g>
      <rect x="43" y="79" width="54" height="35" rx="12" fill="${colors.shirt}"/>
      <path d="M58 80 Q70 88 82 80" fill="none" stroke="#fff" stroke-width="2" opacity=".45"/>
      <rect x="47" y="107" width="46" height="16" rx="5" fill="${colors.shorts}"/>
      <rect x="65" y="74" width="10" height="10" rx="4" fill="${colors.skin}"/>
      <ellipse cx="70" cy="53" rx="33" ry="31" fill="${colors.skin}"/>
      <ellipse cx="38" cy="56" rx="5" ry="8" fill="${colors.skin}"/>
      <ellipse cx="102" cy="56" rx="5" ry="8" fill="${colors.skin}"/>
      ${details}
      ${kidFace(mood, colors.brows !== false, !!colors.glasses)}
    </g>`;

  const builders = {
    shin(mood) {
      return kid(mood, { skin: "#ffd7ad", shirt: "#ef4444", shorts: "#facc15", shoes: "#dc2626" }, `
        <path d="M38 45 Q35 19 59 17 Q84 12 101 31 L103 46 Q88 37 79 29 Q67 42 48 38 Q44 44 38 45Z" fill="#292524"/>
        <path d="M47 21 L43 11 L55 17 M65 17 L66 7 L75 17 M84 20 L94 12 L92 27" fill="#292524"/>
        <path d="M40 42 Q43 31 52 29" stroke="#292524" stroke-width="6" fill="none" stroke-linecap="round"/>`);
    },
    kazama(mood) {
      return kid(mood, { skin: "#ffd9b5", shirt: "#3b82f6", shorts: "#1e3a8a", shoes: "#1d4ed8", glasses: true }, `
        <path d="M38 44 Q37 20 60 18 Q88 16 102 39 L99 49 Q91 34 79 30 Q64 39 44 35Z" fill="#1f2937"/>
        <path d="M62 20 Q72 29 87 26" stroke="#475569" stroke-width="3" fill="none" stroke-linecap="round"/>`);
    },
    nene(mood) {
      return kid(mood, { skin: "#ffe0bd", shirt: "#f472b6", shorts: "#be185d", shoes: "#9d174d", brows: false }, `
        <circle cx="37" cy="40" r="12" fill="#292524"/><circle cx="103" cy="40" r="12" fill="#292524"/>
        <path d="M38 46 Q34 20 58 17 Q89 14 102 40 L99 59 Q90 40 78 31 Q63 42 43 38 Q41 49 38 59Z" fill="#292524"/>
        <path d="M90 25 l10-7 2 11 -10 6Z" fill="#fb7185"/><circle cx="96" cy="26" r="3" fill="#fecdd3"/>`);
    },
    bo(mood) {
      return kid(mood, { skin: "#f3c79d", shirt: "#22c55e", shorts: "#92400e", shoes: "#78350f", brows: false }, `
        <path d="M38 44 Q36 23 57 18 Q82 14 101 34 L103 45 Q89 35 79 31 Q63 40 43 36Z" fill="#3f2a1d"/>
        <path d="M47 23 Q58 17 70 20" stroke="#57392a" stroke-width="3" fill="none" stroke-linecap="round"/>
        <rect x="24" y="91" width="24" height="29" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <path d="M29 99h14M29 105h10" stroke="#d97706" stroke-width="2" stroke-linecap="round"/>`);
    },
    pencil(mood) {
      const mouth = mood === "sad"
        ? `<path d="M62 82 Q70 76 78 82" stroke="#7c2d12" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
        : mood === "wow"
          ? `<ellipse cx="70" cy="80" rx="4.5" ry="6" fill="#7c2d12"/>`
          : `<path d="M62 78 Q70 85 78 78" stroke="#7c2d12" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
      return `
        <g class="m-bob">
          <ellipse cx="70" cy="134" rx="31" ry="5" fill="#0f172a" opacity=".09"/>
          <path d="M57 113 L53 128M83 113 L87 128" stroke="#2563eb" stroke-width="7" stroke-linecap="round"/>
          <path d="M43 132h18M79 132h18" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
          <path d="M49 63 Q34 75 36 91" stroke="#f59e0b" stroke-width="7" fill="none" stroke-linecap="round"/>
          <g class="m-wave" style="transform-origin:91px 63px"><path d="M91 63 Q107 70 109 87" stroke="#f59e0b" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="109" cy="89" r="4.5" fill="#f59e0b"/></g>
          <rect x="48" y="34" width="44" height="76" rx="8" fill="#fbbf24"/>
          <path d="M54 38v65" stroke="#fde68a" stroke-width="6" stroke-linecap="round"/>
          <path d="M48 104 L70 129 L92 104Z" fill="#fcd34d"/>
          <path d="M64 117 L70 129 L76 117Z" fill="#334155"/>
          <rect x="48" y="23" width="44" height="17" rx="7" fill="#fb7185"/>
          <path d="M50 32h40" stroke="#cbd5e1" stroke-width="5"/>
          <g class="m-eye" style="transform-origin:58px 69px"><ellipse cx="58" cy="69" rx="4.2" ry="6" fill="#292524"/><circle cx="59.2" cy="67" r="1.4" fill="#fff"/></g>
          <g class="m-eye m-eye2" style="transform-origin:82px 69px"><ellipse cx="82" cy="69" rx="4.2" ry="6" fill="#292524"/><circle cx="83.2" cy="67" r="1.4" fill="#fff"/></g>
          <ellipse cx="50" cy="78" rx="5" ry="3" fill="#fb7185" opacity=".45"/>
          <ellipse cx="90" cy="78" rx="5" ry="3" fill="#fb7185" opacity=".45"/>
          ${mouth}
          <rect x="28" y="91" width="25" height="20" rx="3" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <path d="M33 97h15M33 103h10" stroke="#0284c7" stroke-width="2" stroke-linecap="round"/>
        </g>`;
    },
    /* Tí Vector — mũi tên teal biết vẫy tay */
    vector(g, mood) {
      return `
      <g class="m-bob">
        <g transform="rotate(28 70 74)">
          <path d="M70 12 L97 52 L43 52 Z" fill="url(#${g}a)" stroke="url(#${g}a)" stroke-width="9" stroke-linejoin="round"/>
          <rect x="57" y="48" width="26" height="60" rx="13" fill="url(#${g}a)"/>
          <path d="M58 80 Q46 82 43 92" stroke="#0b7d6c" stroke-width="5" fill="none" stroke-linecap="round"/>
          <g class="m-wave" style="transform-origin:82px 80px">
            <path d="M82 80 Q96 76 101 63" stroke="#0b7d6c" stroke-width="5" fill="none" stroke-linecap="round"/>
            <circle cx="102" cy="60" r="5" fill="#0b7d6c"/>
          </g>
          ${face(63, 77, 72, mood, "m-pupil")}
          <rect x="59" y="106" width="9" height="15" rx="4.5" fill="#0b7d6c"/>
          <rect x="72" y="106" width="9" height="15" rx="4.5" fill="#0b7d6c"/>
        </g>
        <path class="m-spark" d="M112 22 l2.4 5.4 5.4 2.4 -5.4 2.4 -2.4 5.4 -2.4 -5.4 -5.4 -2.4 5.4 -2.4z" fill="#f59e0b"/>
        <circle class="m-spark m-spark2" cx="24" cy="34" r="3.4" fill="#ec4899"/>
      </g>`;
    },
    /* Mimi Ma Trận — robot ma trận tím, ô bụng nhấp nháy */
    mimi(g, mood) {
      return `
      <g class="m-bob m-bob-slow">
        <line x1="70" y1="20" x2="70" y2="36" stroke="#7c3aed" stroke-width="4" stroke-linecap="round"/>
        <circle class="m-antenna" cx="70" cy="16" r="6.5" fill="#ec4899"/>
        <path d="M30 42 h-9 v62 h9" stroke="#7c3aed" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M110 42 h9 v62 h-9" stroke="#7c3aed" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="30" y="36" width="80" height="76" rx="20" fill="url(#${g}b)"/>
        ${face(56, 84, 60, mood, "m-pupil")}
        <g fill="#ffffff">
          <rect class="m-cell" x="50" y="84" width="16" height="11" rx="3.5"/>
          <rect class="m-cell m-cell2" x="74" y="84" width="16" height="11" rx="3.5"/>
          <rect class="m-cell m-cell3" x="50" y="99" width="16" height="11" rx="3.5"/>
          <rect class="m-cell m-cell4" x="74" y="99" width="16" height="11" rx="3.5"/>
        </g>
        <rect x="46" y="112" width="14" height="11" rx="5.5" fill="#5b21b6"/>
        <rect x="80" y="112" width="14" height="11" rx="5.5" fill="#5b21b6"/>
        <path class="m-spark" d="M118 20 l2 4.6 4.6 2 -4.6 2 -2 4.6 -2 -4.6 -4.6 -2 4.6 -2z" fill="#f59e0b"/>
      </g>`;
    },
    /* Det Blob — giọt định thức vàng cam, nhún nhảy */
    det(g, mood) {
      return `
      <g class="m-squish" style="transform-origin:70px 118px">
        <path d="M70 24 C102 24 118 50 118 78 C118 106 96 120 70 120 C44 120 22 106 22 78 C22 50 38 24 70 24 Z" fill="url(#${g}c)"/>
        <path d="M24 82 Q12 86 10 96" stroke="#d97706" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M116 82 Q128 86 130 96" stroke="#d97706" stroke-width="5" fill="none" stroke-linecap="round"/>
        ${face(56, 84, 62, mood, "m-look")}
        <rect x="49" y="92" width="42" height="17" rx="8.5" fill="#fff" opacity=".9"/>
        <text x="70" y="104.5" text-anchor="middle" font-family="JetBrains Mono, Consolas, monospace" font-size="11.5" font-weight="700" fill="#b45309">det</text>
        <ellipse cx="52" cy="40" rx="9" ry="5" fill="#fff" opacity=".35" transform="rotate(-24 52 40)"/>
        <path class="m-spark m-spark2" d="M116 30 l2.2 5 5 2.2 -5 2.2 -2.2 5 -2.2 -5 -5 -2.2 5 -2.2z" fill="#7c3aed"/>
      </g>`;
    }
  };

  const GRADS = {
    vector: ["#2dd4bf", "#0e9f8a"],
    mimi: ["#a78bfa", "#6d28d9"],
    det: ["#fbbf24", "#f97316"],
    shin: ["#fb7185", "#ef4444"],
    kazama: ["#60a5fa", "#3b82f6"],
    nene: ["#f9a8d4", "#f472b6"],
    bo: ["#4ade80", "#22c55e"],
    pencil: ["#fde68a", "#fbbf24"]
  };

  VS.mascot = (name, opts = {}) => {
    const size = opts.size || 96;
    const mood = opts.mood || "happy";
    const build = builders[name] || builders.vector;
    const g = "mg" + (++uid) + "_";
    const [c1, c2] = GRADS[name] || GRADS.vector;
    const label = opts.label || { vector: "Tí Vector", mimi: "Mimi Ma Trận", det: "Det Blob", shin: "Shin — người bạn tò mò", kazama: "Kazama — người bạn logic", nene: "Nene — người bạn sáng tạo", bo: "Bo — người bạn kiên nhẫn", pencil: "Bút Chì — người bạn vẽ hình" }[name] || "Nhân vật VectorSpace";
    return `<span class="mascot mascot-${name}" style="width:${size}px;height:${size}px" role="img" aria-label="${label}">
      <svg viewBox="0 0 140 140" width="${size}" height="${size}" aria-hidden="true">
        <defs>
          <linearGradient id="${g}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
          <linearGradient id="${g}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
          <linearGradient id="${g}c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
        </defs>
        ${build(g, mood)}
      </svg>
    </span>`;
  };

  VS.mascot.mountSlots = (root = document) => {
    root.querySelectorAll("[data-mascot]").forEach((el) => {
      if (el.dataset.mascotDone) return;
      el.dataset.mascotDone = "1";
      el.innerHTML = VS.mascot(el.dataset.mascot, {
        size: Number(el.dataset.size) || 96,
        mood: el.dataset.mood || "happy",
        label: el.dataset.label
      });
    });
  };

  const init = () => VS.mascot.mountSlots();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
