/* Munir Invite — data majlis, susunan teks, lukisan SVG/kanvas dan PDF. */
(function () {
  "use strict";
  const MI = window.MI;
  const HARI = ["Ahad", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"];
  const BULAN = ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"];

  MI.contoh = (design) => ({
    d: design.id, a: design.contoh[0], b: design.contoh[1],
    penuhA: `Nur ${design.contoh[0]} binti Abdullah`, penuhB: `Muhammad ${design.contoh[1]} bin Ismail`,
    tuanRumah: "Abdullah bin Hassan\n& Rohana binti Yusof",
    tarikh: "2027-08-07", masa: "11:00 pagi – 4:00 petang", mula: "11:00", tamat: "16:00",
    tempat: "Dewan Seri Cinta", alamat: "Jalan Contoh 1, 50000 Kuala Lumpur",
    aturcara: [["11:00 pagi", "Ketibaan tetamu & jamuan"], ["12:30 tengah hari", "Ketibaan pengantin"], ["1:00 petang", "Makan beradab"], ["4:00 petang", "Majlis bersurai"]],
    hubungi: [["Abdullah (bapa)", ""], ["Rohana (ibu)", ""]],
    peta: "", waze: "", muzik: "", lunas: 0,
  });

  MI.tarikh = (iso) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    if (!m) return { titik: "Tarikh", panjang: "Tarikh majlis", pendek: "—", hari2: "—", bulan: "", tahun: "", namaHari: "" };
    const y = +m[1], b = +m[2], h = +m[3], w = new Date(y, b - 1, h).getDay();
    return { titik: `${m[3]} · ${m[2]} · ${m[1]}`, panjang: `${HARI[w]}, ${h} ${BULAN[b - 1]} ${y}`, pendek: `${m[3]}/${m[2]}/${m[1].slice(2)}`, hari2: m[3], bulan: BULAN[b - 1], tahun: m[1], namaHari: HARI[w] };
  };

  /* pautan pendek: data majlis dalam base64url */
  MI.kod = (o) => { const b = new TextEncoder().encode(JSON.stringify(o)); let s = ""; b.forEach((c) => (s += String.fromCharCode(c))); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  MI.nyahkod = (s) => { const b = atob(s.replace(/-/g, "+").replace(/_/g, "/")); return JSON.parse(new TextDecoder().decode(Uint8Array.from(b, (c) => c.charCodeAt(0)))); };

  /* Baca data dari ?id= (fail pelanggan), #k= (kod) atau contoh ikut ?d= */
  MI.bacaData = async (akar) => {
    const q = new URLSearchParams(location.search);
    const kod = new URLSearchParams(location.hash.slice(1)).get("k"); /* selepas # supaya butiran tidak dihantar ke pelayan */
    let data = null;
    if (/^[a-z0-9-]+$/i.test(q.get("id") || "")) {
      const r = await fetch(`${akar}pelanggan/${q.get("id")}.json`, { cache: "no-cache" });
      if (!r.ok) throw new Error("Kad ini belum tersedia. Semak semula pautan anda.");
      data = await r.json();
    } else if (kod) {
      try { data = MI.nyahkod(kod); } catch { throw new Error("Pautan kad tidak lengkap. Salin semula pautan penuh."); }
    }
    const design = MI.design(data?.d || q.get("d")) || MI.designs[0];
    return { design, contoh: !data, data: { ...MI.contoh(design), ...(data ? { aturcara: [], hubungi: [], tuanRumah: "", penuhA: "", penuhB: "", alamat: "" } : {}), ...(data || {}), d: design.id } };
  };

  MI.muatFon = async (design) => {
    const s = new Set(design.teks(1600, MI.contoh(design), MI.tarikh("2027-08-07")).map((t) => `${t.st || "normal"} ${t.wt} 40px "${t.font}"`));
    const b = design.fon.badan;
    s.add(`500 40px "${b}"`); s.add(`700 40px "${b}"`); s.add(`${design.fon.wt} 40px "${design.fon.tajuk}"`);
    s.add(`600 40px "Jost"`);
    await Promise.all([...s].map((x) => document.fonts.load(x, "Aa&").catch(() => {})));
    await document.fonts.load('40px "Amiri"', "بسم").catch(() => {});
  };

  /* ---------- ukuran & lukisan teks ---------- */
  const uk = document.createElement("canvas").getContext("2d");
  const fonStr = (t, z) => `${t.st || "normal"} ${t.wt} ${z}px "${t.font}", serif`;
  const lebar = (t, z) => { uk.font = fonStr(t, z); return uk.measureText(t.s).width + (t.ls ? t.ls * (z / t.z) * Math.max(0, t.s.length - 1) : 0); };
  MI.padan = (t) => { const w = lebar(t, t.z); return w > t.w ? (t.z * t.w) / w : t.z; };
  /* dua nama dalam satu kad mesti sama saiz */
  MI.susun = (design, H, data) => {
    const list = design.teks(H, data, MI.tarikh(data.tarikh)).filter((t) => t.s);
    list.forEach((t) => (t.zz = MI.padan(t)));
    const n = list.filter((t) => t.n);
    const z = Math.min(...n.map((t) => t.zz));
    n.forEach((t) => (t.zz = z));
    return list;
  };

  const xml = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  MI.teksSVG = (list) => list.map((t, i) => `<text class="tk" style="--i:${i}" x="${t.x}" y="${t.y}" text-anchor="${t.a}" font-family="'${t.font}',serif" font-size="${t.zz}" font-weight="${t.wt}" font-style="${t.st || "normal"}" letter-spacing="${t.ls ? (t.ls * t.zz) / t.z : 0}" fill="${t.c}">${xml(t.s)}</text>`).join("");

  MI.teksKanvas = (ctx, t, alpha = 1, dy = 0) => {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.fillStyle = t.c;
    ctx.font = fonStr(t, t.zz);
    ctx.textBaseline = "alphabetic";
    const ls = t.ls ? (t.ls * t.zz) / t.z : 0;
    if (!ls) {
      ctx.textAlign = { middle: "center", start: "left", end: "right" }[t.a];
      ctx.fillText(t.s, t.x, t.y + dy);
    } else {
      ctx.textAlign = "left";
      const chars = [...t.s], w = ctx.measureText(t.s).width + ls * (chars.length - 1);
      let x = t.a === "middle" ? t.x - w / 2 : t.a === "end" ? t.x - w : t.x;
      chars.forEach((c, i) => { ctx.fillText(c, x + ctx.measureText(chars.slice(0, i).join("")).width + ls * i, t.y + dy); });
    }
    ctx.restore();
  };

  const bungkusSVG = (inner, H, px) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1000 ${H}" width="${px}" height="${Math.round((px * H) / 1000)}">${inner}</svg>`;
  MI.imejLapisan = (inner, H, px) => new Promise((ok, no) => {
    const im = new Image();
    const u = URL.createObjectURL(new Blob([bungkusSVG(inner, H, px)], { type: "image/svg+xml" }));
    im.onload = () => { const c = document.createElement("canvas"); c.width = px; c.height = Math.round((px * H) / 1000); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c); };
    im.onerror = () => no(new Error("Seni kad gagal dilukis."));
    im.src = u;
  });

  MI.tandaAir = (ctx, w, h, teks = "CONTOH · MUNIR INVITE") => {
    ctx.save();
    ctx.translate(w / 2, h / 2); ctx.rotate(-Math.PI / 5);
    ctx.font = `700 ${w * 0.052}px "Jost", sans-serif`; ctx.textAlign = "center";
    ctx.lineWidth = w * 0.0022;
    for (let i = -4; i <= 4; i++) { ctx.fillStyle = "rgba(255,255,255,.34)"; ctx.strokeStyle = "rgba(0,0,0,.2)"; const x = i % 2 ? w * 0.2 : -w * 0.2; ctx.strokeText(teks, x, i * h * 0.17); ctx.fillText(teks, x, i * h * 0.17); }
    ctx.restore();
  };

  /* ---------- kad cetak ----------
     Saiz siap 5 × 7 inci (127 × 178 mm) + bleed 3 mm setiap sisi, 300 dpi. */
  MI.CETAK = { lebar: 127, tinggi: 178, bleed: 3, dpi: 300 };
  const bungkusTeks = (s, font, z, wt, st, maks) => {
    uk.font = `${st} ${wt} ${z}px "${font}", serif`;
    const out = [];
    s.split("\n").forEach((p) => { let l = ""; p.split(/\s+/).forEach((k) => { const c = l ? l + " " + k : k; if (uk.measureText(c).width > maks && l) { out.push(l); l = k; } else l = c; }); out.push(l); });
    return out;
  };

  MI.lukisDepan = async (design, data, px) => {
    const K = MI.CETAK, H = 1000 * ((K.tinggi + 2 * K.bleed) / (K.lebar + 2 * K.bleed));
    const c = document.createElement("canvas"); c.width = px; c.height = Math.round((px * H) / 1000);
    const x = c.getContext("2d");
    for (const l of design.seni(H)) x.drawImage(await MI.imejLapisan(l, H, px), 0, 0);
    x.scale(px / 1000, px / 1000);
    MI.susun(design, H, data).forEach((t) => MI.teksKanvas(x, t));
    if (!data.lunas) MI.tandaAir(x, 1000, H);
    return c;
  };

  MI.lukisBelakang = async (design, data, px) => {
    const K = MI.CETAK, H = 1000 * ((K.tinggi + 2 * K.bleed) / (K.lebar + 2 * K.bleed)), w = design.warna, { G, at } = MI.svg;
    const c = document.createElement("canvas"); c.width = px; c.height = Math.round((px * H) / 1000);
    const x = c.getContext("2d");
    const seni = `<rect width="1000" height="${H}" fill="${w.kertas}"/>` + `<g opacity=".1">${Array.from({ length: 5 }, (_, i) => [0, 1].map((j) => G(at(100 + i * 200, j ? H - 34 : 34, 1.7), design.motif(w.aksenKertas))).join("")).join("")}</g>` +
      `<rect x="58" y="58" width="884" height="${H - 116}" fill="none" stroke="${w.aksenKertas}" stroke-width="2.4"/><rect x="68" y="68" width="864" height="${H - 136}" fill="none" stroke="${w.aksenKertas}" stroke-width="1"/>`;
    const dal = await MI.imejLapisan(seni, H, px);
    /* Kira tinggi dulu, kecilkan sedikit kalau maklumat panjang. */
    const t = MI.tarikh(data.tarikh), bd = design.fon.badan, tj = design.fon.tajuk;
    const blok = (k) => {
      const o = []; let y = 0;
      const tulis = (s, z, font, wt, col, gap = 0, st = "normal", lh = 1.28, maks = 780) => { if (!s) return; y += gap * k; bungkusTeks(s, font, z * k, wt, st, maks).forEach((l) => { y += z * k * lh; o.push({ s: l, x: 500, y, z: z * k, zz: z * k, font, wt, c: col, a: "middle", st, w: 9999 }); }); };
      const motif = (gap, s) => { y += (gap + 38 * s) * k; o.push({ m: 1, y, s: s * k }); y += 38 * s * k; };
      tulis("بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", 44, "Amiri", 400, w.aksenKertas, 0, "normal", 1.3);
      motif(36, 0.72);
      const ada = data.tuanRumah.trim();
      if (ada) { tulis(ada, 40, bd, 700, w.tintaKertas, 6); }
      tulis((ada ? "dengan penuh kesyukuran" : "Dengan penuh kesyukuran, kami") + " mempersilakan Dato’ / Datin / Tuan / Puan / Encik / Cik seisi keluarga ke majlis perkahwinan" + (ada ? " anakanda kami" : ""), 30, bd, 500, w.tintaKertas, 16, "normal", 1.35, 720);
      const skr = ["Great Vibes", "Parisienne", "Sacramento", "Pinyon Script"].includes(tj);
      const zn = skr ? 66 : 46;
      tulis(data.penuhA || data.a, zn, tj, design.fon.wt, w.aksenKertas, 18, "normal", 1.2, 800);
      tulis("dengan", 28, bd, 500, w.tintaKertas, 0);
      tulis(data.penuhB || data.b, zn, tj, design.fon.wt, w.aksenKertas, 0, "normal", 1.2, 800);
      tulis(t.panjang, 40, bd, 700, w.tintaKertas, 26);
      tulis(data.masa, 32, bd, 500, w.tintaKertas);
      tulis(data.tempat, 38, bd, 700, w.tintaKertas, 14);
      tulis(data.alamat, 28, bd, 500, w.tintaKertas);
      if (data.aturcara?.length) { tulis("Atur cara", 32, bd, 700, w.aksenKertas, 22); data.aturcara.forEach(([m, a]) => tulis(`${m}  ·  ${a}`, 27, bd, 500, w.tintaKertas)); }
      const hb = (data.hubungi || []).filter(([n]) => n);
      if (hb.length) { tulis("Hubungi", 32, bd, 700, w.aksenKertas, 18); hb.forEach(([n, p]) => tulis(p ? `${n}  ·  ${p}` : n, 27, bd, 500, w.tintaKertas)); }
      return { o, y };
    };
    let k = 1, b = blok(k); const maks = H - 210;
    while (b.y > maks && k > 0.55) { k -= 0.03; b = blok(k); }
    x.drawImage(dal, 0, 0);
    x.scale(px / 1000, px / 1000);
    const y0 = (H - b.y) / 2;
    const m = await MI.imejLapisan(`<g transform="translate(500 500)">${G("scale(4)", design.motif(w.aksenKertas))}</g>`, 1000, 1000);
    b.o.forEach((e) => { if (e.m) { const s = 250 * e.s; x.drawImage(m, 500 - s, y0 + e.y - s, s * 2, s * 2); } else MI.teksKanvas(x, { ...e, y: y0 + e.y }); });
    if (!data.lunas) MI.tandaAir(x, 1000, H);
    return c;
  };

  /* PDF ringkas: satu imej JPEG setiap halaman, dengan TrimBox & BleedBox. */
  MI.pdf = async (kanvas) => {
    const K = MI.CETAK, pt = 72 / 25.4, w = (K.lebar + 2 * K.bleed) * pt, h = (K.tinggi + 2 * K.bleed) * pt, b = K.bleed * pt;
    const enc = new TextEncoder(), parts = [], off = []; let len = 0;
    const tambah = (d) => { const u = typeof d === "string" ? enc.encode(d) : d; parts.push(u); len += u.length; };
    const obj = (n, d) => { off[n] = len; tambah(`${n} 0 obj\n`); (Array.isArray(d) ? d : [d]).forEach(tambah); tambah("\nendobj\n"); };
    tambah("%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n");
    const n = kanvas.length;
    obj(1, "<</Type/Catalog/Pages 2 0 R>>");
    obj(2, `<</Type/Pages/Count ${n}/Kids[${kanvas.map((_, i) => `${3 + i * 3} 0 R`).join(" ")}]>>`);
    for (let i = 0; i < n; i++) {
      const c = kanvas[i], j = new Uint8Array(await (await new Promise((r) => c.toBlob(r, "image/jpeg", 0.94))).arrayBuffer());
      const s = `q ${w.toFixed(3)} 0 0 ${h.toFixed(3)} 0 0 cm /I Do Q`, a = 3 + i * 3;
      obj(a, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${w.toFixed(3)} ${h.toFixed(3)}]/BleedBox[0 0 ${w.toFixed(3)} ${h.toFixed(3)}]/TrimBox[${b.toFixed(3)} ${b.toFixed(3)} ${(w - b).toFixed(3)} ${(h - b).toFixed(3)}]/Resources<</XObject<</I ${a + 1} 0 R>>>>/Contents ${a + 2} 0 R>>`);
      obj(a + 1, [`<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>\nstream\n`, j, "\nendstream"]);
      obj(a + 2, `<</Length ${s.length}>>\nstream\n${s}\nendstream`);
    }
    const x = len, tot = 3 + n * 3;
    tambah(`xref\n0 ${tot}\n0000000000 65535 f \n` + Array.from({ length: tot - 1 }, (_, i) => `${String(off[i + 1]).padStart(10, "0")} 00000 n \n`).join("") + `trailer\n<</Size ${tot}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
    return new Blob(parts, { type: "application/pdf" });
  };
  MI.PX_CETAK = Math.round(((MI.CETAK.lebar + 2 * MI.CETAK.bleed) / 25.4) * MI.CETAK.dpi);

  MI.simpan = (blob, nama) => { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nama; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); };
  MI.slug = (d) => `${d.a}-${d.b}`.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "kad";
})();
