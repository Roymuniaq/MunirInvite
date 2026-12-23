(function () {
  "use strict";
  const $ = (s) => document.querySelector(s), { salin, maklum } = window.TROLI, akar = new URL(".", location.href).href;
  let mula = null; const kod = new URLSearchParams(location.hash.slice(1)).get("k");
  if (kod) try { mula = MI.nyahkod(kod); } catch { maklum("Pautan butiran rosak. Isi borang secara manual."); }

  $("#templat").innerHTML = MI.videos.map((v) => `<option value="${v.id}">${v.id} ${v.nama}</option>`).join("");
  const kv = $("#kanvas"), cx = kv.getContext("2d"); let st = null, jalan = 0, no = 0;
  const pt = () => ({ ...b.pratonton(), lunas: 1 });
  const lukis = (t) => { if (st) MI.videoLukis(cx, st, t); };
  const sediaVideo = async () => { const n = ++no, s = await MI.videoSedia(MI.video($("#templat").value), pt(), kv.width); if (n === no) { st = s; lukis(+$("#masa").value); } };
  const b = MI.borang($("#borang"), { data: mula, ubah: (d) => { $("#alamat-pendek").textContent = `${akar}kad/?id=${MI.slug(pt())}`; MI.pratontonCetak($("#lembar"), d, pt()).then(sediaVideo).catch(() => maklum("Pratonton gagal dilukis.")); } });
  const sah = () => b.sah() || (maklum("Lengkapkan nama, tarikh dan tempat majlis dahulu."), false);
  const https = (s) => /^https:\/\//i.test(s);

  const dataKad = () => { const o = { ...b.baca(), lunas: 1 }; if ($("#ciri").value === "asas") o.ciri = "asas"; const g = $("#galeri").value.split("\n").map((x) => x.trim()).filter(https); if (g.length) o.galeri = g; const m = $("#muzik").value.trim(); if (https(m)) o.muzik = m; return o; };
  const pautKad = () => `${akar}kad/#k=${MI.kod(dataKad())}`;
  $("#salin-kad").onclick = () => { if (sah()) { salin(pautKad()); maklum("Pautan kad disalin."); } };
  $("#lihat-kad").onclick = () => sah() && window.open(pautKad(), "_blank", "noopener");
  $("#json-kad").onclick = () => { if (!sah()) return; const d = dataKad(); MI.simpan(new Blob([JSON.stringify(d, null, 2)], { type: "application/json" }), `${MI.slug(d)}.json`); };
  $("#salin-pdf").onclick = () => { if (sah()) { salin(`${akar}cetak.html#k=${MI.kod({ ...b.baca(), lunas: 1 })}`); maklum("Pautan PDF pelanggan disalin."); } };
  $("#pdf").onclick = async (ev) => { if (!sah()) return; const x = ev.currentTarget; x.disabled = true; try { const d = { ...MI.contoh(b.design()), ...b.baca(), lunas: 1 }; MI.simpan(await MI.buatPDF(b.design(), d), `kad-${MI.slug(d)}.pdf`); } catch { maklum("PDF gagal dibuat."); } x.disabled = false; };

  /* video */
  const JENIS = ["video/mp4;codecs=avc1.640028,mp4a.40.2", "video/mp4;codecs=avc1.42E01F,mp4a.40.2", "video/webm;codecs=vp9,opus", "video/webm"].find((m) => window.MediaRecorder?.isTypeSupported(m));
  $("#ket-video").textContent = !JENIS ? "Pelayar ini tidak boleh rakam video. Guna Chrome terkini di komputer." : JENIS.includes("mp4") ? "Fail MP4 1080 × 1920. Biarkan tab ini terbuka semasa merakam." : "Pelayar ini hanya boleh simpan WebM. Untuk MP4 yang serasi dengan WhatsApp, guna Google Chrome terkini.";
  $("#rakam").disabled = !JENIS;
  $("#templat").onchange = () => sediaVideo();
  $("#masa").oninput = (ev) => { jalan++; lukis(+ev.target.value); };
  $("#main").onclick = () => { const n = ++jalan, m = performance.now(); (function g() { const t = (performance.now() - m) / 1000; if (n !== jalan || t > 15) return; $("#masa").value = t; lukis(t); requestAnimationFrame(g); })(); };
  $("#rakam").onclick = async () => {
    if (!sah()) return;
    const btn = $("#rakam"), asal = btn.textContent; btn.disabled = true; jalan++;
    let ac;
    try {
      btn.textContent = "Menyediakan…";
      const v = MI.video($("#templat").value), data = { ...MI.contoh(MI.design(v.design)), ...b.baca(), lunas: 1 }, s = await MI.videoSedia(v, data, 1080);
      const c = document.createElement("canvas"); c.width = 1080; c.height = 1920; const x = c.getContext("2d"); MI.videoLukis(x, s, 0);
      ac = new AudioContext(); await ac.resume();
      const f = $("#fail-lagu").files[0], buf = await ac.decodeAudioData(f ? await f.arrayBuffer() : await (await fetch(`muzik/preview/${encodeURIComponent(window.LAGU_UTAMA || v.muzik)}.mp3`)).arrayBuffer());
      const src = ac.createBufferSource(), gn = ac.createGain(), out = ac.createMediaStreamDestination(); src.buffer = buf; src.connect(gn).connect(out);
      const r = new MediaRecorder(new MediaStream([...c.captureStream(30).getVideoTracks(), ...out.stream.getAudioTracks()]), { mimeType: JENIS, videoBitsPerSecond: 9e6, audioBitsPerSecond: 160000 }), keping = [];
      r.ondataavailable = (ev) => ev.data.size && keping.push(ev.data);
      const tamat = new Promise((k, n) => { r.onstop = k; r.onerror = () => n(new Error("rakam")); });
      const t0 = ac.currentTime + 0.05; src.start(t0); gn.gain.setValueAtTime(1, t0 + 13.4); gn.gain.linearRampToValueAtTime(0, t0 + 15); r.start(1000);
      await new Promise((k) => (function g() { const t = Math.max(0, ac.currentTime - t0); MI.videoLukis(x, s, Math.min(t, 14.99)); cx.setTransform(1, 0, 0, 1, 0, 0); cx.drawImage(c, 0, 0, kv.width, kv.height); btn.textContent = `Merakam ${Math.min(15, Math.floor(t))}/15 saat`; t < 15 ? requestAnimationFrame(g) : k(); })());
      r.stop(); await tamat;
      const mp4 = JENIS.includes("mp4"); MI.simpan(new Blob(keping, { type: JENIS.split(";")[0] }), `video-${MI.slug(data)}-${v.id}.${mp4 ? "mp4" : "webm"}`); maklum("Video disimpan.");
    } catch { maklum("Rakaman gagal. Cuba guna Google Chrome terkini di komputer."); }
    ac?.close(); btn.disabled = false; btn.textContent = asal;
  };
})();
