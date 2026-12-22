/* Munir Invite — zarah animasi (kelopak, bintang, emas…).
   Kedudukan dikira terus daripada masa t, jadi video boleh dirender bingkai demi bingkai. */
(function () {
  "use strict";
  const MI = window.MI;
  const h = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  const kel = (c, z) => { c.beginPath(); c.moveTo(0, z); c.bezierCurveTo(z * 0.9, z * 0.4, z * 0.7, -z * 0.9, 0, -z); c.bezierCurveTo(-z * 0.7, -z * 0.9, -z * 0.9, z * 0.4, 0, z); c.fill(); };
  const jatuh = (c, W, H, t, n, z0, lukis) => {
    for (let i = 0; i < n; i++) {
      const laju = 70 + h(i, 1) * 90, ruang = H + 160, y = ((h(i, 2) * ruang + t * laju) % ruang) - 80;
      const x = h(i, 3) * W + Math.sin(t * (0.5 + h(i, 4)) + i) * 50;
      c.save(); c.translate(x, y); c.rotate(t * (h(i, 5) - 0.5) * 2.4 + i); c.scale(1, 0.45 + 0.55 * Math.abs(Math.sin(t * (0.6 + h(i, 6)) + i)));
      lukis(z0 * (0.6 + h(i, 7) * 0.8), i); c.restore();
    }
  };
  const J = {
    kelopak(c, W, H, t, n, w) { jatuh(c, W, H, t, n, 15, (z, i) => { c.globalAlpha *= 0.85; c.fillStyle = w[i % w.length]; kel(c, z); }); },
    melati(c, W, H, t, n) { jatuh(c, W, H, t, n * 0.7, 17, (z) => { c.fillStyle = "#fffdf4"; for (let k = 0; k < 6; k++) { c.save(); c.rotate((k * Math.PI) / 3); c.translate(0, -z * 0.55); c.scale(0.5, 0.55); kel(c, z); c.restore(); } c.fillStyle = "#e9c55b"; c.beginPath(); c.arc(0, 0, z * 0.2, 0, 7); c.fill(); }); },
    konfeti(c, W, H, t, n, w) { jatuh(c, W, H, t, n * 1.3, 11, (z, i) => { c.fillStyle = w[i % w.length]; i % 3 ? c.fillRect(-z / 2, -z, z, z * 1.7) : (c.beginPath(), c.arc(0, 0, z * 0.6, 0, 7), c.fill()); }); },
    emas(c, W, H, t, n) {
      for (let i = 0; i < n * 2.2; i++) {
        const ruang = H + 40, y = H + 20 - ((h(i, 2) * ruang + t * (24 + h(i, 1) * 50)) % ruang), x = h(i, 3) * W + Math.sin(t * 0.7 + i) * 26, r = 1.6 + h(i, 4) * 4.2;
        c.save(); c.globalAlpha *= 0.25 + 0.75 * Math.pow(Math.abs(Math.sin(t * (1 + h(i, 5) * 2) + i)), 2); c.fillStyle = i % 3 ? "#f3cf7a" : "#fff0c0"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.globalAlpha *= 0.25; c.beginPath(); c.arc(x, y, r * 2.8, 0, 7); c.fill(); c.restore();
      }
    },
    bintang(c, W, H, t, n) {
      c.fillStyle = "#fff6dc";
      for (let i = 0; i < n * 1.6; i++) {
        const x = h(i, 1) * W, y = h(i, 2) * H * 0.62, z = (4 + h(i, 3) * 13) * Math.pow(Math.abs(Math.sin(t * (0.5 + h(i, 4)) + i * 2)), 3);
        c.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? z * 0.2 : z, a = (k * Math.PI) / 4; c[k ? "lineTo" : "moveTo"](x + r * Math.sin(a), y - r * Math.cos(a)); } c.closePath(); c.fill();
      }
      const k = (t % 6) / 1.1; if (k < 1) { const x = W * 0.95 - k * W * 0.6, y = H * 0.05 + k * H * 0.16; const g = c.createLinearGradient(x, y, x + 170, y - 80); g.addColorStop(0, "rgba(255,246,220," + (1 - k) + ")"); g.addColorStop(1, "rgba(255,246,220,0)"); c.strokeStyle = g; c.lineWidth = 4; c.lineCap = "round"; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 170, y - 80); c.stroke(); }
    },
    burung(c, W, H, t) {
      c.strokeStyle = "rgba(20,55,60,.75)"; c.lineCap = "round"; c.lineJoin = "round";
      for (let i = 0; i < 9; i++) { const z = 11 + h(i, 1) * 13, x = ((h(i, 2) * W + t * (46 + h(i, 3) * 30)) % (W + 160)) - 80, y = H * (0.4 + h(i, 4) * 0.13) + Math.sin(t + i) * 12, s = Math.sin(t * (6 + h(i, 5) * 3) + i) * 0.5; c.lineWidth = 3.4; c.beginPath(); c.moveTo(x - z, y - z * s); c.quadraticCurveTo(x - z * 0.4, y - z * 0.5, x, y); c.quadraticCurveTo(x + z * 0.4, y - z * 0.5, x + z, y - z * s); c.stroke(); }
    },
    awan(c, W, H, t) {
      c.fillStyle = "rgba(255,255,255,.55)";
      for (let i = 0; i < 6; i++) { const s = 0.7 + h(i, 1) * 1.1, x = ((h(i, 2) * W * 1.4 + t * (14 + h(i, 3) * 20)) % (W + 400)) - 200, y = (i % 2 ? 0.02 + h(i, 4) * 0.14 : 0.86 + h(i, 4) * 0.12) * H; c.beginPath(); c.arc(x - 60 * s, y, 34 * s, 0, 7); c.arc(x, y - 22 * s, 50 * s, 0, 7); c.arc(x + 62 * s, y, 38 * s, 0, 7); c.rect(x - 60 * s, y, 122 * s, 36 * s); c.fill(); }
    },
  };
  /* Lukis dalam ruang W × H (unit design, W biasanya 1000). */
  MI.zarah = (c, W, H, t, jenis, warna, n = 26) => { if (J[jenis]) { c.save(); J[jenis](c, W, H, t, n, warna || ["#fff"]); c.restore(); } };
})();
