/* Render contoh MP4 + poster untuk 11 template video.
   Guna: node alat/render-video.js FOLDER_LAGU_PENUH [V01 V02 …]
   Perlu playwright (chromium) dan ffmpeg. */
const { chromium } = require("playwright"), { spawn } = require("child_process"), http = require("http"), fs = require("fs"), path = require("path");
const AKAR = path.join(__dirname, ".."), LAGU = process.argv[2], pilih = process.argv.slice(3);
const JENIS = { ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".html": "text/html" };
const FPS = 30, LEBAR = 720, TINGGI = 1280;
(async () => {
  const srv = http.createServer((q, r) => {
    const p = decodeURIComponent(q.url.split("?")[0]);
    if (p === "/_v.html") { r.writeHead(200, { "content-type": "text/html" }); return r.end('<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/enjin/fon.css"><canvas id="c"></canvas>' + ["tari-data", "tari", "designs", "lukis", "zarah", "video"].map((x) => `<script src="/enjin/${x}.js"></script>`).join("") + '<script src="/muzik/katalog.js"></script>'); }
    fs.readFile(path.join(AKAR, path.normalize(p)), (e, b) => { r.writeHead(e ? 404 : 200, { "content-type": JENIS[path.extname(p)] || "application/octet-stream" }); r.end(b); });
  });
  await new Promise((k) => srv.listen(0, "127.0.0.1", k));
  const b = await chromium.launch(), url = `http://127.0.0.1:${srv.address().port}/_v.html`;
  const satu = async (id) => {
    const p = await b.newPage(); await p.goto(url);
    const muzik = await p.evaluate(async ([id, w, h]) => { const v = MI.video(id); window.S = await MI.videoSedia(v, MI.contoh(MI.design(v.design)), w); const c = document.getElementById("c"); c.width = w; c.height = h; window.X = c.getContext("2d"); return window.LAGU_UTAMA || v.muzik; }, [id, LEBAR, TINGGI]);
    const saat = 15, mp4 = path.join(AKAR, "video", `${id}.mp4`);
    const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", String(FPS), "-i", "-", "-ss", "0", "-t", String(saat), "-i", path.join(LAGU, `${muzik}.mp3`), "-af", `afade=t=in:d=0.3,afade=t=out:st=${saat - 1.6}:d=1.6`, "-c:v", "libx264", "-preset", "medium", "-crf", "26", "-pix_fmt", "yuv420p", "-threads", "2", "-c:a", "aac", "-b:a", "96k", "-shortest", "-movflags", "+faststart", mp4], { stdio: ["pipe", "inherit", "inherit"] });
    for (let i = 0; i < saat * FPS; i += 15) {
      const g = await p.evaluate(([a, n, f]) => { const o = []; for (let k = a; k < Math.min(a + 15, n); k++) { MI.videoLukis(X, S, k / f, true); o.push(X.canvas.toDataURL("image/jpeg", 0.93).slice(23)); } return o; }, [i, saat * FPS, FPS]);
      for (const x of g) if (!ff.stdin.write(Buffer.from(x, "base64"))) await new Promise((k) => ff.stdin.once("drain", k));
    }
    ff.stdin.end(); await new Promise((k, n) => ff.on("close", (c) => (c ? n(new Error("ffmpeg " + c)) : k())));
    const j = await p.evaluate(() => { MI.videoLukis(X, S, 7, false); return X.canvas.toDataURL("image/jpeg", 0.8).slice(23); });
    fs.writeFileSync(path.join(AKAR, "video", `${id}.jpg`), Buffer.from(j, "base64")); await p.close(); console.log(id, (fs.statSync(mp4).size / 1e6).toFixed(2) + "MB");
  };
  const q = pilih.length ? [...pilih] : ["V01", "V02", "V03", "V04", "V05", "V06", "V07", "V08", "V09", "V10", "V11"];
  await Promise.all([0, 1, 2, 3].map(async () => { while (q.length) await satu(q.shift()); }));
  await b.close(); srv.close();
})().catch((e) => { console.error(e); process.exit(1); });
