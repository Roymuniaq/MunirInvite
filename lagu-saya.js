/* Pemilik masukkan lagu sendiri: potong preview 30 saat dan tulis semula muzik/katalog.js. */
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s), { e, maklum } = window.TROLI, GITHUB = "https://github.com/Roymuniaq/MunirInvite/upload/main/muzik";
  const folder = window.KATALOG_LAGU.map(({ id, nama, ket }) => ({ id, nama, ket }));
  const lagu = window.KATALOG_LAGU.flatMap((f) => f.lagu.map((l) => ({ ...l, folder: f.id })));
  let utama = lagu.find((l) => l.fail === window.LAGU_UTAMA) || null;
  const audio = new Audio(); let url = "", main = null;
  const masa = (s) => `${Math.floor(Math.round(s) / 60)}:${String(Math.round(s) % 60).padStart(2, "0")}`;
  const saat = (s) => { const [m, d] = String(s).includes(":") ? s.split(":") : [0, s]; return Math.max(0, (+m || 0) * 60 + (+d || 0)); };
  const kemasTajuk = (s) => s.replace(/\.mp3$/i, "").replace(/[_]+/g, " ").replace(/\s+/g, " ").trim();

  const lukis = () => {
    $("#ket-senarai").textContent = lagu.length ? `${lagu.length} lagu. Buang yang tak mahu, dan tandakan satu sebagai lagu utama.` : "Belum ada lagu.";
    $("#senarai").innerHTML = lagu.map((l, i) => `<li class="${l.buf ? "baru" : ""}" data-i="${i}">
      <label>Tajuk<input name="tajuk" required value="${e(l.tajuk)}"></label>
      <label>Folder<select name="folder">${folder.map((f) => `<option value="${e(f.id)}" ${f.id === l.folder ? "selected" : ""}>${e(f.nama)}</option>`).join("")}</select></label>
      <label>Gaya lagu<input name="gaya" value="${e(l.gaya)}" placeholder="Cth: Balada piano"></label>
      <label>Hak jual lagu ini<input name="hak" required value="${e(l.hak)}" placeholder="Cth: Ciptaan sendiri, atau nombor lesen"></label>
      ${l.buf ? `<label>Preview mula pada minit<input name="mula" value="${e(masa(l.mula))}" inputmode="numeric" pattern="\\d{1,2}(:[0-5]\\d)?" title="Contoh 0:45"></label>` : ""}
      <div class="hujung"><label><input type="radio" name="utama" ${l === utama ? "checked" : ""}>Lagu utama semua kad</label><button type="button" class="dengar-baris">Dengar preview</button><button type="button" class="buang">Buang</button><span>${e(l.masa)}${l.buf ? " · baru" : ""}</span></div></li>`).join("");
  };
  const henti = () => { audio.pause(); if (main) main.textContent = "Dengar preview"; main = null; };
  audio.onended = henti;
  const cari = (x) => lagu[+x.closest("li").dataset.i];

  const terima = async (fail) => {
    let masuk = 0; const gagal = [];
    for (const f of fail) {
      try {
        const buf = await f.arrayBuffer(), { panjang } = window.POTONG_MP3(buf, 0, 1);
        lagu.splice(masuk, 0, { tajuk: kemasTajuk(f.name), gaya: "", folder: folder[0].id, hak: "", masa: masa(panjang), panjang, mula: 0, buf }); masuk++;
      } catch { gagal.push(f.name); }
    }
    henti(); lukis();
    maklum(gagal.length ? `Tak dapat baca: ${gagal.join(", ")}. Guna fail MP3.` : `${masuk} lagu dimasukkan.`, gagal.length ? 7000 : 3600);
  };
  $("#fail").onchange = (ev) => { terima([...ev.target.files]); ev.target.value = ""; };
  const j = $("#jatuh"); ["dragover", "dragleave", "drop"].forEach((n) => j.addEventListener(n, (ev) => { ev.preventDefault(); j.classList.toggle("atas", n === "dragover"); if (n === "drop") terima([...ev.dataTransfer.files]); }));

  $("#senarai").addEventListener("input", (ev) => { const l = cari(ev.target), n = ev.target.name; if (n === "utama") utama = l; else if (n === "mula") l.mula = saat(ev.target.value); else l[n] = ev.target.value; });
  $("#senarai").addEventListener("click", (ev) => {
    const b = ev.target.closest("button"); if (!b) return; const l = cari(b);
    if (b.classList.contains("buang")) { henti(); lagu.splice(lagu.indexOf(l), 1); if (utama === l) utama = null; lukis(); return; }
    if (main === b) return henti();
    henti(); URL.revokeObjectURL(url); url = l.buf ? URL.createObjectURL(potong(l)) : "";
    audio.src = url || `muzik/preview/${encodeURIComponent(l.fail)}.mp3`; main = b; b.textContent = "Henti"; audio.play().catch(() => { henti(); maklum("Lagu tidak dapat dimainkan."); });
  });
  const potong = (l) => new Blob([window.POTONG_MP3(l.buf, Math.min(l.mula, Math.max(0, l.panjang - 30)), 30).bait], { type: "audio/mpeg" });

  const simpan = (blob, nama) => { const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: nama }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); };
  const tulisKatalog = () => {
    const q = JSON.stringify, f = folder.map((x) => `  {\n    id: ${q(x.id)}, nama: ${q(x.nama)}, ket: ${q(x.ket)},\n    lagu: [\n${lagu.filter((l) => l.folder === x.id).map((l) => `      { fail: ${q(l.fail)}, tajuk: ${q(l.tajuk.trim())}, gaya: ${q(l.gaya.trim())}, masa: ${q(l.masa)}, hak: ${q(l.hak.trim())} },\n`).join("")}    ],\n  },\n`).join("");
    return `/* Senarai lagu kedai. Dijana oleh lagu-saya.html — buka halaman itu untuk ubah.\n   Lagu tanpa "hak" tidak dipaparkan. Fail lagu PENUH jangan disimpan dalam repo\n   ini kerana sesiapa pun boleh ambil; muzik/preview/ hanya untuk 30 saat. */\n\n/* Satu lagu untuk semua kad online dan video. "" = setiap design guna lagu asalnya. */\nwindow.LAGU_UTAMA = ${q(utama?.fail || "")};\n\nwindow.KATALOG_LAGU = [\n${f}];\n`;
  };
  $("#borang-lagu").onsubmit = async (ev) => {
    ev.preventDefault();
    if (!lagu.length) return maklum("Masukkan sekurang-kurangnya satu lagu.");
    if (!ev.target.reportValidity()) return;
    if (!utama) return maklum("Tandakan satu lagu sebagai lagu utama semua kad.");
    henti();
    const ada = new Set(lagu.filter((l) => !l.buf).map((l) => l.fail)), baru = lagu.filter((l) => l.buf);
    for (const l of baru) { const a = `${l.folder}-${l.tajuk.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "lagu"}`; let n = a, k = 2; while (ada.has(n)) n = `${a}-${k++}`; ada.add(n); l.fail = n; }
    for (const l of baru) { simpan(potong(l), `${l.fail}.mp3`); await new Promise((r) => setTimeout(r, 350)); }
    simpan(new Blob([tulisKatalog()], { type: "text/javascript" }), "katalog.js");
    $("#langkah").innerHTML = `${baru.length ? `<li>Buka <a href="${GITHUB}/preview" target="_blank" rel="noopener">folder preview di GitHub</a>, letak ${baru.length} fail MP3 yang baru dimuat turun, tekan <b>Commit changes</b>.</li>` : ""}<li>Buka <a href="${GITHUB}" target="_blank" rel="noopener">folder muzik di GitHub</a>, letak fail <b>katalog.js</b>, tekan <b>Commit changes</b>. Pastikan namanya tepat <b>katalog.js</b>, bukan katalog (1).js.</li>`;
    $("#siap").querySelector("h2").textContent = baru.length ? "Tinggal dua langkah" : "Tinggal satu langkah";
    $("#siap").hidden = false; $("#siap").scrollIntoView({ behavior: "smooth" }); maklum(`${baru.length + 1} fail dimuat turun.`);
  };
  lukis();
})();
