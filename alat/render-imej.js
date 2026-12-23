/* Jana gambar kecil 16 design (aset/T06.jpg …) dan gambar kad cetak.
   Guna: node alat/render-imej.js [T21 …] (tanpa nama = semua + kad cetak) */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const AKAR = path.join(__dirname, ".."), JENIS = { ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
(async () => {
  const srv = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split("?")[0]); if (p === "/_i.html") { r.writeHead(200, { "content-type": "text/html" }); return r.end('<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/enjin/fon.css"><script src="/enjin/tari-data.js"></script><script src="/enjin/tari.js"></script><script src="/enjin/designs.js"></script><script src="/enjin/lukis.js"></script>'); } fs.readFile(path.join(AKAR, path.normalize(p)), (e, b) => { r.writeHead(e ? 404 : 200, { "content-type": JENIS[path.extname(p)] || "application/octet-stream" }); r.end(b); }); });
  await new Promise((k) => srv.listen(0, "127.0.0.1", k));
  const b = await chromium.launch(), p = await b.newPage(); await p.goto(`http://127.0.0.1:${srv.address().port}/_i.html`);
  const tulis = (n, u) => fs.writeFileSync(path.join(AKAR, "aset", n), Buffer.from(u.split(",")[1], "base64"));
  const pilih = process.argv.slice(2);
  for (const id of pilih.length ? pilih : await p.evaluate(() => MI.designs.map((d) => d.id)))
    tulis(`${id}.jpg`, await p.evaluate(async (id) => { const d = MI.design(id), H = 1600, px = 480; await MI.muatFon(d); const c = document.createElement("canvas"); c.width = px; c.height = (px * H) / 1000; const x = c.getContext("2d"); for (const l of d.seni(H)) x.drawImage(await MI.imejLapisan(l, H, px), 0, 0); x.scale(px / 1000, px / 1000); MI.susun(d, H, MI.contoh(d)).forEach((t) => MI.teksKanvas(x, t)); return c.toDataURL("image/jpeg", 0.8); }, id));
  if (!pilih.length) tulis("kad-cetak.jpg", await p.evaluate(async () => {
    const c = document.createElement("canvas"); c.width = 1400; c.height = 960; const x = c.getContext("2d"); x.fillStyle = "#e6dfcf"; x.fillRect(0, 0, 1400, 960);
    const letak = async (id, sisi, cx, cy, r, w) => { const d = MI.design(id); await MI.muatFon(d); const k = await MI[sisi](d, { ...MI.contoh(d), lunas: 1 }, 640), h = (w * k.height) / k.width; x.save(); x.translate(cx, cy); x.rotate(r); x.shadowColor = "rgba(40,32,18,.38)"; x.shadowBlur = 34; x.shadowOffsetY = 16; x.drawImage(k, -w / 2, -h / 2, w, h); x.restore(); };
    await letak("T12", "lukisDepan", 1130, 420, 0.13, 440); await letak("T06", "lukisDepan", 330, 450, -0.1, 480); await letak("T06", "lukisBelakang", 735, 520, 0.035, 500);
    return c.toDataURL("image/jpeg", 0.82);
  }));
  await b.close(); srv.close();
})().catch((e) => { console.error(e); process.exit(1); });
