/* Borang butiran majlis — dikongsi oleh cetak.html dan studio.html. */
(function () {
  "use strict";
  const MI = window.MI, { e } = window.TROLI;
  const jam = (s) => { const m = /^(\d{2}):(\d{2})/.exec(s || ""); if (!m) return ""; const h = +m[1]; return `${h % 12 || 12}:${m[2]} ${h < 12 ? "pagi" : h === 12 ? "tengah hari" : h < 19 ? "petang" : "malam"}`; };
  const baris = (s) => (s || "").split("\n").map((l) => l.split("|").map((x) => x.trim())).filter(([a]) => a).map(([a, b]) => [a, b || ""]);
  const F = [
    ["a", "Nama panggilan pasangan pertama", "text", "Aisyah", 1], ["b", "Nama panggilan pasangan kedua", "text", "Hakim", 1],
    ["penuhA", "Nama penuh pertama", "text", "Nur Aisyah binti Abdullah"], ["penuhB", "Nama penuh kedua", "text", "Muhammad Hakim bin Ismail"],
    ["tuanRumah", "Nama ibu bapa / tuan rumah", "area2", "Abdullah bin Hassan\n& Rohana binti Yusof"],
    ["tarikh", "Tarikh majlis", "date", "", 1], ["mula", "Masa mula", "time"], ["tamat", "Masa tamat", "time"],
    ["tempat", "Tempat majlis", "text", "Dewan Seri Cinta", 1], ["alamat", "Alamat", "area2", "Jalan Contoh 1, 50000 Kuala Lumpur"],
    ["aturcara", "Atur cara (masa | acara, satu baris satu)", "area4", "11:00 pagi | Ketibaan tetamu\n12:30 tengah hari | Ketibaan pengantin"],
    ["hubungi", "Hubungi (nama | telefon, satu baris satu)", "area2", "Abdullah | 0123456789"],
  ];
  MI.borang = (akar, { design = "T06", data = null, ubah }) => {
    let d = MI.design(data?.d) || MI.design(design) || MI.designs[0];
    const nilai = (k) => { const v = data?.[k]; return Array.isArray(v) ? v.map((x) => x.filter(Boolean).join(" | ")).join("\n") : v ?? (k === "mula" ? "11:00" : k === "tamat" ? "16:00" : ""); };
    akar.innerHTML = `<fieldset class="pilih-design"><legend>Design</legend><div>${MI.designs.map((x) => `<label title="${e(x.nama)}"><input type="radio" name="d" value="${x.id}" ${x === d ? "checked" : ""}><img src="aset/${x.id}.jpg" alt="${e(x.nama)}" width="72" height="115" loading="lazy"></label>`).join("")}</div><p id="nama-design"></p></fieldset>
      <div class="medan">${F.map(([k, l, t, p = "", r]) => `<label class="${t.startsWith("area") || k === "tempat" || k === "tarikh" ? "penuh" : ""}">${l}${r ? " *" : ""}${t.startsWith("area") ? `<textarea name="${k}" rows="${t.slice(4)}" placeholder="${e(p)}">${e(nilai(k))}</textarea>` : `<input name="${k}" type="${t}" placeholder="${e(p)}" value="${e(nilai(k))}" ${r ? "required" : ""}>`}</label>`).join("")}</div>`;
    const baca = () => {
      const f = new FormData(akar), o = { d: f.get("d") };
      F.forEach(([k]) => (o[k] = (f.get(k) || "").trim()));
      o.aturcara = baris(o.aturcara); o.hubungi = baris(o.hubungi);
      o.masa = [jam(o.mula), jam(o.tamat)].filter(Boolean).join(" – ");
      return o;
    };
    /* ruang kosong diisi contoh supaya pratonton sentiasa penuh */
    const pratonton = () => { const o = baca(), c = MI.contoh(MI.design(o.d)); for (const k in o) if (!o[k]?.length) o[k] = c[k]; return o; };
    let tm; const tukar = (cepat) => { d = MI.design(new FormData(akar).get("d")); akar.querySelector("#nama-design").textContent = `${d.id} ${d.nama} — ${d.gaya}`; clearTimeout(tm); tm = setTimeout(() => ubah(d), cepat ? 0 : 450); };
    akar.addEventListener("input", (ev) => tukar(ev.target.name === "d"));
    tukar(true);
    return { baca, pratonton, design: () => d, sah: () => akar.reportValidity() };
  };
  /* Lukis pratonton depan/belakang; lukisan lama yang lambat siap diabaikan. */
  let giliran = 0;
  MI.pratontonCetak = async (bekas, design, data) => {
    const g = ++giliran; bekas.setAttribute("aria-busy", "true");
    await MI.muatFon(design);
    const [a, b] = [await MI.lukisDepan(design, data, 700), await MI.lukisBelakang(design, data, 700)];
    if (g !== giliran) return;
    bekas.replaceChildren(...[[a, "Muka depan"], [b, "Muka belakang"]].map(([c, l]) => { c.setAttribute("role", "img"); c.setAttribute("aria-label", l); const f = document.createElement("figure"); f.append(c, Object.assign(document.createElement("figcaption"), { textContent: l })); return f; }));
    bekas.removeAttribute("aria-busy");
  };
  MI.buatPDF = async (design, data) => { await MI.muatFon(design); const p = MI.PX_CETAK; return MI.pdf([await MI.lukisDepan(design, data, p), await MI.lukisBelakang(design, data, p)]); };
})();
