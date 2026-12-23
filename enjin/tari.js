/* Munir Invite — pasangan pengantin menari, dilukis bingkai demi bingkai.
   MI.tari.rupa(t) memulangkan senarai bentuk vektor bagi masa t (saat), jadi
   lukisan yang sama boleh dipakai dalam kad (kanvas), video dan cetakan (SVG).
   Asal (0,0) = tanah di tengah pasangan; tinggi watak kira-kira 620 unit. */
(function () {
  "use strict";
  const MI = (window.MI = window.MI || {}), FPS = 15, SENDI = 19, LANGKAH = SENDI * 2 + 1;
  const [HDG, TKi, TKa, BKi, BKa, SKi, SKa, PKi, PKa, JKi, JKa, GKi, GKa, LKi, LKa, KKi, KKa, IKi, IKa] = Array.from({ length: SENDI }, (_, i) => i);
  const baca = (s) => { const n = s.split(" ").map(Number), o = []; for (let i = 0; i < n.length; i += LANGKAH) o.push(n.slice(i, i + LANGKAH).map((v, k) => v + (i ? o[o.length - 1][k] : 0))); return o; };
  const L0 = baca(window.MI_TARI.lelaki), P0 = baca(window.MI_TARI.perempuan);

  /* Gelung: bingkai 77 → 135.5 (bahagian tapak tangan bertemu), dipadankan
     dengan 6 ketuk lagu 96 BPM (3.75 saat). */
  const GA = 77, GB = 135.5, SAAT_GELUNG = 3.75, MULA_GELUNG = GA / FPS, CAMPUR = 7;
  const had = (x) => Math.max(0, Math.min(1, x)), lembut = (x) => { x = had(x); return x * x * (3 - 2 * x); };
  const di = (A, f) => { const i = Math.max(0, Math.min(A.length - 2, Math.floor(f))), u = Math.max(0, Math.min(1, f - i)); return A[i].map((v, k) => v + (A[i + 1][k] - v) * u); };
  const tengah = (l, p) => (l[GKi * 2] + l[GKa * 2] + p[GKi * 2] + p[GKa * 2]) / 4;
  const KAMERA = (() => { /* titik tengah pasangan, dilicinkan */
    const m = L0.map((l, i) => tengah(l, P0[i])), s = 9;
    return m.map((_, i) => { let a = 0, b = 0; for (let j = -24; j <= 24; j++) { const w = Math.exp((-0.5 * j * j) / (s * s)); a += w * m[Math.max(0, Math.min(m.length - 1, i + j))]; b += w; } return [a / b]; });
  })();
  const geser = (a, dx) => a.map((v, k) => (k < SENDI * 2 && k % 2 === 0 ? v - dx : v));
  const satu = (f) => { const c = di(KAMERA, f)[0]; return [geser(di(L0, f), c), geser(di(P0, f), c)]; };
  const pose = (t) => {
    const o = pose0(t); if (t < 3.05) { const l = o[0], e = (l[TKi * 2] + l[TKa * 2]) / 2; l[HDG * 2] = Math.max(l[HDG * 2], e + 21); }
    const r = 27 * lembut((t - 4) / 1.1); if (r) o.forEach((a, i) => { for (let k = 0; k < SENDI; k++) a[k * 2] += i ? r : -r; }); /* rapatkan supaya tapak tangan hampir bersentuh */
    return o;
  };
  const pose0 = (t) => {
    if (t < MULA_GELUNG) return satu(Math.max(0, t) * FPS);
    const p = GB - GA, f = (((t - MULA_GELUNG) / SAAT_GELUNG) % 1) * p, a = satu(GA + f);
    if (f <= p - CAMPUR) return a;
    const b = satu(GA + f - p), u = lembut((f - p + CAMPUR) / CAMPUR); /* sambung hujung ke pangkal */
    return a.map((x, i) => x.map((v, k) => v + (b[i][k] - v) * u));
  };
  const J = (a, k) => [a[k * 2], a[k * 2 + 1]];
  const purata = (...p) => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
  const campur = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  const h = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

  /* ---------- kain: kaki kain dan selendang mengekori badan dengan lengah ---------- */
  const NL = 9, NB = 7, NS = 9; /* lajur kain, baris kain, ruas selendang */
  const SIM = 30, simpan = []; let keadaan = null;
  const arah = (a) => Math.max(-1, Math.min(1, (a[HDG * 2] - (a[TKi * 2] + a[TKa * 2]) / 2) / 30));
  const sasarKain = (p, t) => {
    const sb = -arah(p), g = purata(J(p, GKi), J(p, GKa)), k1 = J(p, KKi), k2 = J(p, KKa), l1 = J(p, LKi), l2 = J(p, LKa);
    const tanah = Math.max(k1[1], k2[1]) + 16, kiri = Math.min(k1[0], k2[0], g[0] - 14) - 88 - (sb < 0 ? 34 : 0), kanan = Math.max(k1[0], k2[0], g[0] + 14) + 88 + (sb > 0 ? 34 : 0);
    const lk = Math.min(l1[0], l2[0]) - 50, ln = Math.max(l1[0], l2[0]) + 50, yl = (l1[1] + l2[1]) / 2;
    /* tunduk hormat: tangan kirinya mengangkat sisi kain */
    const tg = J(p, PKi), angkat = lembut((2.75 - t) / 0.7), out = [];
    for (let i = 0; i < NL; i++) {
      const u = i / (NL - 1), pg = [g[0] + (u - 0.5) * 60, g[1] - 26 + Math.sin(u * Math.PI) * 5], lt = [lk + (ln - lk) * u, yl], bw = [kiri + (kanan - kiri) * u, tanah + Math.sin(u * Math.PI) * 9 - 5], lj = [];
      for (let j = 0; j < NB; j++) {
        const v = j / (NB - 1); let q = v < 0.5 ? campur(pg, lt, v * 2) : campur(lt, bw, v * 2 - 1);
        const k = angkat * Math.pow(u, 2.2);
        if (k > 0) q = campur(q, v < 0.3 ? campur(pg, tg, v / 0.3) : [tg[0] + 6 + (v - 0.3) * 46, tg[1] + (tanah - 46 - tg[1]) * ((v - 0.3) / 0.7)], k);
        lj.push(q);
      }
      out.push(lj);
    }
    return out;
  };
  const kepala = (a) => { const t = purata(J(a, TKi), J(a, TKa)); return [t[0], t[1] + 5]; };
  const langkahSim = (n) => {
    const t = n / SIM, [l, p] = pose(t), T = sasarKain(p, t), kp = kepala(p), d = arah(p);
    if (!n) keadaan = { K: T.map((c) => c.map((q) => [q[0], q[1], 0, 0])), S: Array.from({ length: NS }, (_, j) => [kp[0] + 30 + j * 5, kp[1] + j * 40, 0, 0]), d };
    const dt = 1 / SIM; keadaan.d += (d - keadaan.d) * 0.16;
    for (let lelar = 0; lelar < 2; lelar++) {
      keadaan.K.forEach((c, i) => c.forEach((q, j) => {
        const v = j / (NB - 1); if (!j) { q[0] = T[i][0][0]; q[1] = T[i][0][1]; return; }
        const ks = 420 - 340 * v, cd = 2 * Math.sqrt(ks) * (0.8 - 0.46 * v), h2 = dt / 2;
        q[2] += (ks * (T[i][j][0] - q[0]) - cd * q[2]) * h2; q[3] += (ks * 1.4 * (T[i][j][1] - q[1]) - cd * 1.2 * q[3]) * h2; q[0] += q[2] * h2; q[1] += q[3] * h2;
      }));
    }
    const S = keadaan.S, sb = -keadaan.d; S[0][0] = kp[0] + sb * 34; S[0][1] = kp[1] - 34;
    for (let j = 1; j < NS; j++) { const q = S[j], ang = 150 * sb + Math.sin(t * 1.9 + j * 0.5) * 95; q[2] = (q[2] + ang * dt * (0.5 + j / NS)) * 0.88; q[3] = (q[3] + 1700 * dt) * 0.9; q[0] += q[2] * dt; q[1] += q[3] * dt; }
    for (let k = 0; k < 6; k++) for (let j = 1; j < NS; j++) {
      const a = S[j - 1], b = S[j], dx = b[0] - a[0], dy = b[1] - a[1], r = Math.hypot(dx, dy) || 1, s = (r - 41) / r;
      if (j > 1) { a[0] += dx * s * 0.4; a[1] += dy * s * 0.4; b[0] -= dx * s * 0.6; b[1] -= dy * s * 0.6; } else { b[0] -= dx * s; b[1] -= dy * s; }
      b[2] -= dx * s * 2; b[3] -= dy * s * 1.4;
      const bd = campur(purata(J(p, BKi), J(p, BKa)), purata(J(p, GKi), J(p, GKa)), Math.min(1, j / 5)), jr = 30 - Math.max(0, (b[0] - bd[0]) * (sb < 0 ? -1 : 1)); if (jr > 0) b[0] += (sb < 0 ? -1 : 1) * jr * 0.4;
    }
    return { K: keadaan.K.map((c) => c.map((q) => [q[0], q[1]])), S: S.map((q) => [q[0], q[1]]), d: keadaan.d };
  };
  /* simulasi berjalan ke hadapan sekali sahaja; selepas gelung kedua ia berulang */
  const GEL = Math.round(SAAT_GELUNG * SIM * 10) / 10, HAD = Math.ceil((MULA_GELUNG + 2 * SAAT_GELUNG) * SIM);
  const kain = (t) => {
    let n = t * SIM; const awal = (MULA_GELUNG + SAAT_GELUNG) * SIM; if (n > awal) n = awal + ((n - awal) % GEL); n = Math.min(HAD, Math.max(0, Math.round(n)));
    while (simpan.length <= n) simpan.push(langkahSim(simpan.length));
    return simpan[n];
  };

  /* ---------- laluan ---------- */
  const b1 = (n) => Math.round(n * 10) / 10;
  const licin = (p, tutup) => { /* Catmull-Rom → Bézier */
    const n = p.length, q = (i) => (tutup ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]); let d = `M${b1(p[0][0])} ${b1(p[0][1])}`;
    for (let i = 0; i < (tutup ? n : n - 1); i++) { const a = q(i - 1), b = q(i), c = q(i + 1), e = q(i + 2); d += `C${b1(b[0] + (c[0] - a[0]) / 6)} ${b1(b[1] + (c[1] - a[1]) / 6)} ${b1(c[0] - (e[0] - b[0]) / 6)} ${b1(c[1] - (e[1] - b[1]) / 6)} ${b1(c[0])} ${b1(c[1])}`; }
    return d + (tutup ? "Z" : "");
  };
  const anggota = (p, w) => { /* lengan/kaki: garis tengah + lebar → bentuk */
    const ki = [], ka = [], n = p.length;
    p.forEach((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], r = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / r, ny = (b[0] - a[0]) / r; ki.push([q[0] + nx * w[i], q[1] + ny * w[i]]); ka.unshift([q[0] - nx * w[i], q[1] - ny * w[i]]); });
    return ki.concat(ka);
  };
  const bengkok = (a, b, c) => [a, campur(a, b, 0.5), campur(campur(a, b, 0.93), campur(b, c, 0.07), 0.5), campur(b, c, 0.5), c]; /* siku/lutut lembut */
  const elips = (x, y, rx, ry, r = 0, n = 10) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI, u = Math.cos(a) * rx, v = Math.sin(a) * ry; return [x + u * Math.cos(r) - v * Math.sin(r), y + u * Math.sin(r) + v * Math.cos(r)]; });
  const wajik = (x, y, s, w = 0.7) => `M${b1(x)} ${b1(y - s)}L${b1(x + s * w)} ${b1(y)}L${b1(x)} ${b1(y + s)}L${b1(x - s * w)} ${b1(y)}Z`;

  const DAKWAT = "#2f1a1c";
  const WARNA = {
    baju: "#7a2230", bajuT: "#56141f", sampin: "#c79a4b", sampinT: "#8f6426", emas: "#f0cd83", songkok: "#1d1518",
    gaun: "#dd948d", gaunT: "#b8635f", gaunC: "#f3bdb2", tudung: "#f7dfd3", tudungT: "#dfb3a6", selendang: "#fff6ea", kulitL: "#c98d68", kulitP: "#e6b48f", pipi: "#d9705f", rambut: "#22161a",
  };

  /* Bentuk: {d, f: isi, s: garis, w: tebal, a: kelegapan} */
  const rupa = (t, o = {}) => {
    const [l, p] = pose(t), kn = kain(t), B = [], W = WARNA, bil = Math.floor(t * 8); /* getar tangan 8 kali sesaat */
    let no = 0;
    const g = (pts, k = 1.5) => { if (o.kaku) return pts; no++; return pts.map(([x, y], i) => [x + (h(i + no * 17, bil) - 0.5) * k, y + (h(i + no * 17, bil + 50) - 0.5) * k]); };
    const isi = (pts, f, a) => B.push({ d: licin(g(pts), 1), f, a });
    const lukis = (pts, f, w = 3) => B.push({ d: licin(g(pts), 1), f, s: DAKWAT, w });
    const garis = (pts, s, w, a) => B.push({ d: licin(g(pts, 1), 0), s, w, a });
    const tangan = (pg, hj, kulit) => {
      const r = Math.hypot(hj[0] - pg[0], hj[1] - pg[1]) || 1, u = [(hj[0] - pg[0]) / r, (hj[1] - pg[1]) / r], n = [-u[1], u[0]], q = (a, b) => [pg[0] + u[0] * a + n[0] * b, pg[1] + u[1] * a + n[1] * b];
      lukis([q(-4, -8), q(12, -11), q(25, -10), q(42, -5), q(45, 0), q(40, 6), q(26, 10), q(20, 19), q(13, 18), q(9, 10), q(-4, 8)], kulit, 2.4);
      garis([q(25, -5), q(41, -4)], DAKWAT, 1.4, 0.5); garis([q(25, 0), q(43, 0)], DAKWAT, 1.4, 0.5); garis([q(25, 5), q(39, 4)], DAKWAT, 1.4, 0.5);
    };

    /* ================= pengantin lelaki ================= */
    const lelaki = () => {
      const b1_ = J(l, BKi), b2 = J(l, BKa), bh = purata(b1_, b2), gl = purata(J(l, GKi), J(l, GKa)), d = arah(l), kp = kepala(l), dz = l[SENDI * 2];
      const lb = Math.max(37, Math.abs(b1_[0] - b2[0]) / 2 + 13), kiriJauh = dz > 0;
      const lengan = (kiri) => {
        const a = J(l, kiri ? BKi : BKa), s = J(l, kiri ? SKi : SKa), q = J(l, kiri ? PKi : PKa), j = J(l, kiri ? JKi : JKa), a2 = [campur(a, bh, 0.22)[0], a[1] + 14];
        tangan(q, j, W.kulitL);
        const pts = anggota(bengkok(a2, s, campur(s, q, 0.98)), [25, 24, 21, 19, 17]);
        lukis(pts, kiri === kiriJauh ? W.bajuT : W.baju); garis([campur(pts[4], pts[5], 0.06), campur(pts[4], pts[5], 0.94)], W.emas, 3.4);
        garis([campur(a2, s, 0.72), campur(s, q, 0.16), campur(s, q, 0.34)], DAKWAT, 1.5, 0.35);
      };
      const kaki = (kiri) => {
        const a = J(l, kiri ? GKi : GKa), k = J(l, kiri ? LKi : LKa), q = J(l, kiri ? KKi : KKa), i = J(l, kiri ? IKi : IKa), a2 = campur(a, gl, 0.55), ar = Math.sign(i[0] - q[0] || d) * Math.min(46, Math.max(24, Math.abs(i[0] - q[0]) + 12));
        isi([[q[0] - ar * 0.42, q[1] + 2], [q[0] - ar * 0.38, q[1] + 20], [q[0] + ar * 0.5, q[1] + 21], [q[0] + ar, q[1] + 18], [q[0] + ar * 0.85, q[1] + 8], [q[0] + ar * 0.3, q[1] - 4]], "#1b1113");
        lukis(anggota(bengkok(a2, k, [q[0], q[1] + 6]), [33, 33, 28, 27, 28]), kiri === kiriJauh ? W.bajuT : W.baju);
        garis([campur(a2, k, 0.55), campur(k, q, 0.2), campur(k, q, 0.85)], DAKWAT, 1.5, 0.3);
      };
      lengan(kiriJauh); kaki(kiriJauh); kaki(!kiriJauh);
      /* badan */
      const pc = purata(J(l, LKi), J(l, LKa)), sm = [Math.max(-30, Math.min(30, (gl[0] - bh[0]) * 0.25)), 0], pg = campur(bh, gl, 0.55);
      const bw = [campur(gl, pc, 0.24)[0], gl[1] + 34];
      lukis([[bh[0] - 15, bh[1] - 19], [bh[0] - lb + 7, bh[1] - 4], [bh[0] - lb, bh[1] + 24], [pg[0] - 39 + sm[0] * 0.3, pg[1]], [bw[0] - 45, bw[1]], [bw[0], bw[1] + 7], [bw[0] + 45, bw[1]], [pg[0] + 39 + sm[0] * 0.3, pg[1]], [bh[0] + lb, bh[1] + 24], [bh[0] + lb - 7, bh[1] - 4], [bh[0] + 15, bh[1] - 19]], W.baju);
      const sg = d > 0 ? -1 : 1; isi([[bh[0] + sg * (lb - 6), bh[1] + 12], [pg[0] + sg * 36, pg[1]], [bw[0] + sg * 42, bw[1] - 4], [bw[0] + sg * 18, bw[1] - 2], [pg[0] + sg * 19, pg[1]], [bh[0] + sg * (lb - 24), bh[1] + 30]], W.bajuT, 0.6);
      /* sampin songket */
      const kl = Math.min(J(l, LKi)[0], J(l, LKa)[0]), kr = Math.max(J(l, LKi)[0], J(l, LKa)[0]), ys = campur(gl, pc, 0.8)[1];
      const S = (u, v) => { const y = gl[1] - 20 + (ys - gl[1] + 20) * v, x1 = gl[0] - 48 + (kl - 38 - gl[0] + 48) * v * 0.86, x2 = gl[0] + 48 + (kr + 38 - gl[0] - 48) * v * 0.86; return [x1 + (x2 - x1) * u, y + Math.sin(u * Math.PI) * 6 + (u - 0.5) * v * 12]; };
      lukis([S(0, 0), S(0.5, 0), S(1, 0), S(1, 0.5), S(1, 1), S(0.5, 1), S(0, 1), S(0, 0.5)], W.sampin);
      isi(d > 0 ? [S(0.02, 0.06), S(0.3, 0.1), S(0.26, 0.6), S(0.22, 0.97), S(0.02, 0.97)] : [S(0.98, 0.06), S(0.7, 0.1), S(0.74, 0.6), S(0.78, 0.97), S(0.98, 0.97)], W.sampinT, 0.5);
      let m = ""; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const q = S(0.1 + ((c + (r % 2) * 0.5) / 5) * 0.88, 0.16 + r * 0.19); m += wajik(q[0], q[1], 5.6); } B.push({ d: m, f: W.bajuT, a: 0.8 });
      garis([S(0.02, 0.88), S(0.5, 0.89), S(0.98, 0.88)], W.bajuT, 3, 0.8); garis([S(0.02, 0.95), S(0.5, 0.96), S(0.98, 0.95)], W.emas, 4);
      garis([S(d > 0 ? 0.64 : 0.36, 0.02), S(d > 0 ? 0.68 : 0.32, 0.5), S(d > 0 ? 0.62 : 0.38, 0.98)], DAKWAT, 2, 0.55);
      /* leher, kolar cekak musang, butang */
      const lh = [bh[0] + d * 4, bh[1] - 20]; lukis([[lh[0] - 13, lh[1] + 6], [campur(lh, kp, 0.5)[0] - 13, campur(lh, kp, 0.5)[1]], [campur(lh, kp, 0.5)[0] + 13, campur(lh, kp, 0.5)[1]], [lh[0] + 13, lh[1] + 6]], W.kulitL, 2.4);
      lukis([[lh[0] - 17, lh[1] + 8], [lh[0] - 16, lh[1] - 7], [lh[0] + 16, lh[1] - 7], [lh[0] + 17, lh[1] + 8]], W.baju, 2.6);
      const bt = (v) => { const q = campur([bh[0] + d * lb * 0.55, bh[1] - 6], [pg[0] + d * 22, pg[1] - 14], v); return q; };
      garis([bt(-0.1), bt(0.5), bt(1)], DAKWAT, 1.8, 0.5); [0.08, 0.36, 0.64, 0.92].forEach((v) => { const q = bt(v); B.push({ d: licin(elips(q[0], q[1], 3.4, 3.4, 0, 6), 1), f: W.emas }); });
      muka(l, kp, d, W.kulitL, false);
      lengan(!kiriJauh);
    };

    /* ================= muka ================= */
    const muka = (a, kp, d, kulit, pr) => {
      const hd = J(a, HDG), c0 = purata(J(a, TKi), J(a, TKa)), r = Math.max(-0.5, Math.min(0.85, (hd[1] - c0[1] - 8) / 46)) * (d < 0 ? -1 : 1) * Math.abs(d), m = Math.abs(d), x0 = kp[0] + d * 6, y0 = kp[1];
      const zk = 1.13, q = (x, y) => [x0 + (x * Math.cos(r) - y * Math.sin(r)) * zk, y0 + (x * Math.sin(r) + y * Math.cos(r)) * zk], s = d < 0 ? -1 : 1;
      const wajah = [q(0, -42), q(s * 24, -34), q(s * (32 - m * 2), -14), q(s * (31 - m * 3), -5), q(s * (32 + m * 10), 9), q(s * (30 + m * 1), 16), q(s * (28 + m * 3), 23), q(s * 20, 40), q(s * 3, 46), q(-s * 18, 36), q(-s * 31, 10), q(-s * 30, -20)];
      if (!pr) {
        isi([q(-s * 14, -36), q(-s * 36, -30), q(-s * 40, -4), q(-s * 34, 20), q(-s * 24, 25), q(-s * 14, 4)], W.rambut);
        lukis(wajah, kulit, 2.6);
        isi([q(-s * 6, -40), q(-s * 36, -30), q(-s * 39, -4), q(-s * 33, 19), q(-s * 25, 16), q(-s * 21, -10), q(s * 2, -22), q(s * 24, -26), q(s * 26, -34)], W.rambut);
        lukis(elips(...q(-s * (20 - (1 - m) * 12), 5), 6.5, 10, r, 7), kulit, 2);
        /* songkok */
        lukis([q(-37, -24), q(-34, -52), q(-30, -66), q(0, -71), q(30, -66), q(34, -52), q(37, -26), q(0, -19)], W.songkok, 2.6);
        garis([q(-35, -31), q(0, -26), q(35, -33)], W.emas, 3, 0.9);
      } else {
        const bl = kn.d < 0 ? 1 : -1, bk = had((J(a, BKa)[0] - J(a, BKi)[0] - 24) / 26) ; /* membelakang → muka tersorok */
        lukis([q(0, -57), q(bl * -26, -50), q(bl * -39, -26), q(bl * -36, 14), q(bl * -26, 44), q(bl * -30, 66), q(0, 80), q(bl * 34, 66), q(bl * 42, 34), q(bl * 47, 2), q(bl * 42, -32), q(bl * 22, -54)], W.tudung, 2.8);
        isi([q(bl * 14, -44), q(bl * 38, -26), q(bl * 42, 4), q(bl * 37, 40), q(bl * 26, 62), q(bl * 14, 40), q(bl * 26, 6)], W.tudungT, 0.55);
        if (bk < 0.75) {
          const k = 1 - bk, f2 = [q(s * m * 9, -33), q(s * (22 + m * 6), -24), q(s * (27 + m * 5) , -3), q(s * (27 + m * 13) , 9), q(s * (25 + m * 7), 20), q(s * 15, 36), q(s * m * 6, 39), q(-s * (17 - m * 9), 28), q(-s * (24 - m * 14), 4), q(-s * (17 - m * 9), -22)].map((z) => campur([x0 + s * 12, y0], z, 0.35 + 0.65 * k));
          lukis(f2, kulit, 2.3);
        }
        garis([q(bl * -20, 44), q(0, 56), q(bl * 28, 40)], DAKWAT, 1.5, 0.4); garis([q(bl * -24, 58), q(2, 70), q(bl * 32, 54)], DAKWAT, 1.4, 0.3);
        /* cucuk sanggul emas + bunga */
        let m2 = ""; for (let i = -3; i <= 3; i++) { const z = q(i * 9.5 + s * 5, -49 - (9 - i * i) * 1.15 ); m2 += wajik(z[0], z[1], 9 + (3 - Math.abs(i)) * 2.4, 0.42); } B.push({ d: m2, f: W.emas, s: "#9a6b22", w: 1.2 });
        garis([q(s * 5 - 31, -40), q(s * 5, -53), q(s * 5 + 31, -40)], "#c9963f", 4);
        for (let i = 0; i < 5; i++) { const z = q(bl * 34 + Math.cos(i * 1.26) * 8.5, -26 + Math.sin(i * 1.26) * 8.5); isi(elips(z[0], z[1], 7, 7, 0, 6), i % 2 ? "#c04a50" : "#d8686a"); } isi(elips(...q(bl * 34, -26), 4, 4, 0, 6), W.emas);
        if (bk > 0.6) return;
      }
      /* mata terpejam, senyum, pipi */
      const ex = s * (14 + m * 6), ey = -1;
      isi(elips(...q(s * (15 + m * 3), 15), 8, 6, 0, 7), W.pipi, 0.42);
      garis([q(ex - 7, ey), q(ex, ey + 4), q(ex + 7, ey - 1)], DAKWAT, 2.4); garis([q(ex - 8, ey - 13), q(ex + 1, ey - 16), q(ex + 8, ey - 13)], DAKWAT, 2, 0.75);
      if (m < 0.55) { garis([q(ex - s * 28 - 6, ey), q(ex - s * 28, ey + 4), q(ex - s * 28 + 6, ey)], DAKWAT, 2.4); }
      garis([q(s * (14 + m * 5), 26), q(s * (20 + m * 5), 28), q(s * (25 + m * 4), 24)], pr ? "#a3333c" : DAKWAT, 2.4, 0.85);
    };

    /* ================= pengantin perempuan ================= */
    const perempuan = () => {
      const bh = purata(J(p, BKi), J(p, BKa)), gl = purata(J(p, GKi), J(p, GKa)), d = arah(p), kp = kepala(p), dz = p[SENDI * 2], kiriJauh = dz > 0, K = kn.K, sb = kn.d < 0 ? 1 : -1;
      /* selendang di belakang */
      const S = kn.S, lw = S.map((_, j) => 20 + j * 5.2), sl = anggota(S, lw);
      B.push({ d: licin(g(sl), 1), f: W.selendang, a: 0.74, s: "#c99a86", w: 2 });
      garis(S.map((q, j) => [q[0] + lw[j] * 0.35, q[1]]), "#c99a86", 1.5, 0.5); garis(S.slice(1).map((q, j) => [q[0] - lw[j] * 0.4, q[1]]), "#c99a86", 1.5, 0.45);
      const lengan = (kiri) => {
        const a = J(p, kiri ? BKi : BKa), s = J(p, kiri ? SKi : SKa), q = J(p, kiri ? PKi : PKa), j = J(p, kiri ? JKi : JKa), a2 = [campur(a, bh, 0.25)[0], a[1] + 13];
        tangan(q, j, W.kulitP);
        const pts = anggota(bengkok(a2, s, campur(s, q, 0.96)), [20, 19, 17, 19, 25]);
        lukis(pts, kiri === kiriJauh ? W.gaunT : W.gaun, 2.8); garis([campur(pts[4], pts[5], 0.05), campur(pts[4], pts[5], 0.95)], W.emas, 3.6);
        garis([campur(a2, s, 0.75), campur(s, q, 0.15), campur(s, q, 0.36)], DAKWAT, 1.4, 0.32);
      };
      lengan(kiriJauh);
      /* kasut */
      [[KKi, IKi], [KKa, IKa]].forEach(([k, i]) => { const q = J(p, k), r = J(p, i), ar = Math.sign(r[0] - q[0] || d) * 30; isi([[q[0] - ar * 0.3, q[1] + 4], [q[0] - ar * 0.3, q[1] + 17], [q[0] + ar, q[1] + 16], [q[0] + ar * 0.8, q[1] + 6]], W.emas); });
      /* kain */
      const n = NL - 1, m = NB - 1, bawah = K.map((c, i) => [c[m][0], c[m][1] + (i % 2 ? 5 : -3)]), tepi = [...K[0].slice(0, m), ...bawah, ...K[n].slice(0, m).reverse()];
      isi(tepi, W.gaun);
      const lajur = (i, a, b, f, al) => { const H1 = (k) => [...K[k].slice(1, m), campur(K[k][m - 1], K[k][m], 0.93)], x = H1(i), y = H1(i + 1); isi([...x.map((q, j) => campur(q, y[j], a)), ...y.map((q, j) => campur(x[j], q, b)).reverse()], f, al); };
      lajur(sb > 0 ? n - 1 : 0, 0.05, 0.95, W.gaunT, 0.75); lajur(sb > 0 ? n - 2 : 1, 0.45, 0.95, W.gaunT, 0.5); lajur(sb > 0 ? 3 : n - 4, 0.5, 0.95, W.gaunT, 0.42); lajur(sb > 0 ? 1 : n - 2, 0.2, 0.75, W.gaunC, 0.7); lajur(4, 0.1, 0.5, W.gaunC, 0.5);
      [1, 2, 4, 5, 7].forEach((i) => garis(K[i].slice(i % 2 ? 2 : 1), DAKWAT, 1.8, 0.4));
      const pada = (u, v) => { const x = u * n, i = Math.min(n - 1, Math.floor(x)), y = v * m, j = Math.min(m - 1, Math.floor(y)); return campur(campur(K[i][j], K[i][j + 1], y - j), campur(K[i + 1][j], K[i + 1][j + 1], y - j), x - i); };
      const jalur = (v) => Array.from({ length: 9 }, (_, i) => pada(0.02 + (i / 8) * 0.96, v));
      garis(jalur(0.965), W.emas, 5); garis(jalur(0.85), W.emas, 2.4, 0.9);
      let mt = "", bu = ""; for (let i = 0; i < 15; i++) { const q = pada(0.05 + (i / 14) * 0.9, 0.908); mt += wajik(q[0], q[1], i % 2 ? 5 : 8.5); }
      for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const q = pada(0.09 + ((c + (r % 2) * 0.5) / 6) * 0.9, 0.3 + r * 0.145); bu += wajik(q[0], q[1], 4.4) + wajik(q[0] - 6, q[1], 2.2) + wajik(q[0] + 6, q[1], 2.2); }
      garis([...tepi, tepi[0]], DAKWAT, 3.2); B.push({ d: mt, f: W.emas }); B.push({ d: bu, f: "#fbe3c4", a: 0.8 });
      /* baju kebaya */
      const lb = Math.max(31, Math.abs(J(p, BKi)[0] - J(p, BKa)[0]) / 2 + 9), pg = campur(bh, gl, 0.62), a0 = K[0][1], a1 = K[n][1], bw = [campur(gl, purata(a0, a1), 0.8)[0], gl[1] + 22];
      lukis([[bh[0] - 13, bh[1] - 16], [bh[0] - lb + 5, bh[1] - 3], [bh[0] - lb - 1, bh[1] + 26], [pg[0] - 30, pg[1]], [gl[0] - 42, gl[1] - 6], [bw[0] - 52, bw[1] + 6], [bw[0], bw[1] + 18], [bw[0] + 52, bw[1] + 6], [gl[0] + 42, gl[1] - 6], [pg[0] + 30, pg[1]], [bh[0] + lb + 1, bh[1] + 26], [bh[0] + lb - 5, bh[1] - 3], [bh[0] + 13, bh[1] - 16]], W.gaun);
      isi([[bh[0] + sb * (lb - 4), bh[1] + 14], [pg[0] + sb * 28, pg[1]], [gl[0] + sb * 40, gl[1] - 4], [bw[0] + sb * 48, bw[1] + 4], [bw[0] + sb * 22, bw[1] + 11], [pg[0] + sb * 13, pg[1]], [bh[0] + sb * (lb - 19), bh[1] + 30]], W.gaunT, 0.6);
      garis([[bw[0] - 51, bw[1] + 4], [bw[0], bw[1] + 15], [bw[0] + 51, bw[1] + 4]], W.emas, 3.6);
      garis([[bh[0] + d * lb * 0.4, bh[1] + 34], [pg[0] + d * 12, pg[1]], [bw[0] + d * 14, bw[1] + 12]], W.emas, 2.6, 0.95);
      lengan(!kiriJauh);
      /* bidang tudung di dada, kemudian muka */
      lukis([[bh[0] - lb - 3, bh[1] + 9], [bh[0] - 20, bh[1] - 26], [bh[0] + 20, bh[1] - 26], [bh[0] + lb + 3, bh[1] + 9], [bh[0] + lb * 0.7, bh[1] + 44], [bh[0] + d * 8, bh[1] + 58], [bh[0] - lb * 0.7, bh[1] + 44]], W.tudung, 2.6);
      garis([[bh[0] - lb * 0.7, bh[1] + 12], [bh[0], bh[1] + 34], [bh[0] + lb * 0.8, bh[1] + 14]], DAKWAT, 1.5, 0.3);
      muka(p, kp, d, W.kulitP, true);
    };
    lelaki(); perempuan();
    return B;
  };

  const svg = (B) => B.map((b) => `<path d="${b.d}" fill="${b.f || "none"}"${b.s ? ` stroke="${b.s}" stroke-width="${b.w}" stroke-linejoin="round" stroke-linecap="round"` : ""}${b.a === undefined ? "" : ` opacity="${b.a}"`}/>`).join("");
  const kanvas = (c, B) => { c.save(); c.lineJoin = c.lineCap = "round"; const a0 = c.globalAlpha; B.forEach((b) => { const q = (b.q = b.q || new Path2D(b.d)); c.globalAlpha = a0 * (b.a ?? 1); if (b.f) { c.fillStyle = b.f; c.fill(q); } if (b.s) { c.strokeStyle = b.s; c.lineWidth = b.w; c.stroke(q); } }); c.restore(); };

  /* ---------- pentas: langit, bulan, bukit, pasangan ----------
     p = 0 malam berbulan, p = 1 kertas krem dengan pasangan kecil di bawah
     butiran. Kad menggerakkan p dengan skrol, video dengan masa. */
  const KAWAH = [[-0.5, -0.42, 0.42], [-0.16, -0.62, 0.3], [-0.72, -0.05, 0.3], [0.5, -0.5, 0.26], [0.66, -0.16, 0.36], [0.16, 0.34, 0.5], [-0.42, 0.52, 0.34], [0.56, 0.42, 0.24]];
  const KERTAS = "#f8edd4", TAU = Math.PI * 2;
  const pentas = (H) => { const gy = H - Math.max(118, H * 0.085), z = Math.max(1, Math.min(1.22, (gy - 470) / 730)); return { gy, z, bx: 500, by: gy - 455 * z, br: 405 * z }; };
  const sedia = async (ds, H, px) => {
    const [langit, bukit, depan, hiasan] = await Promise.all(ds.pentas(H).map((l) => MI.imejLapisan(l, H, px)));
    const g = pentas(H), st = { langit, bukit, depan, hiasan, H, ...g, jubin: jubinBulan(g.br, px), rupa: null, no: -1 };
    /* p = 0: langit + bulan + bukit tidak bergerak, jadi satukan sekali */
    const m = (st.malam = document.createElement("canvas")), c = m.getContext("2d"); m.width = langit.width; m.height = langit.height; c.setTransform(m.width / 1000, 0, 0, m.height / H, 0, 0);
    c.drawImage(langit, 0, 0, 1000, H); bulan(c, st, st.br, 0.62); c.drawImage(bukit, 0, 0, 1000, H);
    return st;
  };
  /* cahaya dan kawah bulan dilukis sekali sahaja; lukis semula setiap bingkai berat untuk telefon */
  const jubinBulan = (r, px) => {
    const buat = (f) => { const k = document.createElement("canvas"), n = Math.ceil(r * 3.1 * px / 1000); k.width = k.height = n; const c = k.getContext("2d"); c.setTransform(n / 3.1, 0, 0, n / 3.1, n / 2, n / 2); f(c); return k; };
    return {
      cahaya: buat((c) => { const g = c.createRadialGradient(0, 0, 0.96, 0, 0, 1.55); g.addColorStop(0, "rgba(255,233,184,.5)"); g.addColorStop(0.35, "rgba(214,214,180,.2)"); g.addColorStop(1, "rgba(160,200,190,0)"); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 1.55, 0, TAU); c.fill(); }),
      kawah: buat((c) => { c.beginPath(); c.arc(0, 0, 1, 0, TAU); c.clip(); KAWAH.forEach(([u, v, q], i) => { const w = i % 2 ? "214,176,112" : "196,186,146", g = c.createRadialGradient(u, v, 0, u, v, q); g.addColorStop(0, `rgba(${w},.5)`); g.addColorStop(0.7, `rgba(${w},.28)`); g.addColorStop(1, `rgba(${w},0)`); c.fillStyle = g; c.beginPath(); c.arc(u, v, q, 0, TAU); c.fill(); }); }),
    };
  };
  const bulan = (c, st, r, a) => {
    const x = st.bx, y = st.by, k = r * 1.55, b = st.jubin; if (r < 900) c.drawImage(b.cahaya, x - k, y - k, k * 2, k * 2);
    c.fillStyle = KERTAS; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    if (a > 0) { c.save(); c.globalAlpha *= a; c.drawImage(b.kawah, x - k, y - k, k * 2, k * 2); c.restore(); }
  };
  /* lukis bahagian bawah lapisan sahaja (atasnya kosong), jauh lebih ringan */
  const bawah = (c, g, H, y, dy) => { const k = g.height / H; c.drawImage(g, 0, y * k, g.width, (H - y) * k, 0, y + dy, 1000, H - y); };
  /* akhir: { y, s } kedudukan pasangan bila p = 1 */
  const adegan = (c, st, t, p = 0, akhir = {}) => {
    const { H, gy, by } = st, besar = Math.hypot(500, Math.max(by, H - by)) + 40, k1 = lembut(p / 0.62), k2 = lembut((p - 0.3) / 0.7), r = st.br + (besar - st.br) * k1 * k1;
    c.fillStyle = KERTAS; c.fillRect(0, 0, 1000, H);
    if (p <= 0) c.drawImage(st.malam, 0, 0, 1000, H);
    else if (k1 < 1) { c.drawImage(st.langit, 0, 0, 1000, H); bulan(c, st, r, 0.62 * (1 - k1)); }
    const hilang = 1 - lembut((p - 0.12) / 0.5);
    if (hilang > 0 && p > 0) { c.save(); c.globalAlpha *= hilang; bawah(c, st.bukit, H, gy - 320, k1 * 190); c.restore(); }
    if (k2 > 0) { c.save(); c.globalAlpha *= k2; c.drawImage(st.hiasan, 0, 0, 1000, H); c.restore(); }
    /* kamera merapat bila pasangan bertemu */
    const zum = st.z * (1 - (1 - Math.min(1, 0.92 / st.z)) * (1 - lembut((t - 2) / 2.4))), s = zum + ((akhir.s ?? 0.86) - zum) * k2, y = gy + ((akhir.y ?? H * 0.93) - gy) * k2, no = Math.floor(t * FPS + 1e-6);
    if (no !== st.no) { st.rupa = rupa(no / FPS); st.no = no; }
    c.save(); c.translate(500, y); c.scale(s, s);
    c.fillStyle = k2 > 0.5 ? "rgba(120,80,50,.2)" : "rgba(3,16,20,.42)"; const [l, q] = pose(no / FPS);
    [[l, 74], [q, 128]].forEach(([a, w]) => { c.beginPath(); c.ellipse((a[KKi * 2] + a[KKa * 2]) / 2, 10, w, 15, 0, 0, TAU); c.fill(); });
    kanvas(c, st.rupa); c.restore();
    if (hilang > 0) { c.save(); c.globalAlpha *= hilang; bawah(c, st.depan, H, H - 380, k1 * 420); c.restore(); }
  };
  /* untuk cetakan dan gambar kecil: satu gaya kaku sebagai SVG */
  const kaku = (H, t = 6.0) => { const g = pentas(H); return `<g transform="translate(500 ${Math.round(g.gy)}) scale(${g.z})"><ellipse cx="-90" cy="10" rx="128" ry="15" fill="#031014" opacity=".42"/><ellipse cx="110" cy="10" rx="74" ry="15" fill="#031014" opacity=".42"/>${svg(rupa(t, { kaku: 1 }))}</g>`; };
  MI.tari = { rupa, svg, kanvas, pose, pentas, sedia, adegan, kaku, KAWAH, KERTAS, MULA_GELUNG, SAAT_GELUNG };
})();
