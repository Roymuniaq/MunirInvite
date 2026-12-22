/* ============================================================
   TETAPAN KEDAI — ubah harga dan nombor WhatsApp di sini sahaja.
   ============================================================ */
window.TETAPAN = {
  /* Nombor WhatsApp format antarabangsa tanpa + atau ruang, cth "60123456789".
     Bila diisi, ringkasan pesanan terus masuk ke ruang mesej WhatsApp.
     Kalau kosong, ringkasan disalin dan pelanggan tampal sendiri. */
  whatsapp: "601129809518",
  waLink: "https://wa.link/1quhl3",

  /* Harga dalam RM. Guna null kalau belum tetap — laman akan tulis
     "Sebut harga di WhatsApp" dan tidak minta bayaran lagi. */
  harga: {
    pdf: 29, // fail PDF sedia cetak (depan + belakang)
    video: 35, // satu video jemputan 15 saat
    folderLagu: 15, // muat turun satu folder lagu
    pendrive: null, // pendrive koleksi lagu, termasuk pos
    cetak: { 50: null, 100: null, 200: null, 300: null, 500: null }, // cetak + pos, ikut kuantiti
  },
};
