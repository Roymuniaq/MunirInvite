/* Munir Invite — pustaka 16 design (T06–T21).
   Setiap design melukis seninya sendiri dalam SVG, jadi seni yang sama boleh
   dipakai untuk kad digital, kad cetak (PDF) dan video.
   Ruang lukisan sentiasa 1000 unit lebar; tinggi (H) ikut media. */
(function () {
  "use strict";
  const W = 1000;

  /* ---------- pembantu lukisan ---------- */
  const f = (n) => Math.round(n * 100) / 100;
  const P = (d, a = "") => `<path d="${d}" ${a}/>`;
  const C = (x, y, r, a = "") => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" ${a}/>`;
  const R = (x, y, w, h, a = "") => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" ${a}/>`;
  const L = (x1, y1, x2, y2, a = "") => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" ${a}/>`;
  const G = (t, inner, a = "") => `<g transform="${t}" ${a}>${inner}</g>`;
  const at = (x, y, s = 1, r = 0) => `translate(${f(x)} ${f(y)}) rotate(${f(r)}) scale(${f(s)})`;
  const ring = (n, fn, off = 0) => {
    let o = "";
    for (let i = 0; i < n; i++) o += `<g transform="rotate(${f(off + (i * 360) / n)})">${fn(i)}</g>`;
    return o;
  };
  const grad = (id, stops, a = 'x1="0" y1="0" x2="0" y2="1"') =>
    `<linearGradient id="${id}" ${a}>${stops.map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}"${op === undefined ? "" : ` stop-opacity="${op}"`}/>`).join("")}</linearGradient>`;
  const rgrad = (id, stops, a = "") =>
    `<radialGradient id="${id}" ${a}>${stops.map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}"${op === undefined ? "" : ` stop-opacity="${op}"`}/>`).join("")}</radialGradient>`;
  const rng = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const petal = (l, w) => `M0 0C${f(w)} ${f(-l * 0.25)} ${f(w * 0.9)} ${f(-l * 0.92)} 0 ${f(-l)}C${f(-w * 0.9)} ${f(-l * 0.92)} ${f(-w)} ${f(-l * 0.25)} 0 0Z`;
  const leaf = (l, w) => `M0 0C${f(w)} ${f(-l * 0.35)} ${f(w * 0.55)} ${f(-l * 0.75)} 0 ${f(-l)}C${f(-w * 0.55)} ${f(-l * 0.75)} ${f(-w)} ${f(-l * 0.35)} 0 0Z`;
  const star = (n, r1, r2, off = -90) => {
    let d = "";
    for (let i = 0; i < n * 2; i++) {
      const r = i % 2 ? r2 : r1, a = ((off + (i * 180) / n) * Math.PI) / 180;
      d += `${i ? "L" : "M"}${f(r * Math.cos(a))} ${f(r * Math.sin(a))}`;
    }
    return d + "Z";
  };

  /* ---------- pembantu teks ---------- */
  const T = (s, x, y, z, font, c, o = {}) => ({ s: String(s ?? ""), x, y, z, font, c, a: "middle", wt: 400, w: 860, ...o });

  /* ============================================================
     T06 Songket Diraja
     ============================================================ */
  const songketBunga = (s, c) =>
    G(`scale(${s})`, P("M0-10L3-3L10 0L3 3L0 10L-3 3L-10 0L-3-3Z", `fill="${c}"`) + ring(4, () => P("M0-13L2.4-16L0-19L-2.4-16Z", `fill="${c}"`), 45) + ring(4, () => P("M0-13L1.8-15L0-17L-1.8-15Z", `fill="${c}"`)));
  function pucukRebung(w, tall, n, c, c2) {
    let o = "";
    const b = w / n;
    for (let i = 0; i < n; i++) {
      const cx = b * (i + 0.5);
      let g = "";
      const rows = 12;
      for (let r = 0; r < rows; r++) {
        const hw = (b / 2 - 5) * (1 - r / rows), y = -(r * tall) / rows, rh = tall / rows - 3;
        const bits = Math.max(1, Math.round(hw / 9));
        for (let k = 0; k < bits; k++) {
          const bw = (hw * 2) / bits;
          const mid = Math.abs(k - (bits - 1) / 2) < 0.6;
          g += R(-hw + k * bw + 1, y - rh, bw - 2, rh, `fill="${(k + r) % 2 && !mid ? c2 : c}"`);
        }
      }
      g += P(`M0 ${f(-tall - 30)}L6 ${f(-tall - 12)}L0 ${f(-tall)}L-6 ${f(-tall - 12)}Z`, `fill="${c}"`);
      o += G(at(cx, 0), g);
    }
    for (let i = 0; i <= n; i++) o += G(at(b * i, -tall * 0.72, 1.35), songketBunga(1, c));
    return o;
  }
  const T06 = {
    id: "T06", susun: "bingkai", muzik: "klasik-joget-seri", nama: "Songket Diraja", gaya: "Marun, emas & pucuk rebung", contoh: ["Puteri", "Danial"],
    warna: { latar: "#4d0f1a", gelap: "#2f0810", tinta: "#f6e3b4", aksen: "#d9ae57", kertas: "#fbf3e2", tintaKertas: "#4d0f1a", aksenKertas: "#9c6f1c" },
    fon: { tajuk: "Cinzel", wt: 500, badan: "Cormorant Garamond" }, buka: "pintu", zarah: "emas",
    motif: (c) => songketBunga(2, c),
    seni(H) {
      let tabur = "";
      const g = "#d9ae57";
      for (let y = 0, r = 0; y < H + 60; y += 62, r++) for (let x = r % 2 ? 0 : 45; x <= W; x += 90) tabur += G(at(x, y, 0.95), songketBunga(1, g));
      const px = 130, py = H * 0.2, pw = W - 260, ph = H * 0.6, k = 70;
      const panel = (i) => `M${px + i + k} ${py + i}H${px + pw - i - k}Q${px + pw - i - k} ${py + i + k} ${px + pw - i} ${py + i + k}V${py + ph - i - k}Q${px + pw - i - k} ${py + ph - i - k} ${px + pw - i - k} ${py + ph - i}H${px + i + k}Q${px + i + k} ${py + ph - i - k} ${px + i} ${py + ph - i - k}V${py + i + k}Q${px + i + k} ${py + i + k} ${px + i + k} ${py + i}Z`;
      const jalur = (t) => R(0, 0, W, 26, `fill="${g}"`) + R(0, 34, W, 5, `fill="${g}"`) + Array.from({ length: 25 }, (_, i) => G(at(20 + i * 40, 62, 0.8), songketBunga(1, g))).join("") + R(0, 84, W, 5, `fill="${g}"`) + G(`translate(0 ${94 + t}) `, G("scale(1 -1)", pucukRebung(W, t, 8, g, "#a87a2b") ,`transform-origin="0 0"`), "");
      const t = Math.min(170, H * 0.09);
      const sisi = (inner, flip) => flip ? G(`translate(0 ${H}) scale(1 -1)`, inner) : inner;
      const j = R(0, 0, W, 26, `fill="${g}"`) + R(0, 34, W, 5, `fill="${g}"`) + Array.from({ length: 25 }, (_, i) => G(at(20 + i * 40, 62, 0.8), songketBunga(1, g))).join("") + R(0, 84, W, 5, `fill="${g}"`) + G("translate(0 92) scale(1 -1)", pucukRebung(W, t, 8, g, "#a87a2b"));
      return [
        `<defs>${rgrad("t06a", [[0, "#7c1b2c"], [1, "#3a0a13"]], 'cx=".5" cy=".45" r=".75"')}</defs>` + R(0, 0, W, H, 'fill="url(#t06a)"') + `<g opacity=".34">${tabur}</g>`,
        R(0, 0, W, 92 + t * 0.4, 'fill="#4d0f1a"') + R(0, H - 92 - t * 0.4, W, 92 + t * 0.4, 'fill="#4d0f1a"') + j + sisi(j, true),
        P(panel(0), `fill="#4d0f1a" stroke="${g}" stroke-width="5"`) + P(panel(16), `fill="none" stroke="${g}" stroke-width="1.6"`) +
          [[px + 34, py + 34], [px + pw - 34, py + 34], [px + 34, py + ph - 34], [px + pw - 34, py + ph - 34]].map(([x, y]) => G(at(x, y, 1.5), songketBunga(1, g))).join(""),
      ];
    },
    teks(H, d, t) {
      const c = H / 2, g = "#d9ae57", i = "#f6e3b4";
      return [
        T("Walimatulurus", 500, c - H * 0.17, 38, "Cinzel", g, { wt: 500, ls: 7, w: 560 }),
        T(d.a, 500, c - 56, 132, "Cinzel", i, { wt: 500, w: 600, n: 1 }),
        T("&", 500, c + 24, 64, "Cormorant Garamond", g, { st: "italic", wt: 500 }),
        T(d.b, 500, c + 142, 132, "Cinzel", i, { wt: 500, w: 600, n: 1 }),
        T(t.panjang, 500, c + Math.max(H * 0.145, 240), 38, "Cormorant Garamond", i, { wt: 500, w: 580, ls: 1 }),
        T(d.tempat, 500, c + Math.max(H * 0.145, 240) + 48, 32, "Cormorant Garamond", g, { wt: 500, w: 580 }),
      ];
    },
  };

  /* ============================================================
     T07 Batik Canting
     ============================================================ */
  function batikBunga(r, c1, c2, c3, wax = "#fff6e2") {
    const u = r / 100;
    return G(`scale(${f(u)})`,
      ring(8, () => P(petal(100, 40), `fill="${c1}" stroke="${wax}" stroke-width="3.4"`)) +
      ring(8, () => P(petal(66, 25), `fill="${c2}" stroke="${wax}" stroke-width="2.6"`), 22.5) +
      ring(8, () => L(0, -24, 0, -52, `stroke="${wax}" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"`)) +
      C(0, 0, 21, `fill="${c3}" stroke="${wax}" stroke-width="3"`) + ring(9, () => C(0, -12, 2.6, `fill="${wax}"`)));
  }
  function batikDaun(l, c, wax = "#fff6e2") {
    let v = "";
    for (let i = 1; i < 6; i++) v += P(`M0 ${-l * i * 0.15}Q${l * 0.1} ${-l * (i * 0.15 + 0.06)} ${l * (0.21 - Math.abs(i - 2.5) * 0.045)} ${-l * (i * 0.15 + 0.13)}M0 ${-l * i * 0.15}Q${-l * 0.1} ${-l * (i * 0.15 + 0.06)} ${-l * (0.21 - Math.abs(i - 2.5) * 0.045)} ${-l * (i * 0.15 + 0.13)}`, `stroke="${wax}" stroke-width="1.6" fill="none"`);
    return P(leaf(l, l * 0.36), `fill="${c}" stroke="${wax}" stroke-width="3"`) + L(0, 0, 0, -l * 0.94, `stroke="${wax}" stroke-width="2.2"`) + v;
  }
  const T07 = {
    id: "T07", susun: "blok", muzik: "terkini-lembayung", nama: "Batik Canting", gaya: "Indigo, nila & bunga batik lilin", contoh: ["Melur", "Iskandar"],
    warna: { latar: "#10264d", gelap: "#0a1833", tinta: "#fff6e2", aksen: "#f0a35e", kertas: "#fff8ea", tintaKertas: "#10264d", aksenKertas: "#b2502f" },
    fon: { tajuk: "Yeseva One", wt: 400, badan: "Jost" }, buka: "bulat", zarah: "kelopak", warnaZarah: ["#e8745a", "#f0a35e", "#3f8fb0"],
    motif: (c) => G("scale(.36)", ring(8, () => P(petal(100, 34), `fill="none" stroke="${c}" stroke-width="7"`)) + C(0, 0, 18, `fill="${c}"`)),
    seni(H) {
      const r = rng(7);
      let titik = "";
      for (let y = 20; y < H; y += 44) for (let x = 20 + ((y / 44) % 2 | 0) * 22; x < W; x += 44) titik += C(x + r() * 5, y + r() * 5, 2.2);
      let retak = "";
      for (let i = 0; i < 34; i++) {
        let x = r() * W, y = r() * H, p = `M${f(x)} ${f(y)}`;
        for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 90; y += (r() - 0.3) * 70; p += `L${f(x)} ${f(y)}`; }
        retak += P(p);
      }
      const sulur = (p) => P(p, 'fill="none" stroke="#fff6e2" stroke-width="4" stroke-linecap="round"') + P(p, 'fill="none" stroke="#fff6e2" stroke-width="3" stroke-linecap="round" stroke-dasharray="0 13" transform="translate(9 9)"');
      const D = (x, y, l, a, c) => G(at(x, y, 1, a), batikDaun(l, c));
      const B = (x, y, rr, a, ...c) => G(at(x, y, 1, a), batikBunga(rr, ...c));
      const sudut = sulur("M-20 470C120 430 60 300 190 250S330 130 520 90S650 20 640-30") + sulur("M190 250C150 180 200 120 150 60") + sulur("M400 118C440 180 400 220 450 250") +
        D(60, 400, 130, 62, "#2f7d8c") + D(110, 330, 120, -30, "#1e5a7a") + D(330, 150, 130, 160, "#2f7d8c") + D(520, 92, 120, 120, "#1e5a7a") + D(560, 74, 110, 40, "#2f7d8c") + D(300, 170, 110, 20, "#1e5a7a") +
        B(150, 150, 165, 8, "#d9503f", "#f0a35e", "#10264d") + B(420, 40, 105, 0, "#e8745a", "#ffd08a", "#7c1f2c") + B(40, 350, 95, 14, "#3f8fb0", "#a8d6d8", "#d9503f") + B(452, 262, 34, 0, "#f0a35e", "#ffd08a", "#d9503f") + B(640, 40, 46, 0, "#3f8fb0", "#a8d6d8", "#d9503f");
      return [
        `<defs>${grad("t07a", [[0, "#16356a"], [0.5, "#10264d"], [1, "#0c1d3c"]])}</defs>` + R(0, 0, W, H, 'fill="url(#t07a)"') + `<g fill="#5b86b8" opacity=".5">${titik}</g><g fill="none" stroke="#8fb4d8" stroke-width="1" opacity=".22">${retak}</g>`,
        G("translate(0 0)", sudut),
        G(`translate(${W} ${H}) rotate(180)`, sudut),
      ];
    },
    teks(H, d, t) {
      const c = H / 2, i = "#fff6e2", o = "#f0a35e";
      return [
        T("WALIMATULURUS", 500, c - 226, 28, "Jost", o, { wt: 500, ls: 11 }),
        T(d.a, 500, c - 74, 148, "Yeseva One", i, { w: 820, n: 1 }),
        T("dengan", 500, c + 2, 42, "Yeseva One", o),
        T(d.b, 500, c + 134, 148, "Yeseva One", i, { w: 820, n: 1 }),
        T(t.titik, 500, c + 222, 38, "Jost", i, { wt: 500, ls: 5 }),
        T(d.tempat, 500, c + 274, 30, "Jost", o, { wt: 400, w: 620 }),
      ];
    },
  };

  /* ============================================================
     T08 Untaian Melati
     ============================================================ */
  const melati = (s, dim = 0) => G(`scale(${f(s)})`, ring(6, () => P(petal(26, 11), `fill="${dim ? "#d9e4d2" : "#fffdf4"}"`)) + ring(6, () => L(0, -5, 0, -15, 'stroke="#c9d7b6" stroke-width="1"')) + C(0, 0, 4.6, 'fill="#e9c55b"'));
  const kuntum = (s) => G(`scale(${f(s)})`, P("M0 0C9 4 9 20 0 28C-9 20-9 4 0 0Z", 'fill="#fffdf4"') + P("M0 0C4 3 4 9 0 13C-4 9-4 3 0 0Z", 'fill="#9fb98a"'));
  const T08 = {
    id: "T08", susun: "blok", muzik: "terkini-janji-kita", nama: "Untaian Melati", gaya: "Hijau tua & rangkaian melati", contoh: ["Sofea", "Adam"],
    warna: { latar: "#12352b", gelap: "#0a231c", tinta: "#fffdf4", aksen: "#e6cf8f", kertas: "#fbfaf0", tintaKertas: "#12352b", aksenKertas: "#7c6a26" },
    fon: { tajuk: "Great Vibes", wt: 400, badan: "Cormorant Garamond" }, buka: "langsir", zarah: "melati",
    motif: (c) => ring(6, () => P(petal(26, 11), `fill="none" stroke="${c}" stroke-width="2.4"`)) + C(0, 0, 4, `fill="${c}"`),
    seni(H) {
      const r = rng(88);
      const n = 13, tali = [[], []];
      for (let i = 0; i < n; i++) {
        const x = 38 + (i * (W - 76)) / (n - 1), e = Math.abs(i - 6) / 6;
        const len = H * (0.1 + 0.27 * Math.pow(e, 1.6)) + r() * 30;
        let g = L(x, -10, x, len, 'stroke="#cfdcbf" stroke-width="1.5" opacity=".7"');
        for (let y = 8; y < len - 20; y += 25) g += (y / 25 | 0) % 5 === 4 ? G(at(x, y, 1, r() * 60), melati(0.72)) : G(at(x + (((y / 25) | 0) % 2 ? 3 : -3), y, 1, ((y / 25) | 0) % 2 ? 14 : -14), kuntum(0.8));
        g += G(at(x, len, 1, r() * 60), melati(1.25)) + G(at(x, len + 34), ring(5, () => P(petal(20, 11), 'fill="#b3303c"')) + C(0, 0, 6, 'fill="#7d1822"')) + G(at(x, len + 52), kuntum(1));
        tali[i % 2].push(g);
      }
      let bawah = "";
      for (let i = 0; i < 26; i++) {
        const x = i * 40 + r() * 14, e = Math.pow(Math.abs(x - 500) / 500, 2), y = H + 10 - e * H * 0.12;
        bawah += G(at(x, y, 1, (x - 500) * 0.06 + (r() - 0.5) * 70), P(leaf(120 + r() * 60, 34), `fill="${["#1d5341", "#2b6a50", "#17453a"][i % 3]}"`) + L(0, 0, 0, -110, 'stroke="#4d8a6c" stroke-width="1.4"'));
      }
      for (let i = 0; i < 24; i++) {
        const x = r() * W, e = Math.pow(Math.abs(x - 500) / 500, 2), y = H - 8 - e * H * 0.12 - r() * 46;
        bawah += G(at(x, y, 1 + r() * 0.9, r() * 60), melati(1, i % 4 === 0));
      }
      return [
        `<defs>${rgrad("t08a", [[0, "#22594a"], [0.6, "#143c31"], [1, "#0b261f"]], 'cx=".5" cy=".5" r=".75"')}</defs>` + R(0, 0, W, H, 'fill="url(#t08a)"') + `<g opacity=".5">${tali[1].join("")}</g>`,
        tali[0].join(""),
        bawah,
      ];
    },
    teks(H, d, t) {
      const c = H * 0.53, i = "#fffdf4", g = "#e6cf8f";
      return [
        T("Majlis Perkahwinan", 500, c - 236, 42, "Cormorant Garamond", g, { st: "italic", wt: 500 }),
        T(d.a, 500, c - 66, 172, "Great Vibes", i, { w: 820, n: 1 }),
        T("&", 380, c + 34, 66, "Great Vibes", g),
        T(d.b, 500, c + 160, 172, "Great Vibes", i, { w: 820, n: 1 }),
        T(t.panjang, 500, c + 262, 40, "Cormorant Garamond", i, { wt: 500, ls: 1.5 }),
        T(d.tempat, 500, c + 312, 34, "Cormorant Garamond", g, { wt: 500 }),
      ];
    },
  };

  /* ============================================================
     T09 Bunga Raya
     ============================================================ */
  function bungaRaya(c1, c2, c3) {
    const kel = "M0 0C70-30 130-120 112-210C104-262 62-250 40-272C18-250-14-270-34-256C-92-262-120-190-104-130C-92-70-40-20 0 0Z";
    return ring(5, () => P(kel, `fill="${c1}"`) + P("M0 0C44-40 74-110 60-190C30-160-10-150-30-196C-60-130-34-50 0 0Z", `fill="${c2}" opacity=".55"`) + P("M0-20C10-90 6-150 4-218M0-20C34-80 54-130 62-190M0-20C-24-80-48-120-62-184", `fill="none" stroke="${c3}" stroke-width="3" opacity=".5" stroke-linecap="round"`)) +
      ring(5, () => P("M0 0C26-20 30-60 0-84C-30-60-26-20 0 0Z", `fill="${c3}"`)) +
      P("M0 0C40-40 96-70 168-150", 'fill="none" stroke="#f9d7a0" stroke-width="13" stroke-linecap="round"') +
      Array.from({ length: 17 }, (_, i) => { const k = 0.42 + i * 0.034, x = 168 * k, y = -150 * k * (0.82 + 0.18 * k), s = i % 2 ? 1 : -1; return L(x, y, x + s * 14, y + s * 15, 'stroke="#f9d7a0" stroke-width="3"') + C(x + s * 16, y + s * 17, 5.6, 'fill="#f5b93a"'); }).join("") +
      [[0, 0], [14, -6], [4, 12], [-8, -12], [14, 12]].map(([a, b]) => C(172 + a, -154 + b, 8, 'fill="#c5203a"')).join("");
  }
  const daunRaya = (c, v) => P("M0 0C60-20 96-80 84-140L70-134L66-170L50-166L42-206L26-204L0-250L-26-204L-42-206L-50-166L-66-170L-70-134L-84-140C-96-80-60-20 0 0Z", `fill="${c}"`) + P("M0 0V-232M0-50L56-100M0-50L-56-100M0-100L48-150M0-100L-48-150M0-150L30-190M0-150L-30-190", `stroke="${v}" stroke-width="3.5" fill="none" stroke-linecap="round"`);
  const T09 = {
    id: "T09", susun: "kiri", muzik: "campur-riang-kenduri", nama: "Bunga Raya", gaya: "Berani, ceria & tropika", contoh: ["Alya", "Faris"],
    warna: { latar: "#fde8d8", gelap: "#a3162e", tinta: "#7d1027", aksen: "#d62f42", kertas: "#fff6ee", tintaKertas: "#7d1027", aksenKertas: "#d62f42" },
    fon: { tajuk: "DM Serif Display", wt: 400, badan: "Jost" }, buka: "angkat", zarah: "kelopak", warnaZarah: ["#e2394a", "#f58a7c", "#d62f42"],
    motif: (c) => G("scale(.14)", ring(5, () => P("M0 0C70-30 130-120 112-210C104-262 62-250 40-272C18-250-14-270-34-256C-92-262-120-190-104-130C-92-70-40-20 0 0Z", `fill="none" stroke="${c}" stroke-width="16"`)) + P("M0 0C40-40 96-70 168-150", `fill="none" stroke="${c}" stroke-width="18" stroke-linecap="round"`)),
    seni(H) {
      const b = H * 0.74;
      return [
        R(0, 0, W, H, 'fill="#fde8d8"') + C(760, b, 470, 'fill="#f9c3ae"') + C(90, 60, 300, 'fill="#fbd6c2"'),
        G(at(700, b + 40, 1.55, 40), daunRaya("#1f6b4a", "#6fae86")) + G(at(560, b + 60, 1.5, -62), daunRaya("#2d8259", "#8cc49d")) + G(at(860, b + 20, 1.45, -8), daunRaya("#2d8259", "#8cc49d")) + G(at(640, b + 160, 1.5, -118), daunRaya("#1f6b4a", "#6fae86")) + G(at(900, b + 170, 1.4, 130), daunRaya("#1f6b4a", "#6fae86")) +
          G(at(95, 60, 1, 150), daunRaya("#2d8259", "#8cc49d")) + G(at(180, 30, 1, 108), daunRaya("#1f6b4a", "#6fae86")),
        G(at(745, b + 70, 1.28, -14), bungaRaya("#e2394a", "#f58a7c", "#8f1230")) + G(at(330, H - 40, 0.72, 24), bungaRaya("#f2747a", "#fbb8a8", "#b52342")) + G(at(70, 70, 0.62, 40), bungaRaya("#f2747a", "#fbb8a8", "#b52342")),
      ];
    },
    teks(H, d, t) {
      const y = H * 0.235, i = "#7d1027", r = "#d62f42", o = { a: "start" };
      return [
        T("KAMI AKAN BERKAHWIN", 84, y, 28, "Jost", r, { ...o, wt: 700, ls: 7 }),
        T(d.a, 78, y + 150, 158, "DM Serif Display", i, { ...o, w: 840, n: 1 }),
        T("& " + d.b, 78, y + 300, 158, "DM Serif Display", i, { ...o, w: 840, n: 1 }),
        T(t.panjang, 84, y + 378, 38, "Jost", i, { ...o, wt: 500, w: 700 }),
        T(d.tempat, 84, y + 428, 32, "Jost", r, { ...o, w: 700 }),
      ];
    },
  };

  /* ============================================================
     T10 Hydrangea Cat Air
     ============================================================ */
  const T10 = {
    id: "T10", susun: "bersih", muzik: "kahwin-canon-d", nama: "Hydrangea Cat Air", gaya: "Biru lembut & sapuan cat air", contoh: ["Hana", "Zikri"],
    warna: { latar: "#f7f8fc", gelap: "#5d6fa3", tinta: "#33406b", aksen: "#7a86bd", kertas: "#fbfcff", tintaKertas: "#33406b", aksenKertas: "#6672ab" },
    fon: { tajuk: "Parisienne", wt: 400, badan: "Cormorant Garamond" }, buka: "pudar", zarah: "kelopak", warnaZarah: ["#a9b8e6", "#c7b9e6", "#8fa6dc"],
    motif: (c) => ring(4, () => P("M0 0C16-6 20-26 0-32C-20-26-16-6 0 0Z", `fill="none" stroke="${c}" stroke-width="2.2"`)) + C(0, 0, 3.4, `fill="${c}"`),
    seni(H) {
      const r = rng(1010);
      const cols = ["#8ea4dd", "#a7b7e8", "#b9a9df", "#7f95d3", "#c9c4ee", "#9fc0e6"];
      const kel = (s, c) => ring(4, () => P("M0 0C16-6 20-26 0-32C-20-26-16-6 0 0Z", `fill="${c}" fill-opacity=".62"`) + P("M0-4C5-10 5-20 0-26", 'stroke="#5d6fb5" stroke-opacity=".35" stroke-width="1" fill="none"')) + C(0, 0, 3, 'fill="#f4ecc4"');
      const jambak = (R0, n) => {
        let o = `<circle r="${R0 * 0.95}" fill="#8ea4dd" opacity=".28"/>`;
        for (let i = 0; i < n; i++) { const a = i * 2.39996, q = R0 * Math.sqrt((i + 0.5) / n); o += G(at(Math.cos(a) * q, Math.sin(a) * q, 0.95 + r() * 0.55, r() * 90), kel(1, cols[(r() * cols.length) | 0])); }
        return o;
      };
      const daun = (l, a, c) => G(`rotate(${a})`, P(leaf(l, l * 0.34), `fill="${c}" fill-opacity=".6"`) + P(leaf(l * 0.95, l * 0.16), `fill="${c}" fill-opacity=".35"`) + L(0, 0, 0, -l * 0.9, 'stroke="#4f7568" stroke-opacity=".4" stroke-width="2"'));
      const blob = (x, y, q, c, o) => `<ellipse cx="${x}" cy="${f(y)}" rx="${q}" ry="${f(q * 0.7)}" fill="${c}" opacity="${o}" filter="url(#t10b)"/>`;
      const atas = G(at(170, 110), daun(230, 120, "#7fa796") + daun(210, 160, "#94b8a2") + daun(190, 75, "#6f9a8c") + jambak(165, 74)) + G(at(430, 20), daun(170, 170, "#94b8a2") + daun(170, 120, "#7fa796") + jambak(105, 38)) + G(at(20, 350), daun(180, 150, "#7fa796") + daun(170, 60, "#94b8a2") + jambak(100, 34));
      return [
        `<defs><filter id="t10b" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="46"/></filter></defs>` + R(0, 0, W, H, 'fill="#f7f8fc"') + blob(180, 160, 420, "#cbd6f5", 0.9) + blob(860, H - 190, 440, "#d9d0f2", 0.9) + blob(820, H * 0.22, 220, "#dcebf7", 0.9) + blob(150, H * 0.76, 240, "#dce9f5", 0.9),
        atas,
        G(`translate(${W} ${H}) rotate(180)`, atas),
      ];
    },
    teks(H, d, t) {
      const c = H / 2, i = "#33406b", a = "#6672ab";
      return [
        T("Walimatulurus", 500, c - 226, 44, "Cormorant Garamond", a, { wt: 500, st: "italic", ls: 2 }),
        T(d.a, 500, c - 66, 160, "Parisienne", i, { w: 800, n: 1 }),
        T("&", 500, c + 20, 56, "Cormorant Garamond", a, { st: "italic", wt: 500 }),
        T(d.b, 500, c + 146, 160, "Parisienne", i, { w: 800, n: 1 }),
        T(t.panjang, 500, c + 262, 40, "Cormorant Garamond", i, { wt: 700, w: 640 }),
        T(d.tempat, 500, c + 312, 35, "Cormorant Garamond", a, { wt: 500, w: 560 }),
      ];
    },
  };

  /* ============================================================
     T11 Masjid Senja
     ============================================================ */
  function masjid(c, lampu) {
    const kubah = (x, y, r) => P(`M${x - r} ${y}C${x - r * 1.12} ${y - r * 0.8} ${x - r * 0.35} ${y - r * 1.12} ${x} ${y - r * 1.62}C${x + r * 0.35} ${y - r * 1.12} ${x + r * 1.12} ${y - r * 0.8} ${x + r} ${y}Z`, `fill="${c}"`) + L(x, y - r * 1.55, x, y - r * 1.95, `stroke="${c}" stroke-width="4"`) + P(`M${x + 6} ${y - r * 1.95 - 14}a11 11 0 1 0 5 17a9 9 0 1 1-5-17Z`, `fill="${c}"`);
    const menara = (x, h, w) => R(x - w / 2, -h, w, h, `fill="${c}"`) + R(x - w * 0.8, -h * 0.62, w * 1.6, 12, `fill="${c}"`) + R(x - w * 0.8, -h, w * 1.6, 12, `fill="${c}"`) + R(x - w * 0.36, -h - 44, w * 0.72, 46, `fill="${c}"`) + kubah(x, -h - 40, w * 0.52);
    const pintu = (x, w, h) => P(`M${x - w / 2} 0V${-h * 0.6}C${x - w / 2} ${-h * 0.82} ${x - w * 0.16} ${-h * 0.9} ${x} ${-h}C${x + w * 0.16} ${-h * 0.9} ${x + w / 2} ${-h * 0.82} ${x + w / 2} ${-h * 0.6}V0Z`, `fill="${lampu}"`);
    return menara(-330, 420, 38) + menara(330, 420, 38) + menara(-210, 300, 28) + menara(210, 300, 28) + R(-300, -120, 600, 120, `fill="${c}"`) + R(-170, -190, 340, 80, `fill="${c}"`) + kubah(0, -186, 140) + kubah(-215, -118, 58) + kubah(215, -118, 58) +
      pintu(0, 84, 128) + [-240, -180, -120, 120, 180, 240].map((x) => pintu(x, 32, 68)).join("");
  }
  const T11 = {
    id: "T11", susun: "blok", muzik: "campur-malam-berinai", nama: "Masjid Senja", gaya: "Langit senja & siluet masjid", contoh: ["Maryam", "Yusuf"],
    warna: { latar: "#3a2354", gelap: "#1d1233", tinta: "#fff3e2", aksen: "#ffc48a", kertas: "#fff7ee", tintaKertas: "#3a2354", aksenKertas: "#b4562f" },
    fon: { tajuk: "Marcellus", wt: 400, badan: "Marcellus" }, buka: "bulat", zarah: "bintang",
    motif: (c) => P("M8-26a26 26 0 1 0 14 40a21 21 0 1 1-14-40Z", `fill="${c}"`) + G("translate(20 -8)", P(star(5, 9, 4), `fill="${c}"`)),
    seni(H) {
      const r = rng(11);
      let bin = "";
      for (let i = 0; i < 90; i++) bin += C(r() * W, r() * H * 0.45, 0.8 + r() * 2, `opacity="${f(0.3 + r() * 0.7)}"`);
      const kota = (seed, y, c, s) => { const q = rng(seed); let o = `M0 ${H}V${f(y)}`; for (let x = 0; x < W; ) { const w = 26 + q() * 60, h = q() * 70 * s; o += `V${f(y - h)}H${f(Math.min(W, x + w))}`; x += w; } return P(o + `V${H}Z`, `fill="${c}"`); };
      const y = H * 0.9;
      const awan = (x, yy, s, c) => G(at(x, yy, s), P("M-160 0C-130-26-80-18-60-34C-20-60 30-50 50-26C90-34 130-18 160 0Z", `fill="${c}"`));
      return [
        `<defs>${grad("t11a", [[0, "#1b1238"], [0.32, "#4a2a63"], [0.55, "#a4456c"], [0.72, "#ee7a55"], [0.86, "#ffc27a"], [1, "#ffdca0"]])}${rgrad("t11b", [[0, "#fff1c9"], [0.35, "#ffd98f", 0.9], [1, "#ffb066", 0]])}</defs>` + R(0, 0, W, H, 'fill="url(#t11a)"') + `<g fill="#fff">${bin}</g>` + C(500, H * 0.74, 360, 'fill="url(#t11b)"') + C(500, H * 0.74, 150, 'fill="#fff0cc"'),
        G(at(800, H * 0.115, 2.5, -12), P("M8-26a26 26 0 1 0 14 40a21 21 0 1 1-14-40Z", 'fill="#ffe6b5"')) + awan(170, H * 0.6, 1.5, "#c65a6c") + awan(860, H * 0.655, 1.7, "#dd6b5f") + awan(640, H * 0.57, 0.8, "#b34f6e") + kota(5, H * 0.875, "#8c3a5e", 1),
        G(at(500, y, 1.08), masjid("#2a1640", "#ffbf73")) + R(0, y - 2, W, H - y + 4, 'fill="#2a1640"') + [60, 130, 860, 930, 985].map((x, i) => G(at(x, y + 6, 0.9 + (i % 3) * 0.25), P("M-4 0Q0-60-2-120H4Q6-60 5 0Z", 'fill="#2a1640"') + ring(9, () => P("M0 0Q24-26 60-14Q28-34 0-6Z", 'fill="#2a1640"'), 0).replace(/^/, '<g transform="translate(1 -120)">') + "</g>")).join(""),
      ];
    },
    teks(H, d, t) {
      const y = H * 0.17, i = "#fff3e2", g = "#ffc48a";
      return [
        T("WALIMATULURUS", 500, y, 30, "Marcellus", g, { ls: 12 }),
        T(d.a, 500, y + 128, 124, "Marcellus", i, { w: 820, n: 1 }),
        T("dan", 500, y + 190, 40, "Marcellus", g),
        T(d.b, 500, y + 300, 124, "Marcellus", i, { w: 820, n: 1 }),
        T(t.panjang, 500, y + 380, 36, "Marcellus", i, { ls: 1 }),
        T(d.tempat, 500, y + 426, 30, "Marcellus", "#ffe0bd"),
      ];
    },
  };

  /* ============================================================
     T12 Arabesque Zamrud
     ============================================================ */
  function jubinBintang(s, c, sw) {
    // bintang lapan bucu bersilang dengan garis penyambung
    const k = s / 2;
    return ring(2, () => R(-k * 0.5, -k * 0.5, k, k, `fill="none" stroke="${c}" stroke-width="${sw}"`), 0).replace('rotate(180)', 'rotate(45)') + ring(8, () => L(0, -k * 0.707, 0, -k, `stroke="${c}" stroke-width="${sw}"`)) + ring(4, () => P(`M${f(-k * 0.29)} ${-k}L0 ${f(-k * 0.707)}L${f(k * 0.29)} ${-k}`, `fill="none" stroke="${c}" stroke-width="${sw}"`)) + P(star(8, k * 0.38, k * 0.2), `fill="none" stroke="${c}" stroke-width="${sw}"`);
  }
  const T12 = {
    id: "T12", susun: "bingkai", muzik: "klasik-zapin-restu", nama: "Arabesque Zamrud", gaya: "Geometri Islam & gerbang emas", contoh: ["Khadijah", "Umar"],
    warna: { latar: "#0b4d40", gelap: "#06332a", tinta: "#0b4d40", aksen: "#b98d3a", kertas: "#fcf8ec", tintaKertas: "#0b4d40", aksenKertas: "#94691c" },
    fon: { tajuk: "Cormorant Garamond", wt: 700, badan: "Cormorant Garamond" }, buka: "pintu", zarah: "emas",
    motif: (c) => P(star(8, 30, 21), `fill="none" stroke="${c}" stroke-width="2.4"`) + P(star(8, 15, 7), `fill="${c}"`),
    seni(H) {
      const s = 125;
      let j = "";
      const g = "#d2a74f";
      for (let y = 0; y <= H + s; y += s) for (let x = 0; x <= W; x += s) j += `<use href="#t12s" x="${x}" y="${y}"/>`;
      const ger = (i) => { const x = 120 + i, xx = W - x, b = H - 120 - i, y = H * 0.315, p = H * 0.085 + i * 1.25; return `M${x} ${b}V${f(y)}C${x} ${f(y - (y - p) * 0.55)} ${f(x + 190)} ${f(p + (y - p) * 0.28)} 500 ${f(p)}C${f(xx - 190)} ${f(p + (y - p) * 0.28)} ${xx} ${f(y - (y - p) * 0.55)} ${xx} ${f(y)}V${b}Z`; };
      const tang = (x, l, s2) => L(x, 0, x, l, `stroke="${g}" stroke-width="3"`) + G(at(x, l, s2), P("M0-16L10 0H-10ZM-22 0H22L34 22H-34ZM-30 22H30L22 92H-22ZM-28 92H28L12 110H-12ZM0 110L5 128L0 140L-5 128Z", `fill="${g}"`) + P("M-22 28H-4V86H-17ZM4 28H22L17 86H4Z", 'fill="#fff2c4"'));
      return [
        `<defs>${rgrad("t12a", [[0, "#12705d"], [1, "#07382f"]], 'cx=".5" cy=".4" r=".8"')}<g id="t12s">${jubinBintang(s, g, 1.7)}</g></defs>` + R(0, 0, W, H, 'fill="url(#t12a)"') + `<g opacity=".55">${j}</g>`,
        P(ger(0), `fill="#0b4d40" stroke="${g}" stroke-width="7"`) + P(ger(24), `fill="#fcf8ec" stroke="${g}" stroke-width="3"`) + P(ger(42), `fill="none" stroke="${g}" stroke-width="1.4"`),
        tang(64, H * 0.13, 1.1) + tang(W - 64, H * 0.13, 1.1) + G(at(500, H * 0.225, 1.5), T12.motif("#b98d3a")) + [[178, H - 178], [W - 178, H - 178]].map(([x, y]) => G(at(x, y, 0.9), T12.motif("#b98d3a"))).join(""),
      ];
    },
    teks(H, d, t) {
      const c = H * 0.545, i = "#0b4d40", g = "#94691c";
      return [
        T("Majlis Walimatulurus", 500, c - H * 0.145, 42, "Cormorant Garamond", g, { st: "italic", wt: 500, w: 580 }),
        T(d.a, 500, c - 36, 130, "Cormorant Garamond", i, { wt: 700, w: 610, n: 1 }),
        T("&", 500, c + 36, 62, "Cormorant Garamond", g, { st: "italic", wt: 500 }),
        T(d.b, 500, c + 142, 130, "Cormorant Garamond", i, { wt: 700, w: 610, n: 1 }),
        T(t.panjang, 500, c + 142 + H * 0.055, 38, "Cormorant Garamond", i, { wt: 700, w: 610 }),
        T(d.tempat, 500, c + 190 + H * 0.055, 34, "Cormorant Garamond", g, { wt: 500, w: 610 }),
      ];
    },
  };

  /* ============================================================
     T13 Kampung Halaman
     ============================================================ */
  function kelapa(h, c1, c2, lean = 40) {
    const b = `M-9 0C-6 ${-h * 0.4} ${lean * 0.3} ${-h * 0.75} ${lean - 5} ${-h}L${lean + 5} ${-h}C${lean * 0.45 + 8} ${-h * 0.7} 10 ${-h * 0.4} 12 0Z`;
    const pel = (a, l) => { let g = P(`M0 0Q${l * 0.5} ${-l * 0.32} ${l} ${l * 0.16}Q${l * 0.5} ${-l * 0.12} 0 0Z`, `fill="${c2}"`); for (let i = 1; i < 11; i++) { const k = i / 11, x = l * k, y = -l * 0.3 * k * (1 - k) * 2 + l * 0.16 * k * k; g += P(`M${f(x)} ${f(y)}Q${f(x + 4)} ${f(y + l * 0.13)} ${f(x + 14)} ${f(y + l * (0.27 - k * 0.12))}`, `stroke="${c2}" stroke-width="4.5" fill="none" stroke-linecap="round"`); } return G(`rotate(${a})`, g); };
    return P(b, `fill="${c1}"`) + G(`translate(${lean} ${-h})`, pel(-58, 100) + pel(-22, 125) + pel(18, 118) + G("scale(-1 1)", pel(-50, 104) + pel(-14, 126) + pel(26, 112)) + C(-7, 8, 9, 'fill="#8b5a2b"') + C(8, 11, 9, 'fill="#74481f"'));
  }
  function rumahKampung() {
    const k = "#8a5530", g = "#6b3f22";
    return P("M-170-70H150V-8H138V-70M-158-70V0H-146V-70M-60-70V0H-48V-70M40-70V0H52V-70", `fill="${g}"`) + R(-180, -84, 350, 16, `fill="${g}"`) + R(-168, -178, 324, 96, `fill="${k}"`) +
      Array.from({ length: 20 }, (_, i) => L(-160 + i * 16, -178, -160 + i * 16, -84, 'stroke="#6b3f22" stroke-width="1.6" opacity=".6"')).join("") +
      P("M-206-168L-150-262H138L194-168Z", 'fill="#b5492c"') + P("M-150-262L-120-318H108L138-262Z", 'fill="#9c3a22"') + P("M-120-318L-132-336M108-318L120-336", 'stroke="#6b3f22" stroke-width="8" stroke-linecap="round"') + Array.from({ length: 5 }, (_, i) => L(-190 + i * 9, -186 - i * 17, 178 - i * 9, -186 - i * 17, 'stroke="#8e3520" stroke-width="2"')).join("") +
      [-128, 78].map((x) => R(x, -156, 52, 62, 'fill="#fbe3a4"') + R(x - 14, -156, 12, 62, 'fill="#3f7a5a"') + R(x + 54, -156, 12, 62, 'fill="#3f7a5a"') + L(x + 26, -156, x + 26, -94, `stroke="${g}" stroke-width="3"`)).join("") + R(-34, -162, 60, 78, 'fill="#4a2a16"') +
      P("M-38-82H30L48 0H-56Z", 'fill="#a36a3e"') + [0, 1, 2, 3].map((i) => L(-42 - i * 4.4, -62 + i * 20, 34 + i * 4.4, -62 + i * 20, `stroke="${g}" stroke-width="4"`)).join("");
  }
  const T13 = {
    id: "T13", susun: "bersih", muzik: "klasik-joget-seri", nama: "Kampung Halaman", gaya: "Sawah padi, nyiur & rumah kayu", contoh: ["Suria", "Haikal"],
    warna: { latar: "#dff0ea", gelap: "#1f5a45", tinta: "#1c4a3a", aksen: "#b5492c", kertas: "#fbfaf0", tintaKertas: "#1c4a3a", aksenKertas: "#b5492c" },
    fon: { tajuk: "Playfair Display", wt: 500, badan: "Playfair Display" }, buka: "angkat", zarah: "burung",
    motif: (c) => ring(3, (i) => P(leaf(34, 9), `fill="${c}"`) , -34).replace(/rotate\(86\)/, "rotate(0)").replace(/rotate\(206\)/, "rotate(34)") + L(0, 0, 0, 12, `stroke="${c}" stroke-width="2.4"`),
    seni(H) {
      const y = H * 0.7;
      const bukit = (yy, a, c, ph) => { let p = `M0 ${H}V${f(yy)}`; for (let x = 0; x <= W; x += 50) p += `L${x} ${f(yy - a * (0.5 + 0.5 * Math.sin(x / 130 + ph)) - a * 0.4 * Math.sin(x / 61 + ph * 2))}`; return P(p + `V${H}Z`, `fill="${c}"`); };
      let bendang = "";
      const cols = ["#a9cf6a", "#8fbf57", "#7bb04b", "#69a043", "#588f3b", "#4a7f34"];
      const y0 = y + H * 0.035;
      for (let i = 0; i < 6; i++) {
        const k = i / 6, yy = y0 + (H - y0) * Math.pow(k, 1.35);
        bendang += P(`M0 ${f(yy)}Q300 ${f(yy - 26 + i * 8)} 560 ${f(yy + 6)}T${W} ${f(yy - 10)}V${H}H0Z`, `fill="${cols[i]}"`) + P(`M0 ${f(yy)}Q300 ${f(yy - 26 + i * 8)} 560 ${f(yy + 6)}T${W} ${f(yy - 10)}`, 'fill="none" stroke="#e8f3bf" stroke-width="5" opacity=".75"');
      }
      const r = rng(13);
      let padi = "";
      for (let i = 0; i < 72; i++) { const x = (i / 72) * W + r() * 14, h = 90 + r() * 80; padi += G(at(x, H + 8, 1, (r() - 0.5) * 26), P(`M0 0Q4 ${-h * 0.6} ${10 + r() * 16} ${-h}`, `stroke="${["#3f7030", "#55883a", "#c9a53f"][i % 3]}" stroke-width="5" fill="none" stroke-linecap="round"`) + (i % 3 === 2 ? Array.from({ length: 5 }, (_, k) => `<ellipse cx="${f(10 + k * 3)}" cy="${f(-h + k * 10)}" rx="4" ry="7" fill="#e0b84a"/>`).join("") : "")); }
      const awan = (x, yy, s) => G(at(x, yy, s), P("M-90 0A34 34 0 0 1-60-40A50 50 0 0 1 30-56A40 40 0 0 1 84-10A20 20 0 0 1 90 0Z", 'fill="#fff" opacity=".85"'));
      return [
        `<defs>${grad("t13a", [[0, "#bfe3e6"], [0.4, "#e9f5e6"], [0.7, "#fff1cf"]])}</defs>` + R(0, 0, W, H, 'fill="url(#t13a)"') + C(770, H * 0.5, 74, 'fill="#ffd97a"') + C(770, H * 0.5, 120, 'fill="#ffd97a" opacity=".3"') + awan(150, H * 0.08, 1) + awan(860, H * 0.05, 1.3) + awan(930, H * 0.43, 0.8) + bukit(y - H * 0.055, 100, "#a8d0c6", 0.4) + bukit(y - H * 0.02, 74, "#7fb8a5", 2.1),
        bukit(y + H * 0.02, 34, "#4f957a", 4) + G(at(80, y + H * 0.05, 1.5), kelapa(250, "#7b5a3a", "#2f7a4d", 46)) + G(at(905, y + H * 0.045, 1.3), kelapa(270, "#7b5a3a", "#3a8857", -50)) + G(at(790, y + H * 0.045, 0.95), kelapa(230, "#8b6947", "#2f7a4d", 30)) + G(at(430, y + H * 0.052, 1.12), rumahKampung()),
        bendang + padi,
      ];
    },
    teks(H, d, t) {
      const y = H * 0.135, i = "#1c4a3a", r = "#b5492c";
      return [
        T("Jemput datang ke kenduri kami", 500, y, 38, "Playfair Display", r, { st: "italic", wt: 500 }),
        T(d.a, 500, y + 124, 122, "Playfair Display", i, { wt: 500, w: 820, n: 1 }),
        T("&", 500, y + 184, 50, "Playfair Display", r, { st: "italic", wt: 500 }),
        T(d.b, 500, y + 292, 122, "Playfair Display", i, { wt: 500, w: 820, n: 1 }),
        T(t.panjang, 500, y + 364, 36, "Playfair Display", i, { wt: 500 }),
        T(d.tempat, 500, y + 410, 30, "Playfair Display", r, { wt: 500, w: 560 }),
      ];
    },
  };

  /* ============================================================
     T14 Pantai Timur
     ============================================================ */
  const T14 = {
    id: "T14", susun: "bersih", muzik: "campur-riang-kenduri", nama: "Pantai Timur", gaya: "Matahari terbenam & ombak", contoh: ["Dania", "Rayyan"],
    warna: { latar: "#fbd9bd", gelap: "#0f5560", tinta: "#0f4751", aksen: "#d8583c", kertas: "#fff8ef", tintaKertas: "#0f4751", aksenKertas: "#c94f33" },
    fon: { tajuk: "Sacramento", wt: 400, badan: "Josefin Sans" }, buka: "angkat", zarah: "burung",
    motif: (c) => P("M-44 0Q-33-16-22 0T0 0T22 0T44 0", `fill="none" stroke="${c}" stroke-width="3.4" stroke-linecap="round"`) + P("M-30 13Q-22 3-14 13T2 13T18 13T34 13", `fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"`),
    seni(H) {
      const y = H * 0.72, q0 = Math.max(130, Math.min(250, H * 0.455 - 520));
      const ombak = (yy, a, c, ph, buih) => { let p = ""; for (let x = -100; x <= 1100; x += 100) p += `${x === -100 ? "M" : "T"}${x} ${f(yy + (x === -100 ? 0 : 0))}`; const q = `M-100 ${f(yy)}` + Array.from({ length: 6 }, (_, i) => `q50 ${-a} 100 0t100 0`).join(""); return G(`translate(${ph} 0)`, P(q + `V${H + 60}H-100Z`, `fill="${c}"`) + (buih ? P(q, 'fill="none" stroke="#fff8ea" stroke-width="7" opacity=".9"') : "")); };
      let jalur = "";
      for (let i = 0; i < 7; i++) jalur += R(500 - (190 - i * 24) * (q0 / 250), y + 14 + i * 22, (380 - i * 48) * (q0 / 250), 9, 'fill="#ffe0a8" rx="4.5"');
      const daunP = (s) => { let g = P("M0 0Q210 40 420 250", 'fill="none" stroke="#0f5560" stroke-width="9" stroke-linecap="round"'); for (let i = 1; i < 17; i++) { const k = i / 17, x = 420 * k * (1 + 0) , yy = 80 * k * (1 - k) + 250 * k * k; const l = 170 * Math.sin(Math.PI * (0.18 + k * 0.8)) + 24; g += G(at(x, yy, 1, 90 + 62 + k * 34), P(leaf(l, 13), 'fill="#0f5560"')) + G(at(x, yy, 1, 28 + k * 34), P(leaf(l, 13), 'fill="#17707a"')); } return g; };
      return [
        `<defs>${grad("t14a", [[0, "#f6b69a"], [0.35, "#fbd3b0"], [0.64, "#ffe9c0"]])}</defs>` + R(0, 0, W, H, 'fill="url(#t14a)"') + C(500, y, q0, 'fill="#f58b5a"') + C(500, y, q0 * 0.84, 'fill="#ef6f4a"') + [0, 1, 2, 3].map((i) => { const v = (24 + i * 38) * (q0 / 250), q = Math.sqrt(q0 * q0 - v * v) - 1; return R(500 - q, y - v, q * 2, (13 - i * 3) * (q0 / 250), 'fill="#fbdfba"'); }).join(""),
        R(0, y, W, H - y, 'fill="#2b8c93"') + jalur + ombak(y + H * 0.05, 26, "#237f89", 0, 0) + G(at(810, y + 16, 0.8), P("M-120 0Q0 46 130-10Q100 40 60 44H-60Q-104 40-120 0Z", 'fill="#0f4751"') + L(0, 24, 0, -150, 'stroke="#0f4751" stroke-width="6"') + P("M6-146Q110-70 84 0H6Z", 'fill="#fff3dc"') + P("M-6-130Q-70-60-64 0H-6Z", 'fill="#d8583c"')),
        ombak(y + H * 0.1, 34, "#1a6b76", -40, 1) + ombak(y + H * 0.15, 36, "#14596a", 0, 0) + ombak(y + H * 0.185, 30, "#f3d3a2", -30, 1) + ombak(y + H * 0.225, 16, "#ecc48d", -70, 0) + G(at(-30, -30, 1.05, 6), daunP()) + G(at(-40, 40, 0.8, 44), daunP()) + G(`translate(${W + 30} -40) scale(-.92 .92) rotate(14)`, daunP()) +
          G(at(150, H - 52, 1, -18), P(star(5, 46, 20), 'fill="#d8583c" stroke="#d8583c" stroke-width="14" stroke-linejoin="round"')) + G(at(800, H - 70, 1.1, 20), ring(7, () => P("M0 24L-9-30Q0-44 9-30Z", 'fill="#fff3dc" stroke="#e0a77e" stroke-width="2"'), -51).replace(/rotate\((-?[\d.]+)\)/g, (m, a) => `rotate(${f((+a + 51) / 51.43 * 20 - 60)})`)),
      ];
    },
    teks(H, d, t) {
      const y = H * 0.265, i = "#0f4751", r = "#b8432b";
      return [
        T("MAJLIS PERKAHWINAN", 500, y, 27, "Josefin Sans", r, { wt: 600, ls: 10 }),
        T(d.a, 500, y + 138, 176, "Sacramento", i, { w: 820, n: 1 }),
        T("&", 500, y + 192, 62, "Sacramento", r),
        T(d.b, 500, y + 312, 176, "Sacramento", i, { w: 820, n: 1 }),
        T(t.titik, 500, y + 428, 38, "Josefin Sans", i, { wt: 600, ls: 5 }),
        T(d.tempat, 500, y + 474, 29, "Josefin Sans", i, { wt: 400 }),
      ];
    },
  };

  /* ============================================================
     T15 Wau Bulan
     ============================================================ */
  function wau() {
    const m = "#a81f2b", h = "#1d1a1c", e = "#d99a2b", k = "#fbeed0";
    const sayap = "M0-70C-120-190-330-200-430-90C-330-96-300-20-200 26C-120 62-50 40 0 10C50 40 120 62 200 26C300-20 330-96 430-90C330-200 120-190 0-70Z";
    const sulur = P("M40-30C110-120 230-140 330-116C250-108 210-60 150-40C190-30 220-50 240-70M60-10C110 20 170 10 200-10", `fill="none" stroke="${e}" stroke-width="7" stroke-linecap="round"`) + [[110, -76, 24], [190, -104, 20], [262, -112, 15], [150, -8, 18], [320, -114, 10]].map(([x, y, r]) => G(at(x, y, r / 26), ring(6, () => P(petal(26, 10), `fill="${k}"`)) + C(0, 0, 7, `fill="${e}"`))).join("") + [[82, -40, 40], [150, -66, 100], [224, -80, 60], [208, -132, 10], [120, -118, -30], [290, -90, 110]].map(([x, y, a]) => G(at(x, y, 1, a), P(leaf(40, 12), `fill="${e}"`))).join("");
    return P("M-6-330H6V500H-6Z", `fill="${h}"`) + P("M0-330C-190-330-260-240-300-226C-230-216-120-290 0-292C120-290 230-216 300-226C260-240 190-330 0-330Z", `fill="${m}" stroke="${e}" stroke-width="6"`) + [-1, 1].map((s) => P(`M${s * 300}-226q${s * 16} 50 0 92q${s * -14}-46 0-92Z`, `fill="${e}"`)).join("") +
      P(sayap, `fill="${h}" stroke="${e}" stroke-width="8"`) + sulur + G("scale(-1 1)", sulur) +
      C(0, -34, 62, `fill="${m}" stroke="${e}" stroke-width="7"`) + ring(12, () => P(petal(48, 11), `fill="${k}"`), 0).replace(/^/, '<g transform="translate(0 -34)">') + C(0, 0, 13, `fill="${e}"`) + "</g>" +
      P("M0 56L-46 150L0 236L46 150Z", `fill="${m}" stroke="${e}" stroke-width="6"`) + G("translate(0 148)", ring(8, () => P(petal(34, 9), `fill="${k}"`)) + C(0, 0, 8, `fill="${e}"`)) +
      P("M-262 214C-300 420-130 486 0 486C130 486 300 420 262 214C222 300 120 330 46 318L0 262L-46 318C-120 330-222 300-262 214Z", `fill="${h}" stroke="${e}" stroke-width="8"`) + C(0, 398, 44, `fill="${m}" stroke="${e}" stroke-width="5"`) + G("translate(0 398)", P(star(8, 30, 14), `fill="${k}"`)) + [-1, 1].map((s) => G(`translate(${s * 122} 386)`, ring(6, () => P(petal(34, 12), `fill="${e}"`)) + C(0, 0, 8, `fill="${k}"`)) + G(at(s * 200, 346, 1, s * 38), P(leaf(54, 14), `fill="${e}"`)) + G(at(s * 196, 366, 1, s * 100), P(leaf(34, 11), `fill="${k}"`))).join("");
  }
  const T15 = {
    id: "T15", susun: "bingkai", muzik: "klasik-zapin-restu", nama: "Wau Bulan", gaya: "Warisan Kelantan & awan larat", contoh: ["Wani", "Azlan"],
    warna: { latar: "#f8e9c9", gelap: "#1d1a1c", tinta: "#1d1a1c", aksen: "#a81f2b", kertas: "#fdf6e4", tintaKertas: "#1d1a1c", aksenKertas: "#a81f2b" },
    fon: { tajuk: "Yeseva One", wt: 400, badan: "Marcellus" }, buka: "bulat", zarah: "emas",
    motif: (c) => P("M0-12C-14-26-40-26-50-12C-38-12-34-2-22 4C-12 8-4 6 0 2C4 6 12 8 22 4C34-2 38-12 50-12C40-26 14-26 0-12Z", `fill="${c}"`) + P("M0 6L-6 16L0 26L6 16Z", `fill="${c}"`),
    seni(H) {
      const awan = (c) => P("M-150 0C-150-40-100-44-90-20C-90-70-20-84-6-40C10-80 80-74 78-24C100-50 150-34 150 0", `fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"`) + P("M-118 0C-118-20-92-20-94-2M-52 0C-60-36-18-40-22-10M28 0C20-38 60-40 54-8M104 0C100-20 128-20 126 0", `fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"`);
      const cy = H * 0.265;
      return [
        `<defs>${rgrad("t15a", [[0, "#fff6df"], [1, "#f0d9a8"]], 'cx=".5" cy=".32" r=".8"')}</defs>` + R(0, 0, W, H, 'fill="url(#t15a)"') + C(500, cy, 330, 'fill="#eec46a" opacity=".55"') + C(500, cy, 370, 'fill="none" stroke="#d99a2b" stroke-width="3" stroke-dasharray="4 14" stroke-linecap="round"'),
        G(at(150, H * 0.075, 0.9), awan("#d99a2b")) + G(at(860, H * 0.12, 1.05), awan("#d99a2b")) + G(at(120, H * 0.5, 0.8), awan("#e2b45a")) + G(at(890, H * 0.485, 0.7), awan("#e2b45a")),
        P(`M500 ${f(cy + 30)}C520 ${f(H * 0.7)} 300 ${f(H * 0.86)} 380 ${H + 20}`, 'fill="none" stroke="#1d1a1c" stroke-width="2.5" opacity=".0"') + G(at(500, cy, Math.min(1, H / 2000), -9), wau()) + Array.from({ length: 13 }, (_, i) => G(at(i * 84, H + 4, 1), P("M-42 0V-34Q-20-40 0-86Q20-40 42-34V0Z", `fill="${i % 2 ? "#a81f2b" : "#1d1a1c"}"`) + G("translate(0 -34) scale(.5)", ring(6, () => P(petal(26, 10), 'fill="#f0c25e"'))))).join(""),
      ];
    },
    teks(H, d, t) {
      const y = H * 0.565, i = "#1d1a1c", r = "#a81f2b";
      return [
        T("Walimatulurus", 500, y, 40, "Marcellus", r, { ls: 4 }),
        T(d.a, 500, y + 112, 116, "Yeseva One", i, { w: 820, n: 1 }),
        T("&", 500, y + 164, 46, "Yeseva One", r),
        T(d.b, 500, y + 262, 116, "Yeseva One", i, { w: 820, n: 1 }),
        T(t.panjang, 500, y + 330, 36, "Marcellus", i),
        T(d.tempat, 500, y + 376, 30, "Marcellus", r),
      ];
    },
  };

  /* ============================================================
     T16 Editorial Hitam Putih
     ============================================================ */
  const T16 = {
    id: "T16", susun: "kiri", muzik: "terkini-lembayung", nama: "Editorial", gaya: "Hitam putih & tipografi majalah", contoh: ["Inara", "Luqman"],
    warna: { latar: "#f4f3f0", gelap: "#111111", tinta: "#111111", aksen: "#7a7a76", kertas: "#ffffff", tintaKertas: "#111111", aksenKertas: "#66665f" },
    fon: { tajuk: "Bodoni Moda", wt: 400, badan: "Jost" }, buka: "potong", zarah: "",
    motif: (c) => L(-60, 0, 60, 0, `stroke="${c}" stroke-width="1.6"`),
    seni(H) {
      return [
        R(0, 0, W, H, 'fill="#f4f3f0"') + R(0, H * 0.62, W, H * 0.38, 'fill="#111"'),
        L(70, 120, 930, 120, 'stroke="#111" stroke-width="2"') + L(70, H * 0.62 - 60, 930, H * 0.62 - 60, 'stroke="#111" stroke-width="2"') + C(720, H * 0.62, 170, 'fill="none" stroke="#111" stroke-width="2"') + `<clipPath id="t16c"><rect x="0" y="${f(H * 0.62)}" width="1000" height="400"/></clipPath>` + C(720, H * 0.62, 170, 'fill="none" stroke="#f4f3f0" stroke-width="2" clip-path="url(#t16c)"') + C(810, H * 0.62, 170, 'fill="none" stroke="#111" stroke-width="2"') + C(810, H * 0.62, 170, 'fill="none" stroke="#f4f3f0" stroke-width="2" clip-path="url(#t16c)"'),
      ];
    },
    teks(H, d, t) {
      const k = "#111", w = "#f4f3f0", o = { a: "start" };
      const y = H * 0.3;
      return [
        T("JEMPUTAN", 70, 92, 26, "Jost", k, { ...o, wt: 500, ls: 6 }),
        T("Isu " + t.titik, 930, 92, 26, "Jost", k, { a: "end", wt: 400, ls: 2 }),
        T(d.a, 56, y, 212, "Bodoni Moda", k, { ...o, w: 880, n: 1, ls: -4 }),
        T("dan", 72, y + 72, 66, "Bodoni Moda", k, { ...o, st: "italic" }),
        T(d.b, 944, y + 262, 212, "Bodoni Moda", k, { a: "end", w: 880, n: 1, ls: -4 }),
        T(t.hari2, 66, H * 0.62 + 240, 230, "Bodoni Moda", w, { ...o, w: 330 }),
        T(t.bulan + " " + t.tahun, 72, H * 0.62 + 310, 50, "Bodoni Moda", w, { ...o, st: "italic", w: 440 }),
        T(t.namaHari + " · " + d.masa, 930, H * 0.62 + 262, 28, "Jost", w, { a: "end", wt: 400, w: 440 }),
        T(d.tempat, 930, H * 0.62 + 306, 28, "Jost", w, { a: "end", wt: 500, w: 440 }),
      ];
    },
  };

  /* ============================================================
     T17 Pawagam 60-an
     ============================================================ */
  const T17 = {
    id: "T17", susun: "bingkai", muzik: "kahwin-bridal-chorus", nama: "Pawagam 60-an", gaya: "Poster filem klasik & lampu neon", contoh: ["Saloma", "Ramli"].map((n, i) => ["Salmah", "Jamal"][i]),
    warna: { latar: "#f2dfb3", gelap: "#13343b", tinta: "#13343b", aksen: "#c8372d", kertas: "#fbf1d8", tintaKertas: "#13343b", aksenKertas: "#c8372d" },
    fon: { tajuk: "Limelight", wt: 400, badan: "Josefin Sans" }, buka: "langsir", zarah: "konfeti", warnaZarah: ["#c8372d", "#e9a52f", "#1f7a78"],
    motif: (c) => P(star(5, 26, 11), `fill="${c}"`) + L(-70, 0, -34, 0, `stroke="${c}" stroke-width="3"`) + L(34, 0, 70, 0, `stroke="${c}" stroke-width="3"`),
    seni(H) {
      const cy = H * 0.41;
      let sinar = "";
      for (let i = 0; i < 24; i++) { const a = (i * 15 * Math.PI) / 180, b = ((i * 15 + 7.5) * Math.PI) / 180, q = 2400; sinar += P(`M500 ${f(cy)}L${f(500 + q * Math.cos(a))} ${f(cy + q * Math.sin(a))}L${f(500 + q * Math.cos(b))} ${f(cy + q * Math.sin(b))}Z`, 'fill="#e9a52f" opacity=".55"'); }
      const filem = (x) => R(x, 0, 62, H, 'fill="#13343b"') + Array.from({ length: Math.ceil(H / 44) }, (_, i) => R(x + 17, 10 + i * 44, 28, 24, 'fill="#f2dfb3" rx="5"')).join("");
      const mx = 130, my = cy - H * 0.135, mw = 740, mh = H * 0.27;
      let mentol = "";
      const n1 = 17, n2 = Math.round(mh / 46);
      for (let i = 0; i <= n1; i++) mentol += C(mx + (i * mw) / n1, my, 11) + C(mx + (i * mw) / n1, my + mh, 11);
      for (let i = 1; i < n2; i++) mentol += C(mx, my + (i * mh) / n2, 11) + C(mx + mw, my + (i * mh) / n2, 11);
      const gelendong = G(at(270, H * 0.8, 1.05), C(0, 0, 118, 'fill="#13343b"') + ring(5, () => C(0, -66, 29, 'fill="#f2dfb3"')) + C(0, 0, 17, 'fill="#c8372d"') + C(0, 0, 108, 'fill="none" stroke="#f2dfb3" stroke-width="3"'));
      return [
        R(0, 0, W, H, 'fill="#f2dfb3"') + sinar + C(500, cy, 430, 'fill="#1f7a78" opacity=".16"'),
        filem(0) + filem(W - 62) + gelendong + P(`M270 ${f(H * 0.8 + 122)}C420 ${f(H * 0.8 + 150)} 520 ${f(H * 0.8 + 60)} 900 ${f(H * 0.8 + 118)}V${f(H * 0.8 + 160)}C560 ${f(H * 0.8 + 104)} 430 ${f(H * 0.8 + 196)} 270 ${f(H * 0.8 + 122)}Z`, 'fill="#13343b"'),
        R(mx - 26, my - 26, mw + 52, mh + 52, 'fill="#c8372d" rx="16"') + R(mx + 24, my + 24, mw - 48, mh - 48, 'fill="#13343b" rx="6"') + `<g fill="#ffe59a">${mentol}</g>` + P(`M330 ${f(my - 26)}L390 ${f(my - 100)}H610L670 ${f(my - 26)}Z`, 'fill="#1f7a78"') + G(at(500, my - 62, 0.9), P(star(5, 26, 11), 'fill="#ffe59a"')) + G(at(420, my - 56, 0.55), P(star(5, 26, 11), 'fill="#ffe59a"')) + G(at(580, my - 56, 0.55), P(star(5, 26, 11), 'fill="#ffe59a"')),
      ];
    },
    teks(H, d, t) {
      const cy = H * 0.41, i = "#13343b", r = "#c8372d", y = "#ffe59a";
      return [
        T("MUNIR INVITE PERSEMBAHKAN", 500, H * 0.095, 26, "Josefin Sans", i, { wt: 600, ls: 7, w: 760 }),
        T("Kisah Cinta Kami", 500, H * 0.095 + 74, 66, "Limelight", r, { w: 780 }),
        T(d.a, 500, cy - 34, 112, "Limelight", y, { w: 640, n: 1 }),
        T("&", 500, cy + 24, 46, "Limelight", "#f2dfb3"),
        T(d.b, 500, cy + 122, 112, "Limelight", y, { w: 640, n: 1 }),
        T("TAYANGAN PERDANA", 500, H * 0.41 + H * 0.135 + 88, 30, "Josefin Sans", r, { wt: 600, ls: 8 }),
        T(t.panjang, 500, H * 0.41 + H * 0.135 + 146, 48, "Limelight", i, { w: 780 }),
        T(d.tempat, 920, H * 0.8 - 20, 34, "Josefin Sans", i, { a: "end", wt: 600, w: 480 }),
        T(d.masa, 920, H * 0.8 + 26, 30, "Josefin Sans", r, { a: "end", wt: 600, w: 480 }),
      ];
    },
  };

  /* ============================================================
     T18 Pas Penerbangan
     ============================================================ */
  const kapal = (c) => P("M0-60C8-60 11-44 11-28L62 10V24L11 8V38L26 52V62L0 54L-26 62V52L-11 38V8L-62 24V10L-11-28C-11-44-8-60 0-60Z", `fill="${c}"`);
  const T18 = {
    id: "T18", susun: "kiri", muzik: "campur-riang-kenduri", nama: "Pas Penerbangan", gaya: "Tiket kembara untuk kaki jalan", contoh: ["Mira", "Syafiq"],
    warna: { latar: "#cfe6f2", gelap: "#123a5e", tinta: "#123a5e", aksen: "#ef6c3b", kertas: "#ffffff", tintaKertas: "#123a5e", aksenKertas: "#d9572a" },
    fon: { tajuk: "Jost", wt: 700, badan: "Jost" }, buka: "potong", zarah: "awan",
    motif: (c) => G("rotate(90) scale(.5)", kapal(c)) + P("M-90 0H-40", `stroke="${c}" stroke-width="2.6" stroke-dasharray="7 7"`),
    seni(H) {
      const x = 80, w = 840, y = H / 2 - 560, h = 1120, pot = y + 770;
      const kad = `M${x + 34} ${y}H${x + w - 34}Q${x + w} ${y} ${x + w} ${y + 34}V${pot - 28}A28 28 0 0 0 ${x + w} ${pot + 28}V${y + h - 34}Q${x + w} ${y + h} ${x + w - 34} ${y + h}H${x + 34}Q${x} ${y + h} ${x} ${y + h - 34}V${pot + 28}A28 28 0 0 0 ${x} ${pot - 28}V${y + 34}Q${x} ${y} ${x + 34} ${y}Z`;
      const r = rng(18);
      let kod = "", bx = 150;
      while (bx < 850) { const b = 3 + ((r() * 4) | 0) * 3; kod += R(bx, y + 960, Math.min(b, 850 - bx), 96, 'fill="#123a5e"'); bx += b + 4 + ((r() * 3) | 0) * 3; }
      const awan = (ax, ay, s, o) => G(at(ax, ay, s), P("M-90 0A34 34 0 0 1-60-40A50 50 0 0 1 30-56A40 40 0 0 1 84-10A20 20 0 0 1 90 0Z", `fill="#fff" opacity="${o}"`));
      return [
        `<defs>${grad("t18a", [[0, "#8fc3e0"], [0.6, "#d6ebf5"], [1, "#fbe3d2"]])}</defs>` + R(0, 0, W, H, 'fill="url(#t18a)"') + awan(150, H * 0.06, 1.9, 0.8) + awan(860, H * 0.12, 1.5, 0.7) + awan(110, H * 0.93, 1.7, 0.85) + awan(820, H * 0.965, 2.4, 0.9),
        P(kad, 'fill="#0d2c48" opacity=".16" transform="translate(0 16)"') + P(kad, 'fill="#fffefb"') + P(`M${x} ${y + 128}V${y + 34}Q${x} ${y} ${x + 34} ${y}H${x + w - 34}Q${x + w} ${y} ${x + w} ${y + 34}V${y + 128}Z`, 'fill="#123a5e"') + L(x + 44, pot, x + w - 44, pot, 'stroke="#123a5e" stroke-width="3.5" stroke-dasharray="4 14" stroke-linecap="round"') + kod + R(130, y + 590, 740, 2, 'fill="#cfdbe4"') + P(`M300 ${y + 300}Q500 ${y + 215} 700 ${y + 300}`, 'fill="none" stroke="#9db7ca" stroke-width="3.5" stroke-dasharray="2 12" stroke-linecap="round"'),
        G(at(500, y + 258, 0.62, 90), kapal("#ef6c3b")),
      ];
    },
    teks(H, d, t) {
      const y = H / 2 - 560, k = "#123a5e", g = "#5c7a92", o = "#d9572a", l = (s, x, yy, a = "start") => T(s, x, yy, 21, "Jost", g, { a, wt: 500, ls: 3, w: 330 });
      const kod3 = (s) => s.replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase();
      return [
        T("PAS MASUK MAJLIS", 130, y + 80, 34, "Jost", "#fff", { a: "start", wt: 700, ls: 4, w: 480 }),
        T("KELAS PERTAMA", 870, y + 78, 24, "Jost", "#ffd4a8", { a: "end", wt: 500, ls: 3, w: 260 }),
        T(kod3(d.a), 130, y + 330, 112, "Space Mono", k, { a: "start", wt: 700, w: 240 }),
        T(kod3(d.b), 870, y + 330, 112, "Space Mono", k, { a: "end", wt: 700, w: 240 }),
        l("PENUMPANG", 130, y + 410),
        T(d.a + " & " + d.b, 130, y + 486, 74, "Jost", k, { a: "start", wt: 700, w: 740, n: 1 }),
        T("Destinasi: selamanya", 130, y + 544, 32, "Jost", o, { a: "start", wt: 500 }),
        l("TARIKH", 130, y + 640), T(t.pendek, 130, y + 690, 42, "Space Mono", k, { a: "start", wt: 700, w: 340 }),
        l("BERLEPAS", 520, y + 640), T(d.masa.split(/\s*[–-]\s*/)[0], 520, y + 690, 42, "Space Mono", k, { a: "start", wt: 700, w: 350 }),
        l("PINTU", 130, y + 846), T(d.tempat, 130, y + 900, 44, "Jost", k, { a: "start", wt: 700, w: 740 }),
      ];
    },
  };

  /* ============================================================
     T19 Jubin Peranakan
     ============================================================ */
  function jubin(v) {
    const k = [["#f4a9b0", "#1f8a86", "#fbe6b0", "#c33c54"], ["#8ed0c4", "#c33c54", "#fff4d6", "#f0a93b"], ["#f6cf73", "#2d6f8f", "#fff4e4", "#d4526a"]][v];
    return R(0, 0, 100, 100, `fill="${k[2]}"`) + [[0, 0], [100, 0], [0, 100], [100, 100]].map(([x, y]) => C(x, y, 34, `fill="${k[1]}"`) + C(x, y, 25, `fill="${k[2]}"`) + C(x, y, 16, `fill="${k[3]}"`)).join("") + G("translate(50 50)", ring(4, () => P(leaf(46, 17), `fill="${k[1]}"`), 45) + ring(8, () => P(petal(34, 14), `fill="${k[0]}" stroke="${k[3]}" stroke-width="1.6"`)) + ring(8, () => P(petal(19, 7), `fill="${k[3]}"`), 22.5) + C(0, 0, 7, `fill="${k[2]}"`)) + R(0.6, 0.6, 98.8, 98.8, 'fill="none" stroke="#fffaf0" stroke-width="2.4"') + P("M4 96V4H96", 'fill="none" stroke="#fff" stroke-width="2" opacity=".6"');
  }
  const T19 = {
    id: "T19", susun: "bingkai", muzik: "terkini-janji-kita", nama: "Jubin Peranakan", gaya: "Warna-warni jubin Melaka", contoh: ["Laila", "Hafiz"],
    warna: { latar: "#fff7e6", gelap: "#1f6e6b", tinta: "#1a5f5c", aksen: "#c33c54", kertas: "#fffaf0", tintaKertas: "#1a5f5c", aksenKertas: "#c33c54" },
    fon: { tajuk: "DM Serif Display", wt: 400, badan: "Josefin Sans" }, buka: "jubin", zarah: "konfeti", warnaZarah: ["#f4a9b0", "#8ed0c4", "#f6cf73", "#c33c54"],
    motif: (c) => ring(8, () => P(petal(28, 9), `fill="none" stroke="${c}" stroke-width="2"`)) + C(0, 0, 5, `fill="${c}"`),
    seni(H) {
      const s = 125, off = (H % s) / 2 - s;
      let j = "";
      for (let r = 0, y = off; y < H; y += s, r++) for (let c = 0; c < 8; c++) j += `<use href="#t19${(r + c) % 3}" transform="translate(${c * s} ${f(y)}) scale(1.25)"/>`;
      const px = 125, py = off + s * Math.round((H * 0.14 - off) / s), ph = H - 2 * py;
      const kar = (i) => { const x = px + i, y = py + i, w = 750 - 2 * i, h = ph - 2 * i, k = 90; return `M${x + k} ${y}H${x + w / 2 - 70}Q500 ${y - 0} 500 ${y - 44 + i}Q500 ${y} ${x + w / 2 + 70} ${y}H${x + w - k}A${k} ${k} 0 0 0 ${x + w} ${y + k}V${y + h - k}A${k} ${k} 0 0 0 ${x + w - k} ${y + h}H${x + w / 2 + 70}Q500 ${y + h} 500 ${y + h + 44 - i}Q500 ${y + h} ${x + w / 2 - 70} ${y + h}H${x + k}A${k} ${k} 0 0 0 ${x} ${y + h - k}V${y + k}A${k} ${k} 0 0 0 ${x + k} ${y}Z`; };
      return [
        `<defs>${[0, 1, 2].map((v) => `<g id="t19${v}">${jubin(v)}</g>`).join("")}</defs>` + R(0, 0, W, H, 'fill="#fff7e6"') + j,
        P(kar(0), 'fill="#fff7e6" stroke="#1f8a86" stroke-width="12"') + P(kar(22), 'fill="none" stroke="#c33c54" stroke-width="4"') + P(kar(34), 'fill="none" stroke="#f0a93b" stroke-width="2"') +
          G(at(500, py + 130, 1), ring(8, () => P(petal(46, 18), 'fill="#f4a9b0" stroke="#c33c54" stroke-width="2.4"')) + ring(8, () => P(petal(26, 9), 'fill="#c33c54"'), 22.5) + C(0, 0, 9, 'fill="#fbe6b0"')) + [-1, 1].map((s2) => [100, 148, 190].map((x, i) => G(at(500 + s2 * x, py + 134, 1 - i * 0.2, s2 * 90), P(leaf(48, 16), 'fill="#1f8a86"'))).join("")).join(""),
      ];
    },
    teks(H, d, t) {
      const c = H / 2 + 34, i = "#1a5f5c", r = "#c33c54";
      return [
        T("RAIKAN CINTA KAMI", 500, c - 170, 29, "Josefin Sans", r, { wt: 600, ls: 8, w: 600 }),
        T(d.a, 500, c - 40, 126, "DM Serif Display", i, { w: 620, n: 1 }),
        T("dan", 500, c + 18, 48, "DM Serif Display", r, { st: "italic" }),
        T(d.b, 500, c + 126, 126, "DM Serif Display", i, { w: 620, n: 1 }),
        T(t.panjang, 500, c + 210, 34, "Josefin Sans", i, { wt: 600, w: 600 }),
        T(d.tempat, 500, c + 256, 30, "Josefin Sans", r, { wt: 400, w: 600 }),
      ];
    },
  };

  /* ============================================================
     T20 Buruj Malam
     ============================================================ */
  const T20 = {
    id: "T20", susun: "blok", muzik: "kahwin-canon-d", nama: "Buruj Malam", gaya: "Peta bintang & fasa bulan", contoh: ["Nadia", "Irfan"],
    warna: { latar: "#0b1330", gelap: "#060a1c", tinta: "#f3ecd8", aksen: "#d8bd82", kertas: "#f8f5ea", tintaKertas: "#141d42", aksenKertas: "#8a6d2c" },
    fon: { tajuk: "Italiana", wt: 400, badan: "Cormorant Garamond" }, buka: "pudar", zarah: "bintang",
    motif: (c) => P(star(4, 26, 6), `fill="${c}"`) + G("translate(-44 0) scale(.4)", P(star(4, 26, 6), `fill="${c}"`)) + G("translate(44 0) scale(.4)", P(star(4, 26, 6), `fill="${c}"`)),
    seni(H) {
      const r = rng(2020), g = "#d8bd82", cy = H * 0.34, RR = 370;
      let bin = "";
      for (let i = 0; i < 260; i++) bin += C(r() * W, r() * H, 0.6 + Math.pow(r(), 4) * 3.2, `opacity="${f(0.25 + r() * 0.75)}"`);
      const buruj = [
        [[-230, -120], [-170, -170], [-90, -150], [-40, -200], [-90, -150], [-60, -90], [-130, -60], [-170, -170]],
        [[60, -230], [120, -190], [190, -200], [240, -140], [200, -80], [120, -190]],
        [[-260, 60], [-200, 30], [-150, 80], [-190, 150], [-250, 130], [-260, 60]],
        [[90, 90], [150, 50], [220, 80], [260, 20], [220, 80], [230, 160], [160, 190], [90, 90]],
        [[-60, 230], [0, 190], [50, 240], [0, 280], [-60, 230]],
      ];
      const garis = buruj.map((b) => P("M" + b.map((p) => p.join(" ")).join("L"), `fill="none" stroke="${g}" stroke-width="1.6" opacity=".75"`) + b.map(([x, y], i) => G(at(x, y, i % 3 ? 0.32 : 0.5), P(star(4, 26, 7), 'fill="#fff6dc"'))).join("")).join("");
      const skala = ring(72, (i) => L(0, -RR, 0, -RR + (i % 6 ? 9 : 20), `stroke="${g}" stroke-width="${i % 6 ? 1.2 : 2.4}"`));
      const fasa = [-2, -1, 0, 1, 2].map((i) => { const x = 500 + i * 86, y = H * 0.9 , q = i ? 21 : 29; return C(x, y, q, `fill="none" stroke="${g}" stroke-width="1.6"`) + (i === 0 ? C(x, y, q, 'fill="#f3ecd8"') : P(`M${x} ${f(y - q)}A${q} ${q} 0 0 ${i < 0 ? 0 : 1} ${x} ${f(y + q)}A${q * (Math.abs(i) === 2 ? 0.5 : 0.2)} ${q} 0 0 ${(i < 0) === (Math.abs(i) === 2) ? 1 : 0} ${x} ${f(y - q)}Z`, 'fill="#f3ecd8"')); }).join("");
      return [
        `<defs>${rgrad("t20a", [[0, "#26356f"], [0.55, "#121c45"], [1, "#080d24"]], `gradientUnits="userSpaceOnUse" cx="500" cy="${f(cy)}" r="${f(H * 0.7)}"`)}</defs>` + R(0, 0, W, H, 'fill="url(#t20a)"') + `<g fill="#fff">${bin}</g>`,
        G(`translate(500 ${f(cy)})`, C(0, 0, RR, `fill="#0b1330" fill-opacity=".45" stroke="${g}" stroke-width="3"`) + C(0, 0, RR + 16, `fill="none" stroke="${g}" stroke-width="1"`) + skala + [130, 250].map((q) => C(0, 0, q, `fill="none" stroke="${g}" stroke-width=".8" opacity=".5"`)).join("") + ring(6, () => L(0, 0, 0, -RR + 22, `stroke="${g}" stroke-width=".7" opacity=".4"`)) + garis),
        fasa + P(`M60 60H940V${H - 60}H60Z`, `fill="none" stroke="${g}" stroke-width="1.6"`) + [[60, 60], [940, 60], [60, H - 60], [940, H - 60]].map(([x, y]) => G(at(x, y, 0.9), P(star(4, 26, 6), `fill="${g}"`))).join(""),
      ];
    },
    teks(H, d, t) {
      const y = H * 0.34 + 370 + Math.max(56, H * 0.045), i = "#f3ecd8", g = "#d8bd82", s = H < 1550 ? 0.74 : 1;
      return [
        T("Di bawah langit yang sama", 500, y, 36 * s, "Cormorant Garamond", g, { st: "italic", wt: 500 }),
        T(d.a + " & " + d.b, 500, y + 116 * s, 112 * s, "Italiana", i, { w: 820, n: 1 }),
        T(t.panjang, 500, y + 192 * s, 40 * s, "Cormorant Garamond", i, { wt: 500, ls: 2 }),
        T(d.tempat, 500, y + 244 * s, 34 * s, "Cormorant Garamond", g, { wt: 500 }),
      ];
    },
  };

  /* ============================================================
     T21 Tarian Kita (eksklusif): pasangan pengantin menari di hadapan bulan.
     Watak dan gerakannya dalam tari.js.
     ============================================================ */
  const T21 = {
    id: "T21", susun: "tari", muzik: "terkini-tarian-kita", nama: "Tarian Kita", gaya: "Pengantin menari di bawah bulan", contoh: ["Aisyah", "Harith"], eksklusif: 1, tari: 1,
    warna: { latar: "#12343b", gelap: "#0b2329", tinta: "#f8edd4", aksen: "#efcf94", kertas: "#f8edd4", tintaKertas: "#3a2024", aksenKertas: "#8a2f3a" },
    fon: { tajuk: "Pinyon Script", wt: 400, badan: "Cormorant Garamond" }, buka: "tari", zarah: "kelopak", warnaZarah: ["#e7a49b", "#f3cdbf", "#d9777a"],
    motif: (c) => ring(5, () => P(petal(25, 11), `fill="${c}"`)) + C(0, 0, 5, 'fill="#efcf94"') + [-1, 1].map((s) => P(`M${s * 24} 6C${s * 40} 14 ${s * 52} -8 ${s * 70} 0`, `fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"`) + G(at(s * 45, 3, 0.55, s * 68), P(leaf(26, 9), `fill="${c}"`))).join(""),
    /* empat lapisan: langit, bukit + tanah, bunga hadapan, hiasan halaman krem */
    pentas(H) {
      const r = rng(2121), g = MI.tari.pentas(H), gy = g.gy, basuh = (id, fx, w) => `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${fx}" numOctaves="4" seed="7"/><feColorMatrix values="0 0 0 0 ${w[0]} 0 0 0 0 ${w[1]} 0 0 0 0 ${w[2]} 0 0 0 2.4 -1.05"/></filter>`;
      let bin = ""; for (let i = 0; i < 90; i++) bin += C(r() * W, Math.pow(r(), 1.4) * gy * 0.75, 0.8 + Math.pow(r(), 5) * 3.4, `opacity="${f(0.25 + r() * 0.6)}"`);
      const rabung = (y, t, n, sd) => { const q = rng(sd), a = []; for (let i = 0; i <= n; i++) a.push([(i / n) * 1040 - 20, y - Math.sin((i / n) * Math.PI * 2.3 + sd) * t - q() * t * 0.9]); let d = `M-20 ${f(H)}L${a[0].map(f).join(" ")}`; for (let i = 1; i <= n; i++) { const [x0, y0] = a[i - 1], [x1, y1] = a[i], mx = (x0 + x1) / 2; d += `C${f(mx)} ${f(y0)} ${f(mx)} ${f(y1)} ${f(x1)} ${f(y1)}`; } return d + `L1020 ${f(H)}Z`; };
      const pokok = (x, y, s, w) => { let o = ""; for (let i = 0; i < 7; i++) o += C(x + (r() - 0.5) * 60 * s, y - (18 + r() * 58) * s, (17 + r() * 17) * s); return `<g fill="${w}">${o}${R(x - 3 * s, y - 30 * s, 6 * s, 34 * s)}</g>`; };
      const kabus = (y, h, a, id) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0cf" stop-opacity="0"/><stop offset="1" stop-color="#cfe0cf" stop-opacity="${a}"/></linearGradient>|` + R(0, y, W, h, `fill="url(#${id})"`);
      const [k1a, k1b] = kabus(gy - 250, 190, 0.34, "t21k").split("|"), [k2a, k2b] = kabus(gy - 120, 110, 0.22, "t21m").split("|");
      const langit = `<defs><linearGradient id="t21a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a2027"/><stop offset=".45" stop-color="#15434a"/><stop offset="1" stop-color="#4c8580"/></linearGradient>${basuh("t21b", "0.0022 0.006", [0.62, 0.8, 0.76])}${basuh("t21c", "0.004 0.0026", [0.02, 0.09, 0.12])}</defs>` + R(0, 0, W, H, 'fill="url(#t21a)"') + R(0, 0, W, H, 'filter="url(#t21c)" opacity=".5"') + R(0, 0, W, H, 'filter="url(#t21b)" opacity=".3"') + `<g fill="#fff4d8">${bin}</g>`;
      let ph = ""; for (let i = 0; i < 15; i++) { const x = i < 8 ? r() * 330 - 20 : 690 + r() * 330; ph += pokok(x, gy - 58 + r() * 14, 0.7 + r() * 0.75, i % 2 ? "#1d4a4b" : "#174042"); }
      let batu = ""; for (let i = 0; i < 60; i++) batu += `<ellipse cx="${f(r() * W)}" cy="${f(gy + 6 + r() * (H - gy))}" rx="${f(8 + r() * 40)}" ry="${f(1 + r() * 2.4)}" opacity="${f(0.05 + r() * 0.16)}"/>`;
      const bukit = `<defs>${k1a}${k2a}${rgrad("t21d", [[0, "#f4dfae", 0.62], [0.55, "#a9b48e", 0.25], [1, "#0f3136", 0]], `gradientUnits="userSpaceOnUse" cx="500" cy="${f(gy + 12)}" r="470" gradientTransform="translate(0 ${f((gy + 12) * 0.86)}) scale(1 .14)"`)}${basuh("t21e", "0.012 0.03", [0.03, 0.12, 0.14])}<clipPath id="t21f"><path d="M0 ${f(gy - 40)}C300 ${f(gy - 62)} 700 ${f(gy - 62)} 1000 ${f(gy - 40)}V${f(H)}H0Z"/></clipPath></defs>` +
        P(rabung(gy - 215, 42, 7, 3), 'fill="#6f9f97" opacity=".85"') + k1b + P(rabung(gy - 135, 30, 8, 8), 'fill="#3f7674"') + k2b + ph + P(`M0 ${f(gy - 40)}C300 ${f(gy - 62)} 700 ${f(gy - 62)} 1000 ${f(gy - 40)}V${f(H)}H0Z`, 'fill="#123a3e"') + `<g clip-path="url(#t21f)">` + R(0, gy - 70, W, H - gy + 70, 'filter="url(#t21e)" opacity=".55"') + `<ellipse cx="500" cy="${f(gy + 12)}" rx="470" ry="66" fill="url(#t21d)"/><g fill="#f4dfae">${batu}</g></g>`;
      const bunga = (x, y, z, w, p) => G(at(x, y, z, r() * 60 - 30), ring(5, (i) => P(petal(22, 13), `fill="${i % 2 ? w : p}"`), r() * 70) + C(0, 0, 5.5, 'fill="#efcf94"'));
      const rumpun = (s) => { let o = "", b = ""; for (let i = 0; i < 26; i++) { const u = i / 25, x0 = s < 0 ? u * 270 - 30 : 1030 - u * 270, t = (1 - u) * 190 + 50 + r() * 60, x1 = x0 + (r() - 0.35) * 70 * -s; o += P(`M${f(x0 - 5)} ${f(H + 6)}Q${f(x0)} ${f(H - t * 0.55)} ${f(x1)} ${f(H - t)}Q${f(x0 + 9)} ${f(H - t * 0.5)} ${f(x0 + 7)} ${f(H + 6)}Z`, `fill="${["#0b2a2e", "#103539", "#1b4c4a", "#0d2f33"][i % 4]}"`); if (i % 3 === 0) b += bunga(x1, H - t, 0.75 + r() * 0.65, ["#d9777a", "#f3cdbf", "#efb1a4"][i % 9 / 3 | 0], ["#c25c63", "#e7b3a4", "#dd948d"][i % 9 / 3 | 0]); else if (i % 3 === 1) b += C(x1, H - t, 4 + r() * 3, 'fill="#f4dfae"') + C(x1 + 12, H - t + 14, 3, 'fill="#f4dfae"'); } return o + b; };
      /* halaman krem: sapuan cat air di kaki dan jambangan di bucu atas */
      const sapu = `<defs>${basuh("t21g", "0.006 0.02", [0.85, 0.5, 0.46])}</defs>` + P(rabung(H * 0.925, 26, 6, 5), 'fill="#e9bfae" opacity=".5"') + P(rabung(H * 0.955, 18, 7, 2), 'fill="#d99d90" opacity=".42"') + `<g opacity=".28">${P(rabung(H * 0.93, 24, 6, 5), 'filter="url(#t21g)"')}</g>`;
      const jambang = [-1, 1].map((s) => G(`translate(${s < 0 ? 0 : 1000} 0) scale(${-s} 1)`, [[10, 150, 100, 0.9], [60, 96, 128, 1], [130, 52, 150, 0.95], [205, 20, 118, 0.8]].map(([x, y, a, z]) => G(at(x, y, z * 1.5, a), P(leaf(62, 17), 'fill="#7d9a86"')) + G(at(x, y, z * 1.25, a + 42), P(leaf(58, 15), 'fill="#a9bba0"'))).join("") + bunga(30, 34, 2.7, "#d9777a", "#c25c63") + bunga(112, 26, 1.9, "#f0b8a9", "#dd948d") + bunga(28, 118, 1.7, "#f3cdbf", "#e7b3a4") + bunga(176, 14, 1.25, "#d9777a", "#c25c63") + [[92, 92], [150, 70], [66, 158], [214, 46]].map(([x, y]) => C(x, y, 6, 'fill="#c9963f"')).join(""))).join("");
      return [langit, bukit, rumpun(-1) + rumpun(1), sapu + jambang];
    },
    seni(H) {
      const g = MI.tari.pentas(H), [a, b, c] = this.pentas(H), id = "t21z";
      const bulan = `<defs>${rgrad(id, [[0.6, "#ffe9b8", 0.5], [0.75, "#d6d6b4", 0.2], [1, "#a0c8be", 0]], `gradientUnits="userSpaceOnUse" cx="${g.bx}" cy="${f(g.by)}" r="${f(g.br * 1.55)}"`)}${[0, 1].map((i) => rgrad(id + i, [[0, i ? "#d6b070" : "#c4ba92", 0.5], [0.7, i ? "#d6b070" : "#c4ba92", 0.28], [1, "#d6b070", 0]], "")).join("")}<clipPath id="${id}c">${C(g.bx, g.by, g.br)}</clipPath></defs>` + C(g.bx, g.by, g.br * 1.55, `fill="url(#${id})"`) + C(g.bx, g.by, g.br, 'fill="#f8edd4"') + `<g clip-path="url(#${id}c)" opacity=".62">${MI.tari.KAWAH.map(([u, v, q], i) => C(g.bx + u * g.br, g.by + v * g.br, q * g.br, `fill="url(#${id}${i % 2})"`)).join("")}</g>`;
      return [a + bulan, b, MI.tari.kaku(H) + c];
    },
    teks(H, d, t) {
      const g = MI.tari.pentas(H), atas = g.by - g.br, s = Math.min(1.16, atas / 400), y = Math.max(34, (atas - 372 * s) * 0.62), k = "#f8edd4", e = "#efcf94";
      const nama = `${d.a} & ${d.b}`.length > 19 /* nama panjang: dua baris supaya kekal besar */
        ? [T(d.a, 500, y + 142 * s, 104 * s, "Pinyon Script", k, { w: 880, n: 1 }), T("& " + d.b, 500, y + 226 * s, 104 * s, "Pinyon Script", k, { w: 880, n: 1 })]
        : [T(`${d.a} & ${d.b}`, 500, y + 192 * s, 148 * s, "Pinyon Script", k, { w: 880, n: 1 })];
      return [
        T("Walimatulurus", 500, y + 48 * s, 38 * s, "Cormorant Garamond", e, { wt: 500, ls: 7 }),
        ...nama,
        T(t.panjang, 500, y + 284 * s, 42 * s, "Cormorant Garamond", k, { wt: 700, ls: 1 }),
        T(d.tempat, 500, y + 336 * s, 37 * s, "Cormorant Garamond", e, { wt: 500 }),
      ];
    },
  };

  const senarai = [T06, T07, T08, T09, T10, T11, T12, T13, T14, T15, T16, T17, T18, T19, T20, T21];
  window.MI = Object.assign(window.MI || {}, { W, designs: senarai, design: (id) => senarai.find((d) => d.id === id), svg: { petal, leaf, star, ring, at, G, P, C, R, L, rng, melati } });
})();
