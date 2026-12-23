/* Troli ringkas: kad cetak, video dan lagu. Pesanan dihantar melalui WhatsApp. */
(function () {
  "use strict";
  const T = window.TETAPAN, KUNCI = "munir-invite-troli";
  const RM = (n) => `RM${Number(n).toFixed(2)}`;
  const e = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  let isi = [];
  try { isi = JSON.parse(localStorage.getItem(KUNCI)) || []; } catch { isi = []; }
  if (!Array.isArray(isi)) isi = [];

  const nota = () => document.querySelector("#status-toast") || document.body.appendChild(Object.assign(document.createElement("div"), { id: "status-toast", className: "status-toast", role: "status" }));
  let nt;
  const maklum = (s, ms = 3600) => { const n = nota(); n.textContent = s; n.classList.add("show"); clearTimeout(nt); nt = setTimeout(() => n.classList.remove("show"), ms); };

  const salin = (s) => navigator.clipboard?.writeText ? navigator.clipboard.writeText(s).catch(() => salinLama(s)) : salinLama(s);
  const salinLama = (s) => { const t = document.createElement("textarea"); t.value = s; t.style.cssText = "position:fixed;opacity:0"; (document.querySelector("dialog[open]") || document.body).appendChild(t); t.select(); document.execCommand("copy"); t.remove(); };

  /* Buka WhatsApp dengan teks. Tanpa nombor, teks disalin untuk ditampal. */
  const wa = (teks) => {
    if (/^\d{9,15}$/.test(T.whatsapp)) { window.open(`https://wa.me/${T.whatsapp}?text=${encodeURIComponent(teks)}`, "_blank", "noopener"); return; }
    salin(teks);
    window.open(T.waLink, "_blank", "noopener");
    maklum("Mesej sudah disalin. Tekan lama dalam WhatsApp dan pilih Tampal.", 7000);
  };

  const butang = Object.assign(document.createElement("button"), { type: "button", className: "troli-btn", hidden: true });
  const dlg = document.createElement("dialog");
  dlg.className = "troli"; dlg.setAttribute("aria-labelledby", "troli-tajuk");
  document.body.append(butang, dlg);
  const borang = { nama: "", telefon: "", alamat: "" };

  const jumlah = () => isi.reduce((n, x) => n + (x.harga || 0), 0);
  const adaSebut = () => isi.some((x) => x.harga == null);
  const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(isi)); } catch { /* storan penuh/ditutup */ } lukisButang(); };
  function lukisButang() { butang.hidden = !isi.length; butang.innerHTML = `Troli <b>${isi.length}</b>`; butang.setAttribute("aria-label", `Buka troli, ${isi.length} item`); }

  function lukis() {
    const j = jumlah(), sebut = adaSebut(), pos = isi.some((x) => x.pos);
    dlg.innerHTML = `<form method="dialog" class="troli-tutup"><button aria-label="Tutup troli">×</button></form>
      <h2 id="troli-tajuk">Troli anda</h2>
      ${!isi.length ? "<p>Troli kosong. Pilih kad cetak, video atau lagu dahulu.</p>" : `
      <ul class="troli-isi">${isi.map((x, i) => `<li><div><strong>${e(x.nama)}</strong><small>${e(x.butir || "")}</small></div><span>${x.harga == null ? "Sebut harga" : RM(x.harga)}</span><button type="button" data-buang="${i}" aria-label="Buang ${e(x.nama)}">Buang</button></li>`).join("")}</ul>
      ${j ? `<p class="troli-jumlah"><span>${sebut ? "Jumlah setakat ini" : "Jumlah"}</span><strong>${RM(j)}</strong></p>` : ""}
      <form class="troli-borang" id="troli-borang">
        <label>Nama anda<input name="nama" required autocomplete="name" value="${e(borang.nama)}"></label>
        <label>Nombor WhatsApp<input name="telefon" required inputmode="tel" autocomplete="tel" pattern="[0-9+\\-\\s\\(\\)]{8,25}" title="Contoh: 0123456789" value="${e(borang.telefon)}"></label>
        ${pos ? `<label>Alamat pos penuh<textarea name="alamat" rows="3" required autocomplete="street-address">${e(borang.alamat)}</textarea></label>` : ""}
        ${sebut ? "<p class='troli-nota'>Ada item yang perlu sebut harga. Hantar pesanan dahulu, kami sahkan jumlah penuh di WhatsApp sebelum anda bayar.</p>" : `
        <details class="troli-bayar"><summary>Cara bayar ${RM(j)}</summary><img src="payment-qr.jpeg" alt="Kod QR Bank Islam untuk bayaran kepada Syahrul Munir" loading="lazy" width="240"><p>Bank Islam · SYAHRUL MUNIR BIN S<br><b>02084020539867</b> <button type="button" data-salin-akaun>Salin</button></p><p>Hantar bukti bayaran dalam WhatsApp selepas pesanan.</p></details>`}
        <button class="button button-whatsapp" type="submit">Hantar pesanan di WhatsApp</button>
      </form>`}`;
  }

  butang.onclick = () => { lukis(); dlg.showModal(); };
  dlg.addEventListener("input", (ev) => { if (ev.target.name in borang) borang[ev.target.name] = ev.target.value; });
  dlg.addEventListener("click", (ev) => {
    if (ev.target === dlg) return dlg.close();
    const b = ev.target.closest("[data-buang]");
    if (b) { isi.splice(+b.dataset.buang, 1); simpan(); lukis(); }
    if (ev.target.closest("[data-salin-akaun]")) { salin("02084020539867"); ev.target.textContent = "Disalin"; }
  });
  dlg.addEventListener("submit", (ev) => {
    if (ev.target.id !== "troli-borang") return;
    ev.preventDefault();
    const akar = new URL(".", location.href).href;
    const s = ["Salam Munir Invite, saya nak buat pesanan:", "",
      ...isi.map((x, i) => `${i + 1}. ${x.nama}${x.butir ? ` (${x.butir})` : ""} — ${x.harga == null ? "minta sebut harga" : RM(x.harga)}`), "",
      jumlah() ? `Jumlah${adaSebut() ? " setakat ini" : ""}: ${RM(jumlah())}` : "", `Nama: ${borang.nama.trim()}`, `Telefon: ${borang.telefon.trim()}`, isi.some((x) => x.pos) ? `Alamat pos: ${borang.alamat.trim()}` : "",
      ...isi.filter((x) => x.kod).map((x) => `\nButiran ${x.nama}:\n${akar}studio.html#k=${x.kod}`)].filter((x, i, a) => x || a[i - 1]).join("\n");
    wa(s);
  });

  /* Pakej 3 dalam 1. lagu = "pendrive" atau id folder. null = pakej ditutup atau harga belum tetap */
  const pakej = (keping, lagu, eksklusif) => {
    const H = T.harga, a = [H.kad.Lengkap, H.cetak[keping], lagu === "pendrive" ? H.pendrive : H.folderLagu, eksklusif ? H.eksklusif.kad || 0 : 0];
    if (!H.pakej?.jimat || a.some((x) => x == null)) return null;
    const penuh = a.reduce((x, y) => x + y, 0); return { penuh, harga: penuh - H.pakej.jimat };
  };

  window.TROLI = { pakej, RM, e, wa, salin, maklum, tambah(x) { isi.push(x); simpan(); maklum(`${x.nama} masuk troli.`); butang.classList.remove("lompat"); void butang.offsetWidth; butang.classList.add("lompat"); }, ada: (id) => isi.some((x) => x.id === id) };
  lukisButang();
})();
