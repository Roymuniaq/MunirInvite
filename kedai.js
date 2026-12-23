/* Bina koleksi 21 design, harga, video dan lagu di laman utama.
   Mesti dimuatkan sebelum script.js supaya butang pilihan turut dihubungkan. */
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s), { RM, e, wa, tambah } = window.TROLI, H = window.TETAPAN.harga;
  const harga = (n) => (n == null ? "Sebut harga di WhatsApp" : RM(n));

  const cari = (laluan) => laluan.split(".").reduce((o, x) => o?.[x], H);
  document.querySelectorAll("[data-harga]").forEach((x) => (x.textContent = harga(cari(x.dataset.harga))));
  document.querySelectorAll("[data-nombor]").forEach((x) => (x.textContent = cari(x.dataset.nombor)));
  document.querySelectorAll("[data-asal]").forEach((x) => { const n = H.kadAsal?.[x.dataset.asal]; x.hidden = !(n > H.kad[x.dataset.asal]); x.textContent = `RM${n}`; });
  document.querySelectorAll("[data-addon-id]").forEach((x) => (x.dataset.addonPrice = H.tambahan[x.dataset.addonId]));
  document.querySelectorAll("[data-wa]").forEach((x) => (x.onclick = (ev) => { ev.preventDefault(); wa(x.dataset.wa); }));

  /* pakej 3 dalam 1 */
  const pk = Object.keys(H.cetak).map((k) => [k, window.TROLI.pakej(k, "pendrive")]).filter(([, x]) => x);
  $("#pakej").hidden = !pk.length;
  if (pk.length) { $("#pakej-jimat").textContent = `RM${H.pakej.jimat}`; $("#pakej-harga").innerHTML = pk.map(([k, x]) => `<tr><th scope="row">${k} keping</th><td><s>RM${x.penuh}</s></td><td><strong>RM${x.harga}</strong></td></tr>`).join(""); }

  /* koleksi: T01–T05 ada laman demo sendiri, T06–T21 guna enjin kad/.
     Yang eksklusif diletak di hadapan. */
  const dulu = (a, b) => (b.eksklusif || 0) - (a.eksklusif || 0), tanda = (x) => (x.eksklusif ? '<b class="eks">Eksklusif</b>' : "");
  const demo = "https://roymuniaq.github.io/";
  const koleksi = [
    { id: "T01", nama: "Template 1", gaya: "Romantik dan lembut", url: `${demo}kad-kahwin-5/` },
    { id: "T02", nama: "Template 2", gaya: "Lembut dan elegan", url: `${demo}kad-kahwin-3/` },
    { id: "T03", nama: "Template 3", gaya: "Klasik dan kemas", url: `${demo}kadjemputankahwin/` },
    { id: "T04", nama: "Template 4", gaya: "Moden dan segar", url: `${demo}kad-kahwin-2/` },
    { id: "T05", nama: "Template 5", gaya: "Premium untuk majlis istimewa", url: `${demo}kad-kahwin-4/` },
    ...MI.designs.map((d) => ({ id: d.id, nama: d.nama, gaya: d.gaya, url: `kad/?d=${d.id}`, eksklusif: d.eksklusif })),
  ].sort(dulu);
  const lebih = (d) => (d.eksklusif && H.eksklusif.kad ? ` <b class="lebih">+${RM(H.eksklusif.kad)}</b>` : ""), hargaVideo = (v) => (v.eksklusif ? H.eksklusif.video : H.video);
  const nama = (d) => `${d.id} — ${d.nama}`;
  const pautan = (d) => `href="${d.url}"${d.url.startsWith("http") ? ' target="_blank" rel="noreferrer"' : ""}`;
  $("#koleksi").innerHTML = koleksi.map((d) => `<article class="kol">
    <a ${pautan(d)} class="kol-imej" aria-label="Lihat demo ${e(d.nama)}"><img src="aset/${d.id}.jpg" alt="Contoh kad ${e(d.nama)}" width="400" height="640" loading="lazy">${tanda(d)}</a>
    <h3>${e(d.nama)}</h3><p>${d.id} · ${e(d.gaya)}${lebih(d)}</p>
    <div class="kol-aksi"><a ${pautan(d)}>Lihat demo</a><button type="button" data-selection="${e(nama(d))}" aria-label="Tempah ${e(d.nama)}">Tempah</button></div></article>`).join("");
  $("#template-designs").innerHTML = koleksi.map((d) => `<button type="button" data-order-design="${e(nama(d))}"><img class="mini-kad" src="aset/${d.id}.jpg" alt="" width="60" height="96" loading="lazy"><strong>${e(d.nama)}${lebih(d)}</strong></button>`).join("");

  /* video */
  $("#senarai-video").innerHTML = [...MI.videos].sort(dulu).map((v) => `<article class="vid">
    <div class="vid-bingkai"><video src="video/${v.id}.mp4" poster="video/${v.id}.jpg" preload="none" playsinline width="360" height="640" aria-label="Contoh video ${e(v.nama)}"></video>${tanda(v)}<button type="button" class="main" aria-label="Main video ${e(v.nama)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button></div>
    <h4>${e(v.nama)}</h4><p>${v.id} · ${e(v.gaya)}</p><button type="button" class="tambah" data-video="${v.id}">Tambah ${hargaVideo(v) == null ? "ke troli" : RM(hargaVideo(v))}</button></article>`).join("");
  const media = [];
  const hentiLain = (m) => media.forEach((x) => x !== m && x.pause());
  document.querySelectorAll(".vid-bingkai").forEach((b) => {
    const v = b.querySelector("video"), m = b.querySelector(".main"); media.push(v);
    b.onclick = () => (v.paused ? v.play().catch(() => window.TROLI.maklum("Video tidak dapat dimainkan.")) : v.pause());
    v.onplay = () => { hentiLain(v); m.classList.add("jalan"); m.setAttribute("aria-label", "Henti video"); };
    v.onpause = v.onended = () => { m.classList.remove("jalan"); m.setAttribute("aria-label", "Main video"); };
  });
  document.querySelectorAll("[data-video]").forEach((b) => (b.onclick = () => { const v = MI.video(b.dataset.video); tambah({ id: v.id, nama: `Video ${v.id} ${v.nama}`, butir: "MP4 15 saat", harga: hargaVideo(v) }); }));

  /* lagu */
  const folder = window.KATALOG_LAGU.map((f) => ({ ...f, lagu: f.lagu.filter((l) => l.hak) })).filter((f) => f.lagu.length);
  $("#senarai-lagu").innerHTML = folder.map((f) => `<article class="folder"><h3>${e(f.nama)}</h3><p>${e(f.ket)}</p>
    <ul>${f.lagu.map((l) => `<li><button type="button" class="dengar" data-lagu="${e(l.fail)}" aria-label="Dengar preview ${e(l.tajuk)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p" d="M8 5v14l11-7z"/><path class="h" d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg></button><div><strong>${e(l.tajuk)}</strong><small>${e(l.gaya)}</small><i class="bar-lagu"><b></b></i></div><time>${e(l.masa)}</time></li>`).join("")}</ul>
    <button type="button" class="button button-outline" data-folder="${e(f.id)}">Muat turun folder · ${harga(H.folderLagu)}</button></article>`).join("");
  $("#pilih-pendrive").innerHTML = folder.map((f) => `<label><input type="checkbox" value="${e(f.nama)}" checked><span>${e(f.nama)}</span></label>`).join("");
  const audio = new Audio(); audio.preload = "none"; media.push(audio); let semasa = null;
  document.querySelectorAll("[data-lagu]").forEach((b) => (b.onclick = () => {
    if (semasa === b && !audio.paused) return audio.pause();
    if (semasa !== b) { semasa?.closest("li").classList.remove("jalan"); semasa = b; audio.src = `muzik/preview/${encodeURIComponent(b.dataset.lagu)}.mp3`; }
    audio.play().catch(() => window.TROLI.maklum("Preview tidak dapat dimainkan."));
  }));
  audio.onplay = () => { hentiLain(audio); semasa.closest("li").classList.add("jalan"); };
  audio.onpause = audio.onended = () => semasa?.closest("li").classList.remove("jalan");
  audio.ontimeupdate = () => { if (audio.duration) audio.volume = Math.min(1, Math.max(0, (audio.duration - audio.currentTime) / 2)); /* pudar di hujung preview */ if (semasa && audio.duration) semasa.closest("li").querySelector(".bar-lagu b").style.width = `${(100 * audio.currentTime) / audio.duration}%`; };
  document.querySelectorAll("[data-folder]").forEach((b) => (b.onclick = () => { const f = folder.find((x) => x.id === b.dataset.folder); tambah({ id: `folder-${f.id}`, nama: `Folder ${f.nama}`, butir: `${f.lagu.length} lagu, muat turun MP3`, harga: H.folderLagu }); }));
  $("#tambah-pendrive").onclick = () => {
    const p = [...document.querySelectorAll("#pilih-pendrive input:checked")].map((x) => x.value);
    if (!p.length) return window.TROLI.maklum("Pilih sekurang-kurangnya satu folder untuk pendrive.");
    tambah({ id: "pendrive", nama: "Pendrive koleksi lagu", butir: p.join(", "), harga: H.pendrive, pos: true });
  };

  /* ?rekaan=T06 dari halaman demo: terus pilih design itu */
  document.addEventListener("DOMContentLoaded", () => { const id = new URLSearchParams(location.search).get("rekaan"), d = koleksi.find((x) => x.id === id); if (d) window.selectDesign(nama(d), true); });
})();
