/* Potong fail MP3 tanpa mengekod semula: ambil bingkai MP3 yang diperlukan sahaja.
   POTONG_MP3(ArrayBuffer, mula, saat) → { bait, panjang (saat lagu penuh) } */
window.POTONG_MP3 = (buf, mula = 0, saat = 30) => {
  const b = new Uint8Array(buf), BR = [[0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160]], SR = { 3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000] };
  const kepala = (i) => {
    if (i + 4 > b.length || b[i] !== 255 || (b[i + 1] & 0xe0) !== 0xe0 || ((b[i + 1] >> 1) & 3) !== 1) return null;
    const v = (b[i + 1] >> 3) & 3, sr = SR[v]?.[(b[i + 2] >> 2) & 3], br = BR[v === 3 ? 0 : 1][b[i + 2] >> 4];
    if (!sr || !br) return null;
    return { n: Math.floor(((v === 3 ? 144000 : 72000) * br) / sr) + ((b[i + 2] >> 1) & 1), t: (v === 3 ? 1152 : 576) / sr, sr };
  };
  let i = 0, t = 0, pertama = true; const ambil = [];
  if (b[0] === 73 && b[1] === 68 && b[2] === 51) i = 10 + ((b[6] << 21) | (b[7] << 14) | (b[8] << 7) | b[9]) + (b[5] & 16 ? 10 : 0); /* tag ID3v2 (gambar kulit dll.) */
  while (i < b.length - 4) {
    const k = kepala(i);
    if (!k || (i + k.n < b.length - 4 && kepala(i + k.n)?.sr !== k.sr)) { i++; continue; }
    if (pertama) { /* bingkai maklumat Xing/Info/VBRI menyimpan panjang lagu asal, jadi buang */
      pertama = false; const s = String.fromCharCode(...b.subarray(i, i + Math.min(k.n, 60)));
      if (/Xing|Info|VBRI/.test(s)) { i += k.n; continue; }
    }
    if (t >= mula && t < mula + saat) ambil.push([i, i + k.n]);
    t += k.t; i += k.n;
  }
  if (t < 1) throw new Error("bukan MP3");
  const bait = new Uint8Array(ambil.reduce((n, [x, y]) => n + Math.min(y, b.length) - x, 0)); let o = 0;
  for (const [x, y] of ambil) { const s = b.subarray(x, y); bait.set(s, o); o += s.length; }
  return { bait, panjang: t };
};
