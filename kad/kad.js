(async function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const kad = $("#kad");
  const e = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const urlSelamat = (u) => (/^https:\/\//i.test(u || "") ? u : "");
  const fon = (tel) => { const n = String(tel || "").replace(/\D/g, ""); return n.startsWith("0") ? "6" + n : n; };

  let D;
  try { D = await MI.bacaData("../"); }
  catch (x) { kad.innerHTML = `<p class="ralat">${e(x.message)}</p>`; kad.removeAttribute("aria-busy"); return; }
  const { design: ds, data, contoh } = D, w = ds.warna, t = MI.tarikh(data.tarikh);
  const penuh = data.ciri !== "asas";
  await MI.muatFon(ds);

  document.title = `${data.a} & ${data.b} — ${t.panjang}`;
  const gaya = document.body.style;
  const krim = ds.id === "T06" ? "#f6e3b4" : "#fdf6e6";
  Object.entries({ latar: w.latar, gelap: w.gelap, tinta: w.tinta, aksen: w.aksen, kertas: w.kertas, "tinta-k": w.tintaKertas, "aksen-k": w.aksenKertas, krim, tajuk: `"${ds.fon.tajuk}"`, badan: `"${ds.fon.badan}"`, wt: ds.fon.wt, bucu: ["T16", "T17", "T12"].includes(ds.id) ? "0" : "999px", "bucu-k": ds.id === "T16" ? "0" : "10px" }).forEach(([k, v]) => gaya.setProperty("--" + k, v));
  document.querySelector('meta[name="theme-color"]') || document.head.insertAdjacentHTML("beforeend", `<meta name="theme-color" content="${w.gelap}">`);

  const hias = `<svg class="hias" viewBox="-75 -30 150 60" aria-hidden="true">${ds.motif(w.aksenKertas)}</svg>`;
  const corak = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="-48 -48 96 96"><g transform="scale(.8)">${ds.motif(krim)}</g></svg>`)}")`;
  const carian = encodeURIComponent([data.tempat, data.alamat].filter(Boolean).join(", "));
  const peta = urlSelamat(data.peta) || `https://www.google.com/maps/search/?api=1&query=${carian}`;
  const waze = urlSelamat(data.waze) || `https://waze.com/ul?q=${carian}&navigate=yes`;
  const hub = (data.hubungi || []).filter(([n]) => n);
  const utama = fon(hub.find(([, p]) => p)?.[1]);
  const ikon = {
    muzik: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    kal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 2v5M16 2v5"/>',
    lok: '<path d="M12 22s7-7.5 7-12.500a7 7 0 1 0-14 0C5 14.5 12 22 12 22Z"/><circle cx="12" cy="9.500" r="2.500"/>',
    rsvp: '<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',
  };
  const sv = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ikon[k]}</svg>`;
  const lagu = penuh ? data.muzik || window.LAGU_UTAMA || ds.muzik : "";

  kad.className = `belum belum-bar s-${ds.susun}${["Great Vibes", "Parisienne", "Sacramento", "Pinyon Script"].includes(ds.fon.tajuk) ? " skrip" : ""}`;
  if (contoh) kad.classList.add("ada-demo");
  kad.innerHTML = `
    ${contoh ? `<div class="demo"><span>Contoh ${ds.id} · ${e(ds.nama)}</span><a href="../index.html?rekaan=${ds.id}#order">Tempah design ini</a></div>` : ""}
    <div class="gerbang g-${ds.buka}">
      ${ds.buka === "jubin" ? `<div class="kotak">${Array.from({ length: 45 }, (_, i) => `<i style="--k:${(i % 5) + ((i / 5) | 0) * 3}"></i>`).join("")}</div>` : ""}
      <div class="daun d1"><div class="corak"></div></div><div class="daun d2"><div class="corak"></div></div>
      <div class="tengah">
        <button class="meterai" type="button" aria-label="Buka jemputan ${e(data.a)} dan ${e(data.b)}"><b>${e([...data.a][0])} & ${e([...data.b][0])}</b></button>
        <p>Anda dijemput ke majlis perkahwinan ${e(data.a)} &amp; ${e(data.b)}</p>
        <button class="buka-btn" type="button">Buka jemputan</button>
      </div>
    </div>
    ${ds.tari ? '<div class="pentas" id="pentas">' : ""}<header class="muka" id="muka" role="img" aria-label="${e(`${data.a} & ${data.b}, ${t.panjang}, ${data.tempat}`)}"></header>${ds.tari ? "</div>" : ""}
    <div class="isi">
      <section>
        <p class="bismillah" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>${hias}
        ${data.tuanRumah ? `<p class="tuan">${e(data.tuanRumah)}</p>` : ""}
        <p class="ayat">${data.tuanRumah ? "dengan penuh kesyukuran" : "Dengan penuh kesyukuran, kami"} mempersilakan Dato’ / Datin / Tuan / Puan / Encik / Cik seisi keluarga ke majlis perkahwinan${data.tuanRumah ? " anakanda kami" : ""}</p>
        <p class="nama">${e(data.penuhA || data.a)}</p><p class="ayat" style="margin-block:6px">dengan</p><p class="nama">${e(data.penuhB || data.b)}</p>
      </section>
      <section id="butiran">
        <h2>Butiran majlis</h2>
        <dl class="butir"><div><dt>Tarikh</dt><dd>${e(t.panjang)}</dd></div><div><dt>Masa</dt><dd>${e(data.masa)}</dd></div><div><dt>Tempat</dt><dd>${e(data.tempat)}<small>${e(data.alamat)}</small></dd></div></dl>
        <div class="pautan"><a class="btn penuh" href="${e(peta)}" target="_blank" rel="noreferrer">Google Maps</a><a class="btn" href="${e(waze)}" target="_blank" rel="noreferrer">Waze</a></div>
      </section>
      ${penuh ? `<section><h2>Menghitung hari</h2><div class="kira" role="timer">${["hari", "jam", "minit", "saat"].map((x) => `<div><b data-k="${x}">0</b><small>${x}</small></div>`).join("")}</div></section>` : ""}
      ${data.aturcara?.length ? `<section><h2>Atur cara</h2><ul class="cara">${data.aturcara.map(([m, a]) => `<li><b>${e(m)}</b><span>${e(a)}</span></li>`).join("")}</ul></section>` : ""}
      ${penuh && (contoh || data.galeri?.length) ? `<section><h2>Galeri</h2><div class="galeri">${contoh ? "<div>Foto anda di sini</div><div>Foto 2</div><div>Foto 3</div>" : data.galeri.filter(urlSelamat).map((g) => `<img src="${e(g)}" alt="Foto ${e(data.a)} dan ${e(data.b)}" loading="lazy">`).join("")}</div></section>` : ""}
      <section id="rsvp"><h2>Sahkan kehadiran</h2>
        <form class="borang"><label>Nama anda<input name="nama" required autocomplete="name"></label>
          <label>Kehadiran<select name="hadir"><option>Hadir</option><option>Tidak dapat hadir</option></select></label>
          <label>Bilangan tetamu<input name="bil" type="number" min="1" max="30" value="2" inputmode="numeric"></label>
          <label>Ucapan (pilihan)<textarea name="ucap" rows="3"></textarea></label>
          <button class="btn penuh" type="submit">Hantar melalui WhatsApp</button></form></section>
      ${hub.length ? `<section><h2>Hubungi</h2>${hub.map(([n, p]) => `<div class="orang"><strong>${e(n)}</strong>${p ? `<span class="pautan" style="margin-top:4px"><a class="btn" href="tel:${e(p.replace(/[^\d+]/g, ""))}">Telefon</a><a class="btn" href="https://wa.me/${fon(p)}" target="_blank" rel="noreferrer">WhatsApp</a></span>` : ""}</div>`).join("")}</section>` : ""}
      ${ds.tari ? '<canvas class="tari-akhir" width="720" height="640" aria-hidden="true"></canvas>' : ""}<p class="kaki">Kehadiran dan doa restu anda amat kami hargai.<br><a href="../index.html">Kad oleh Munir Invite</a></p>
    </div>
    <nav class="bar" aria-label="Pintasan">
      ${lagu ? `<button type="button" id="b-muzik" aria-pressed="false">${sv("muzik")}<span class="off">Main lagu</span><span class="on">Henti lagu</span></button>` : ""}
      <button type="button" id="b-kal">${sv("kal")}Kalendar</button><a href="#butiran">${sv("lok")}Lokasi</a><a href="#rsvp">${sv("rsvp")}RSVP</a>
    </nav><div class="nota" role="status"></div>`;
  kad.querySelectorAll(".corak").forEach((c) => (c.style.backgroundImage = corak));
  kad.removeAttribute("aria-busy");
  document.body.classList.add("kunci");

  const nota = $(".nota"); let nt;
  const maklum = (s) => { nota.textContent = s; nota.classList.add("ada"); clearTimeout(nt); nt = setTimeout(() => nota.classList.remove("ada"), 3200); };

  /* muka depan */
  const muka = $("#muka"); let H = 0, kv, cx;
  /* T21: satu kanvas untuk semua; skrol menggerakkan peralihan malam → kertas */
  const tenang = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let tariMula = performance.now(), pentas = null, mukaTeks, awal, petunjuk;
  const lukisTari = async (h) => {
    const v = `viewBox="0 0 1000 ${h}" preserveAspectRatio="xMidYMid slice"`;
    muka.innerHTML = `<canvas aria-hidden="true"></canvas><svg class="lapis teks-tari" ${v} aria-hidden="true">${MI.teksSVG(MI.susun(ds, h, data))}</svg>
      <div class="awal" aria-hidden="true"><p>Simpan tarikh ini</p><strong style="--n:${`${+t.hari2} ${t.bulan} ${t.tahun}`.length}">${e(`${+t.hari2 || t.hari2} ${t.bulan} ${t.tahun}`)}</strong><p>${e(t.namaHari)}<br>${e(data.masa)}</p><b>${e(data.tempat)}</b></div>
      <p class="petunjuk" aria-hidden="true">Skrol untuk butiran<svg viewBox="0 0 24 24"><path d="m5 9 7 7 7-7"/></svg></p>`;
    kv = $("canvas", muka); mukaTeks = $(".teks-tari", muka); awal = $(".awal", muka); petunjuk = $(".petunjuk", muka);
    const px = Math.min(1080, Math.round(muka.clientWidth * Math.min(2, devicePixelRatio || 1)));
    kv.width = px; kv.height = Math.round((px * muka.clientHeight) / muka.clientWidth); cx = kv.getContext("2d");
    pentas = await MI.tari.sedia(ds, h, px);
  };
  const lukis = () => {
    const h = Math.max(1400, Math.min(2300, Math.round((1000 * muka.clientHeight) / muka.clientWidth)));
    if (Math.abs(h - H) < 30) return; /* bar alamat telefon turun naik: abaikan */
    H = h;
    if (ds.tari) return lukisTari(h).catch(() => maklum("Animasi gagal dimuatkan. Cuba muat semula halaman."));
    const v = `viewBox="0 0 1000 ${H}" preserveAspectRatio="xMidYMid slice"`;
    muka.innerHTML = ds.seni(H).map((l, i) => `<svg class="lapis l${i}" ${v} aria-hidden="true">${l}</svg>`).join("") + `<canvas aria-hidden="true"></canvas><svg class="lapis" ${v} aria-hidden="true">${MI.teksSVG(MI.susun(ds, H, data))}</svg>`;
    kv = $("canvas", muka); const p = Math.min(2, devicePixelRatio || 1);
    kv.width = muka.clientWidth * p; kv.height = muka.clientHeight * p; cx = kv.getContext("2d");
  };
  lukis(); addEventListener("resize", lukis);

  /* zarah hanya bergerak bila muka depan kelihatan */
  let nampak = true; const mula = performance.now();
  new IntersectionObserver(([x]) => (nampak = x.isIntersecting)).observe(muka);
  if (ds.tari) {
    const ruang = $("#pentas"), kecil = $(".tari-akhir"), kc = kecil.getContext("2d"); let akhirNampak = false, lalu = 0, lambat = 0;
    new IntersectionObserver(([x]) => (akhirNampak = x.isIntersecting)).observe(kecil);
    const had = (x) => Math.max(0, Math.min(1, x));
    (function gelung(n) {
      requestAnimationFrame(gelung);
      if (document.hidden || n - lalu < 30 || !pentas) return;
      /* telefon perlahan: kecilkan kanvas supaya tarian kekal lancar */
      const jeda = n - lalu; lalu = n; lambat = jeda > 58 && jeda < 500 ? lambat + 1 : Math.max(0, lambat - 0.5);
      if (lambat > 9 && kv.width > 420) { kv.width = Math.round(kv.width * 0.72); kv.height = Math.round((kv.width * muka.clientHeight) / muka.clientWidth); lambat = 0; }
      const tt = tenang ? 6 : Math.max(0, (n - tariMula) / 1000 - 0.82);
      if (nampak) {
        const p = had((Math.min(0, innerHeight - 62 - muka.offsetHeight) - ruang.getBoundingClientRect().top) / Math.max(1, ruang.offsetHeight - muka.offsetHeight)), s = Math.max(kv.width / 1000, kv.height / H);
        cx.setTransform(s, 0, 0, s, (kv.width - 1000 * s) / 2, (kv.height - H * s) / 2);
        MI.tari.adegan(cx, pentas, tt, p, { y: H * 0.955, s: Math.min(1, (H * 0.41) / 680) });
        if (!tenang) MI.zarah(cx, 1000, H, (n - mula) / 1000, ds.zarah, ds.warnaZarah, 15);
        mukaTeks.style.opacity = 1 - had(p / 0.26); mukaTeks.style.transform = `translateY(${-p * 26}%)`;
        const k = had((p - 0.62) / 0.26); awal.style.opacity = k; awal.style.transform = `translateY(${(1 - k) * 34}px)`; petunjuk.style.opacity = 1 - had(p / 0.12);
      }
      if (akhirNampak) {
        kc.setTransform(1, 0, 0, 1, 0, 0); kc.clearRect(0, 0, 720, 640);
        const g = kc.createRadialGradient(360, 320, 200, 360, 320, 318); g.addColorStop(0, "#1f555a"); g.addColorStop(1, "#0f3036"); kc.fillStyle = g; kc.beginPath(); kc.arc(360, 320, 310, 0, 7); kc.fill();
        kc.save(); kc.clip(); kc.fillStyle = MI.tari.KERTAS; kc.beginPath(); kc.arc(360, 300, 222, 0, 7); kc.fill(); kc.fillStyle = "#123a3e"; kc.beginPath(); kc.ellipse(360, 640, 420, 110, 0, 0, 7); kc.fill();
        kc.translate(360, 566); kc.scale(0.7, 0.7); MI.tari.kanvas(kc, MI.tari.rupa(Math.floor((tenang ? 6 : 5.2 + (n - mula) / 1000) * 15) / 15)); kc.restore();
      }
    })(mula);
    /* setiap bahagian muncul perlahan bila sampai */
    const bhg = kad.querySelectorAll(".isi section, .tari-akhir");
    bhg.forEach((x) => { const h2 = $("h2", x); if (h2) h2.insertAdjacentHTML("beforebegin", hias); });
    if (!tenang) { const io = new IntersectionObserver((xs) => xs.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("nampak"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -14% 0px" }); bhg.forEach((x) => { x.classList.add("muncul"); io.observe(x); }); }
  } else if (ds.zarah && !matchMedia("(prefers-reduced-motion: reduce)").matches)
    (function gelung(n) { if (nampak && !document.hidden) { const s = kv.width / 1000; cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, kv.width, kv.height); cx.scale(s, s); MI.zarah(cx, 1000, kv.height / s, (n - mula) / 1000, ds.zarah, ds.warnaZarah, 16); } requestAnimationFrame(gelung); })(mula);

  /* muzik */
  const audio = lagu ? new Audio(urlSelamat(lagu) || `../muzik/preview/${encodeURIComponent(lagu)}.mp3`) : null;
  const bm = $("#b-muzik");
  if (audio) {
    audio.loop = true; audio.preload = "none";
    const st = () => bm.setAttribute("aria-pressed", String(!audio.paused));
    audio.onplay = audio.onpause = st;
    bm.onclick = () => (audio.paused ? audio.play().catch(() => maklum("Lagu tidak dapat dimainkan.")) : audio.pause());
  }

  const g = $(".gerbang");
  const buka = () => {
    if (g.classList.contains("buka")) return;
    g.classList.add("buka"); kad.classList.remove("belum", "belum-bar"); document.body.classList.remove("kunci");
    audio?.play().catch(() => {}); tariMula = performance.now();
    setTimeout(() => g.remove(), 1900);
  };
  g.querySelectorAll("button").forEach((b) => (b.onclick = buka));

  /* kiraan detik */
  const [jm, mn] = (data.mula || "11:00").split(":");
  const sasar = new Date(`${data.tarikh}T${jm}:${mn}:00+08:00`).getTime();
  if (penuh) { const kr = () => { const s = Math.max(0, Math.floor((sasar - Date.now()) / 1000)); const v = { hari: Math.floor(s / 86400), jam: Math.floor(s / 3600) % 24, minit: Math.floor(s / 60) % 60, saat: s % 60 }; for (const k in v) $(`[data-k=${k}]`).textContent = v[k]; }; kr(); setInterval(kr, 1000); }

  /* kalendar */
  $("#b-kal").onclick = () => {
    const f = (d) => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, "");
    const tm = data.tamat ? new Date(`${data.tarikh}T${data.tamat}:00+08:00`).getTime() : sasar + 5 * 36e5;
    const x = (s) => String(s).replace(/([\\;,])/g, "\\$1").replace(/\n/g, "\\n");
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Munir Invite//MS", "BEGIN:VEVENT", `UID:${MI.slug(data)}-${data.tarikh}@munirinvite`, `DTSTAMP:${f(Date.now())}`, `DTSTART:${f(sasar)}`, `DTEND:${f(tm)}`, `SUMMARY:${x(`Majlis ${data.a} & ${data.b}`)}`, `LOCATION:${x(`${data.tempat}, ${data.alamat}`)}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    MI.simpan(new Blob([ics], { type: "text/calendar" }), `${MI.slug(data)}.ics`);
    maklum("Fail kalendar disimpan.");
  };

  $(".borang").onsubmit = (ev) => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    if (!utama) return maklum(contoh ? "Ini kad contoh. Dalam kad sebenar, RSVP terus ke WhatsApp tuan rumah." : "Nombor RSVP belum dimasukkan.");
    const s = [`Assalamualaikum, RSVP majlis ${data.a} & ${data.b}`, `Nama: ${f.get("nama")}`, `Kehadiran: ${f.get("hadir")}`, f.get("hadir") === "Hadir" ? `Bilangan: ${f.get("bil")} orang` : "", f.get("ucap") ? `Ucapan: ${f.get("ucap")}` : ""].filter(Boolean).join("\n");
    window.open(`https://wa.me/${utama}?text=${encodeURIComponent(s)}`, "_blank", "noopener");
  };
})();
