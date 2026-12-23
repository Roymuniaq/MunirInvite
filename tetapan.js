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
    // Pakej kad digital. Penting: resit dan Google Sheet guna harga dalam
    // Apps Script, jadi tukar juga di sana bila angka di bawah berubah.
    kad: { Asas: 19, Lengkap: 29, Custom: 89 },
    kadAsal: { Asas: 39, Lengkap: 69, Custom: 149 }, // harga lama yang dipotong; null = jangan papar
    // Design bertanda "Eksklusif": kad = tambahan atas harga pakej, video = harga penuh.
    eksklusif: { kad: 20, video: 39 },
    tambahan: { english: 10, revision: 5, guestbook: 10 },
    // Pakej 3 dalam 1 (kad online Lengkap + cetak & pos + lagu): jumlah harga biasa tolak "jimat".
    // Tukar kepada null untuk tutup pakej ini.
    pakej: { jimat: 20 },
    pdf: 15, // fail PDF sedia cetak (depan + belakang)
    video: 25, // satu video jemputan 15 saat
    folderLagu: 9, // muat turun satu folder lagu
    pendrive: 39, // pendrive koleksi lagu, termasuk pos Semenanjung
    cetak: { 50: 69, 100: 109, 200: 189, 300: 269, 500: 399 }, // cetak + pos Semenanjung, ikut kuantiti
  },
};
