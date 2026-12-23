/* Munir Invite — 11 template video jemputan (9:16, 15 saat).
   Setiap bingkai dilukis terus daripada masa t, jadi template sama boleh
   dipratonton, dirakam dalam pelayar, atau dirender ke MP4. */
(function () {
  "use strict";
  const MI = window.MI, W = 1000, H = 1778, TAU = Math.PI * 2;
  const had = (x) => Math.max(0, Math.min(1, x));
  const ease = (x) => 1 - Math.pow(1 - had(x), 3);
  const lembut = (x) => { x = had(x); return x * x * (3 - 2 * x); };
  const lantun = (x) => { x = had(x); const c = 1.4; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const V = {};
  MI.VIDEO = { W, H, saat: 15 };

  /* gerak(i, t) -> {x, y, s, r, a, px, py} bagi lapisan i */
  const T = [
    { id: "V01", nama: "Tirai Songket", design: "T06", gaya: "Tirai marun terbuka, debu emas", masuk: "langsir", teks: "naik", muzik: "klasik-joget-seri",
      gerak: (i, t) => (i === 0 ? { s: 1.02 + t * 0.006 } : i === 1 ? { y: (1 - ease((t - 1) / 1.6)) * -60, a: 1 } : { s: 0.86 + 0.14 * lantun((t - 1.5) / 1.2), a: had((t - 1.5) / 0.6) }) },
    { id: "V02", nama: "Senja di Masjid", design: "T11", gaya: "Matahari terbenam, bintang berkelip", masuk: "pudar", teks: "naik", muzik: "campur-malam-berinai",
      gerak: (i, t) => (i === 0 ? { s: 1.06 - t * 0.003, y: -t * 3 } : i === 1 ? { x: (t - 7) * 7, s: 1.04 } : { y: (1 - ease((t - 0.4) / 2.6)) * 520, s: 1.01 }) },
    { id: "V03", nama: "Hujan Melati", design: "T08", gaya: "Untaian melati turun berayun", masuk: "pudar", teks: "naik", muzik: "terkini-janji-kita",
      gerak: (i, t) => (i === 0 ? { s: 1.03, r: Math.sin(t * 0.7) * 0.006, py: 0 } : i === 1 ? { y: (1 - ease((t - 0.5) / 2.4)) * -900, r: Math.sin(t * 0.9) * 0.012 * (1 + 2 * Math.exp(-t * 0.5)), py: 0, s: 1.02 } : { y: (1 - ease((t - 1) / 1.6)) * 320, s: 1.02 }) },
    { id: "V04", nama: "Wau Terbang", design: "T15", gaya: "Wau bulan melayang di langit", masuk: "bulat", teks: "zum", muzik: "klasik-zapin-restu",
      gerak: (i, t) => (i === 0 ? { s: 1.03 } : i === 1 ? { x: Math.sin(t * 0.5) * 36, s: 1.05 } : { }), 
      wau: 1 },
    { id: "V05", nama: "Balik Kampung", design: "T13", gaya: "Sawah, rumah kayu & burung pagi", masuk: "angkat", teks: "naik", muzik: "campur-riang-kenduri",
      gerak: (i, t) => ({ y: (1 - ease((t - 0.5 - i * 0.35) / 2)) * (i ? 260 + i * 160 : 40), s: 1.03 + i * 0.012, x: Math.sin(t * 0.35 + i) * (4 + i * 5) }) },
    { id: "V06", nama: "Ombak Senja", design: "T14", gaya: "Ombak beralun, matahari turun", masuk: "ombak", teks: "naik", muzik: "campur-riang-kenduri",
      gerak: (i, t) => (i === 0 ? { s: 1.03, y: t * 1.6 } : i === 1 ? { x: Math.sin(t * 0.8) * 16, y: Math.sin(t * 1.1) * 5 + 6, s: 1.05 } : { x: Math.sin(t * 0.8 + 1.4) * 24, y: Math.sin(t * 1.1 + 1) * 8, s: 1.07 }) },
    { id: "V07", nama: "Tayangan Perdana", design: "T17", gaya: "Kiraan filem 3-2-1, papan lampu", masuk: "filem", teks: "zum", muzik: "kahwin-bridal-chorus",
      gerak: (i, t) => (i === 0 ? { r: Math.sin(t * 0.4) * 0.02, s: 1.12, py: 0.41 } : i === 1 ? {} : { s: 0.7 + 0.3 * lantun((t - 2.7) / 0.9), a: had((t - 2.7) / 0.3), py: 0.41 }) },
    { id: "V08", nama: "Terbang Bersama", design: "T18", gaya: "Kapal terbang & pas masuk", masuk: "kapal", teks: "naik", muzik: "terkini-janji-kita",
      gerak: (i, t) => (i === 0 ? { s: 1.06, x: Math.sin(t * 0.3) * 18 } : { y: (1 - lantun((t - 2) / 1.1)) * 1700, r: (1 - ease((t - 2) / 1.3)) * 0.12 }) },
    { id: "V09", nama: "Bintang Kita", design: "T20", gaya: "Peta bintang berputar perlahan", masuk: "pudar", teks: "naik", muzik: "kahwin-canon-d",
      gerak: (i, t) => (i === 0 ? { s: 1.02 + t * 0.008, py: 0.34 } : i === 1 ? { r: -0.5 * Math.pow(1 - had(t / 5), 2) + t * 0.012, s: 0.8 + 0.2 * ease((t - 0.3) / 2.2), a: had((t - 0.3) / 1.2), py: 0.34 } : { a: had((t - 1.5) / 1) }) },
    { id: "V10", nama: "Batik Mekar", design: "T07", gaya: "Bunga batik berkembang di bucu", masuk: "bulat", teks: "zum", muzik: "terkini-lembayung",
      gerak: (i, t) => { if (!i) return { s: 1.03 }; const k = lantun((t - 1.1 - i * 0.3) / 1.6); return { s: 0.25 + 0.75 * k, r: (1 - k) * (i === 1 ? -0.7 : -0.7) + Math.sin(t * 0.8 + i) * 0.008, a: had((t - 1.1 - i * 0.3) / 0.4), px: i === 1 ? 0 : 1, py: i === 1 ? 0 : 1 }; } },
    { id: "V11", nama: "Tarian Kita", design: "T21", gaya: "Pengantin menari, bulan jadi jemputan", masuk: "pudar", muzik: "terkini-tarian-kita", tari: 1, eksklusif: 1 },
  ];
  MI.videos = T;
  MI.video = (id) => T.find((v) => v.id === id);

  MI.videoSedia = async (v, data, px = 1080) => {
    const ds = MI.design(v.design);
    await MI.muatFon(ds);
    if (v.tari) { /* adegan tarian: teks butiran di atas, pasangan terus menari di bawah */
      const t = MI.tarikh(data.tarikh), w = ds.warna, B = (s, y, z, o = {}) => ({ s: String(s || ""), x: 500, y, z, font: ds.fon.badan, c: w.tintaKertas, a: "middle", wt: 500, w: 780, ...o });
      const butir = [
        B("Simpan tarikh ini", 330, 50), B(`${+t.hari2 || t.hari2} ${t.bulan} ${t.tahun}`, 490, 150, { font: ds.fon.tajuk, wt: 400, c: w.aksenKertas, w: 860 }),
        B(`${t.namaHari}, ${data.masa}`, 604, 50, { wt: 700 }), B(data.tempat, 742, 66, { wt: 700, c: w.aksenKertas }), B(data.alamat, 806, 42), B("Kehadiran anda amat dinantikan", 930, 46, { st: "italic" }),
      ].filter((x) => x.s);
      butir.forEach((x) => (x.zz = MI.padan(x)));
      return { v, ds, tari: await MI.tari.sedia(ds, H, px), muka: MI.susun(ds, H, data), butir, data };
    }
    let seni = ds.seni(H);
    if (v.wau) { /* asingkan wau daripada jalur bawah supaya wau boleh terbang */
      const k = seni[2].lastIndexOf('<g transform="translate(0 1782)');
      seni = [seni[0], seni[1], seni[2].slice(0, k), seni[2].slice(k)];
    }
    const lapis = [];
    for (const l of seni) lapis.push(await MI.imejLapisan(l, H, Math.round(px * 1.08)));
    const w = ds.warna, t = MI.tarikh(data.tarikh), krim = "#fdf6e6", ak = ds.id === "T16" ? krim : ds.id === "T14" ? "#ffc7a3" : ds.id === "T18" ? "#ffb48f" : ds.id === "T13" ? "#f0c987" : ds.id === "T17" ? "#ffd45e" : ds.id === "T15" ? "#f0c25e" : w.aksen;
    const bd = ds.fon.badan, tj = ds.fon.tajuk, skrip = ["Great Vibes", "Sacramento", "Parisienne"].includes(tj), wt = ds.fon.wt, B = (s, y, z, font, c, o = {}) => ({ s: String(s || ""), x: 500, y, z, font, c, a: "middle", wt: 500, w: 800, ...o });
    const butir = [
      B("Simpan tarikh ini", 500, 46, bd, ak),
      B(t.hari2, 790, 300, tj, krim, { wt }),
      B(`${t.bulan} ${t.tahun}`, 890, skrip ? 64 : 78, skrip ? bd : tj, krim, { wt: skrip ? 700 : wt }),
      B(`${t.namaHari}, ${data.masa}`, 960, 42, bd, ak),
      B(data.tempat, 1140, 58, bd, krim, { wt: 700 }),
      B(data.alamat, 1200, 38, bd, krim),
      B("Kehadiran anda amat dinantikan", 1420, 44, bd, ak),
    ].filter((x) => x.s);
    butir.forEach((x) => (x.zz = MI.padan(x)));
    const motif = await MI.imejLapisan(`<g transform="translate(500 500) scale(7)">${ds.motif(ak)}</g>`, 1000, 500);
    return { v, ds, lapis, muka: MI.susun(ds, H, data), butir, motif, data, krim, ak };
  };

  const lukisLapis = (c, im, g) => {
    if (g.a === 0) return;
    const px = (g.px ?? 0.5) * W, py = (g.py ?? 0.5) * H;
    c.save();
    if (g.a !== undefined) c.globalAlpha *= g.a;
    c.translate(px + (g.x || 0), py + (g.y || 0)); c.rotate(g.r || 0); c.scale(g.s || 1, g.s || 1);
    c.drawImage(im, -px, -py, W, H); c.restore();
  };
  const teks = (c, list, t, gaya) => list.forEach((x, i) => {
    const k = (t - i * 0.2) / 0.9; if (k <= 0) return;
    if (gaya === "zum") { const s = 0.7 + 0.3 * lantun(k); c.save(); c.translate(x.x, x.y - x.zz * 0.3); c.scale(s, s); c.translate(-x.x, -(x.y - x.zz * 0.3)); MI.teksKanvas(c, x, had(k * 1.6)); c.restore(); }
    else MI.teksKanvas(c, x, lembut(k), (1 - ease(k)) * 46);
  });
  const corak = (c, st, a = 0.16) => { c.save(); c.globalAlpha *= a; for (let y = 0; y < 9; y++) for (let x = 0; x < 5; x++) c.drawImage(st.motif, x * 200 + (y % 2 ? 100 : 0) - 50, y * 210 - 50, 200, 200); c.restore(); };

  /* pembukaan */
  const MASUK = {
    pudar(c, st, t) { const a = 1 - lembut(t / 1.3); if (a > 0) { c.globalAlpha = a; c.fillStyle = st.ds.warna.gelap; c.fillRect(0, 0, W, H); } },
    langsir(c, st, t) {
      const k = lembut((t - 0.7) / 1.9); if (k >= 1) return;
      [-1, 1].forEach((s) => { c.save(); c.translate(500 + s * k * 560, 0); if (s < 0) c.scale(-1, 1);
        for (let i = 0; i < 9; i++) { const lw = (560 / 9) * (1 - k * 0.45), x = i * lw, g = c.createLinearGradient(x, 0, x + lw, 0); g.addColorStop(0, "#3a0a13"); g.addColorStop(0.45, "#8d2134"); g.addColorStop(1, "#4d0f1a"); c.fillStyle = g; c.beginPath(); c.moveTo(x, -10); c.lineTo(x + lw + 1, -10); c.lineTo(x + lw + 1, H + Math.sin(t * 2 + i) * 12); c.lineTo(x, H + Math.sin(t * 2 + i) * 12); c.fill(); }
        c.fillStyle = "#d9ae57"; c.fillRect(0, 0, 8, H); c.restore(); });
      c.save(); c.globalAlpha = 1 - had((t - 0.6) / 0.6); c.drawImage(st.motif, 360, H / 2 - 140, 280, 280); c.restore();
    },
    bulat(c, st, t) {
      const r = lembut((t - 0.5) / 1.7) * 1150; if (r >= 1150) return;
      c.save(); c.beginPath(); c.rect(0, 0, W, H); c.arc(500, H / 2, Math.max(0.1, r), 0, TAU, true); c.clip(); c.fillStyle = st.ds.warna.gelap; c.fillRect(0, 0, W, H); corak(c, st, 0.24); c.restore();
      c.strokeStyle = st.ak; c.lineWidth = 7; c.beginPath(); c.arc(500, H / 2, Math.max(0.1, r), 0, TAU); c.stroke();
    },
    angkat(c, st, t) { const k = lembut((t - 0.3) / 1.4); if (k >= 1) return; c.save(); c.translate(0, -k * (H + 40)); c.fillStyle = st.ds.warna.gelap; c.fillRect(0, 0, W, H); corak(c, st); c.fillStyle = st.ak; c.fillRect(0, H, W, 10); c.restore(); },
    ombak(c, st, t) {
      ["#d8583c", "#fbd3b0", "#2b8c93", "#0f4751"].forEach((w, i) => { const k = lembut((t - 0.1 - (3 - i) * 0.22) / 1.5); if (k >= 1) return; const y = k * (H + 160) - 80; c.fillStyle = w; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, y + Math.sin(x / 90 + t * 4 + i) * 34); c.lineTo(W, H); c.fill(); });
    },
    filem(c, st, t) {
      if (t >= 2.7) { const a = 1 - (t - 2.7) / 0.25; if (a > 0) { c.globalAlpha = a; c.fillStyle = "#fff8e0"; c.fillRect(0, 0, W, H); } return; }
      const n = 3 - Math.floor(t / 0.9), f = (t % 0.9) / 0.9, y = H / 2;
      c.fillStyle = "#e8dcc0"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#cdbf9d"; c.beginPath(); c.moveTo(500, y); c.arc(500, y, 1200, -Math.PI / 2, -Math.PI / 2 + f * TAU); c.fill();
      c.strokeStyle = "#13343b"; c.lineWidth = 5; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.moveTo(500, 0); c.lineTo(500, H); c.stroke();
      [330, 370].forEach((r) => { c.beginPath(); c.arc(500, y, r, 0, TAU); c.stroke(); });
      MI.teksKanvas(c, { s: String(n), x: 500, y: y + 165, z: 470, zz: 470, font: "Limelight", wt: 400, c: "#c8372d", a: "middle" });
      c.fillStyle = "rgba(20,30,30,.35)"; for (let i = 0; i < 7; i++) { const s = Math.sin((Math.floor(t * 12) + i) * 91.7) * 9999, q = s - Math.floor(s); c.fillRect(q * W, ((q * 7) % 1) * H, 2.5, 60 + q * 160); }
    },
    kapal(c, st, t) {
      const k = (t - 0.2) / 2.2; if (k <= 0 || k >= 1.3) return;
      const p = (u) => [-120 + u * 1240, 1250 - u * 700 + Math.sin(u * 3) * -160];
      c.strokeStyle = "#fff"; c.lineWidth = 8; c.lineCap = "round"; c.setLineDash([2, 24]); c.beginPath(); for (let u = 0; u <= Math.min(1, k); u += 0.02) { const [x, y] = p(u); u ? c.lineTo(x, y) : c.moveTo(x, y); } c.globalAlpha = 1 - had((k - 0.9) / 0.4); c.stroke(); c.setLineDash([]);
      const [x, y] = p(k), [x2, y2] = p(k + 0.02); c.globalAlpha = 1; c.translate(x, y); c.rotate(Math.atan2(y2 - y, x2 - x) + Math.PI / 2); c.scale(2.7, 2.7); c.fillStyle = "#ef6c3b"; c.fill(new Path2D("M0-60C8-60 11-44 11-28L62 10V24L11 8V38L26 52V62L0 54L-26 62V52L-11 38V8L-62 24V10L-11-28C-11-44-8-60 0-60Z"));
    },
  };
  const mulaTeks = { langsir: 2.1, pudar: 2, bulat: 1.9, angkat: 2.2, ombak: 1.9, filem: 3.2, kapal: 2.9 };

  /* V11: tarian bermula 0.82 s supaya ayunan jatuh pada ketukan lagu (96 BPM) */
  const tarian = (c, st, t, contoh, s) => {
    const p = had((t - 8.6) / 2.1), td = Math.max(0, t - 0.82);
    c.setTransform(s, 0, 0, s, 0, 0); c.globalAlpha = 1;
    MI.tari.adegan(c, st.tari, td, p, { y: 1668, s: 0.93 });
    MI.zarah(c, W, H, t, st.ds.zarah, st.ds.warnaZarah, 18);
    const m = 1 - had((p - 0.02) / 0.24);
    if (m > 0) { c.save(); c.globalAlpha = m; c.translate(0, -(1 - m) * 90); teks(c, st.muka, t - 2.5, "naik"); c.restore(); }
    teks(c, st.butir, t - 10, "naik");
    const g = 1 - lembut(t / 1.1); if (g > 0) { c.globalAlpha = g; c.fillStyle = st.ds.warna.gelap; c.fillRect(0, 0, W, H); }
    c.setTransform(s, 0, 0, s, 0, 0); c.globalAlpha = 1;
    if (contoh) tandaContoh(c);
  };
  const tandaContoh = (c) => { c.save(); c.globalAlpha = 0.9; c.fillStyle = "rgba(20,20,20,.72)"; c.fillRect(0, H - 62, W, 62); c.restore(); MI.teksKanvas(c, { s: "CONTOH · MUNIR INVITE", x: 500, y: H - 20, z: 28, zz: 28, ls: 5, font: "Jost", wt: 500, c: "#fff", a: "middle" }); };

  /* Lukis satu bingkai pada masa t (saat) ke kanvas bersaiz apa-apa (9:16). */
  MI.videoLukis = (c, st, t, contoh = false) => {
    const { v, ds } = st, s = c.canvas.width / W;
    if (st.tari) return tarian(c, st, t, contoh, s);
    c.setTransform(s, 0, 0, s, 0, 0); c.globalAlpha = 1;
    c.fillStyle = ds.warna.latar; c.fillRect(0, 0, W, H);
    const T2 = 9; /* mula babak butiran */
    if (t < T2 + 1.2) {
      st.lapis.forEach((im, i) => {
        if (v.wau && i === 2) { /* wau masuk dari bawah kanan dan melayang */
          const k = ease((t - 1.4) / 2.4); lukisLapis(c, im, { x: (1 - k) * 760 + Math.sin(t * 1.1) * 26, y: (1 - k) * 900 + Math.sin(t * 1.7) * 20, r: (1 - k) * 0.7 + Math.sin(t * 1.3) * 0.05, py: 0.265, s: 0.5 + 0.5 * k });
        } else lukisLapis(c, im, v.wau && i === 3 ? { y: (1 - ease((t - 1.6) / 1)) * 130 } : v.gerak(i, t));
        if (i === 0 && ds.zarah === "bintang") MI.zarah(c, W, H, t, "bintang", null, 30);
      });
      /* teks tiket ikut kad naik */
      const m = mulaTeks[v.masuk];
      if (v.id === "V07" && t > 3) { c.save(); c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 9); c.fillStyle = "#fffbe0"; const my = H * 0.41 - H * 0.135, mh = H * 0.27; for (let i = 0; i <= 17; i++) if ((i + Math.floor(t * 5)) % 2) { c.beginPath(); c.arc(130 + (i * 740) / 17, my, 12, 0, TAU); c.arc(130 + (i * 740) / 17, my + mh, 12, 0, TAU); c.fill(); } c.restore(); }
      teks(c, st.muka, t - m, v.teks);
      if (ds.zarah && ds.zarah !== "bintang") MI.zarah(c, W, H, t, ds.zarah, ds.warnaZarah, 24);
      c.save(); MASUK[v.masuk](c, st, t); c.restore();
    }
    if (t > T2) {
      const k = lembut((t - T2) / 1.1);
      c.save();
      if (["bulat", "filem"].includes(v.masuk)) { c.beginPath(); c.arc(500, H / 2, 0.1 + k * 1100, 0, TAU); c.clip(); }
      else if (["langsir", "kapal"].includes(v.masuk)) { c.beginPath(); c.rect(0, 0, k * 500, H); c.rect(W - k * 500, 0, 500, H); c.clip(); }
      else if (["angkat", "ombak"].includes(v.masuk)) { c.beginPath(); c.moveTo(0, H + 60); for (let x = 0; x <= W; x += 20) c.lineTo(x, H + 60 - k * (H + 120) + Math.sin(x / 110 + t * 3) * (v.masuk === "ombak" ? 40 : 0)); c.lineTo(W, H + 60); c.clip(); }
      else c.globalAlpha = k;
      const g = c.createRadialGradient(500, H * 0.46, 80, 500, H * 0.46, 1100); g.addColorStop(0, ds.warna.latar === "#fbd9bd" ? "#15616d" : ds.id === "T13" ? "#2b7459" : ds.id === "T18" ? "#1f5688" : ds.id === "T17" ? "#1f4e58" : ds.id === "T15" ? "#3b3033" : ds.warna.latar); g.addColorStop(1, ds.warna.gelap);
      c.fillStyle = g; c.fillRect(0, 0, W, H); corak(c, st, 0.09);
      c.strokeStyle = st.ak; c.lineWidth = 2.5; c.strokeRect(62, 62, W - 124, H - 124); c.lineWidth = 1; c.strokeRect(76, 76, W - 152, H - 152);
      const u = ease((t - T2 - 0.5) / 1); c.save(); c.globalAlpha *= u; c.translate(500, 330); c.scale(0.5 + 0.5 * u, 0.5 + 0.5 * u); c.drawImage(st.motif, -160, -160, 320, 320); c.restore();
      c.strokeRect(500 - 170 * ease((t - T2 - 1.3) / 1), 1040, 340 * ease((t - T2 - 1.3) / 1), 1);
      teks(c, st.butir, t - T2 - 0.7, "naik");
      MI.zarah(c, W, H, t, ds.zarah === "burung" || ds.zarah === "awan" ? "emas" : ds.zarah, ds.warnaZarah, 14);
      c.restore();
    }
    c.setTransform(s, 0, 0, s, 0, 0); c.globalAlpha = 1;
    if (contoh) tandaContoh(c);
  };
})();
