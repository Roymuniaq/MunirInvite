(async function () {
  "use strict";
  const $ = (s) => document.querySelector(s), { RM, tambah, maklum } = window.TROLI, H = window.TETAPAN.harga;
  const lembar = $("#lembar"), tulis = (n) => (n == null ? "Sebut harga di WhatsApp" : RM(n));
  const sibuk = async (b, kerja) => { const t = b.textContent; b.disabled = true; b.textContent = "Menyediakan PDF…"; try { await kerja(); } catch { maklum("PDF gagal dibuat. Cuba guna Chrome atau Safari terkini."); } b.disabled = false; b.textContent = t; };

  /* Pautan pelanggan yang sudah bayar: tunjuk kad siap dan butang muat turun sahaja. */
  const kod = new URLSearchParams(location.hash.slice(1)).get("k");
  if (kod) {
    let data; try { data = MI.nyahkod(kod); } catch { data = null; }
    const design = MI.design(data?.d);
    if (!design) { $("#bengkel").innerHTML = '<div class="bengkel-kepala"><h1>Pautan tidak lengkap</h1><p>Salin semula pautan penuh dari WhatsApp dan cuba lagi.</p></div>'; return; }
    data = { ...MI.contoh(design), aturcara: [], hubungi: [], tuanRumah: "", penuhA: "", penuhB: "", ...data };
    $("#borang").remove(); $("#beli").remove(); $("#siap").hidden = false; $("#bengkel").classList.add("satu");
    $("#tajuk-cetak").textContent = `Kad ${data.a} & ${data.b}`; $("#ket-cetak").textContent = "Kad anda sudah siap. Semak ejaan dan tarikh sebelum cetak.";
    await MI.pratontonCetak(lembar, design, data);
    $("#pdf-penuh").onclick = (ev) => sibuk(ev.currentTarget, async () => MI.simpan(await MI.buatPDF(design, data), `kad-${MI.slug(data)}.pdf`));
    return;
  }

  document.querySelectorAll("[data-harga]").forEach((x) => (x.textContent = tulis(H[x.dataset.harga])));
  const b = MI.borang($("#borang"), { design: new URLSearchParams(location.search).get("d") || "T06", ubah: (d) => MI.pratontonCetak(lembar, d, b.pratonton()).catch(() => maklum("Pratonton gagal dilukis. Cuba muat semula halaman.")) });
  const ku = $("#kuantiti"); ku.innerHTML = Object.keys(H.cetak).map((k) => `<option value="${k}">${k} keping${H.cetak[k] == null ? "" : ` · ${RM(H.cetak[k])}`}</option>`).join("");
  const kemas = () => ($("#harga-cetak").textContent = tulis(H.cetak[ku.value])); ku.onchange = kemas; kemas();
  const beli = (x) => { if (!b.sah()) return maklum("Lengkapkan nama, tarikh dan tempat majlis dahulu."); const d = b.baca(); tambah({ ...x, nama: `${x.nama} ${b.design().nama}`, butir: `${d.a} & ${d.b}${x.butir ? `, ${x.butir}` : ""}`, kod: MI.kod(d) }); };
  $("#beli-pdf").onclick = () => beli({ id: "pdf", nama: "PDF kad", harga: H.pdf });
  $("#beli-cetak").onclick = () => beli({ id: "cetak", nama: "Cetak & pos kad", butir: `${ku.value} keping`, harga: H.cetak[ku.value], pos: true });
  $("#contoh-pdf").onclick = (ev) => sibuk(ev.currentTarget, async () => MI.simpan(await MI.buatPDF(b.design(), { ...b.pratonton(), lunas: 0 }), `contoh-kad-${b.design().id}.pdf`));
})();
