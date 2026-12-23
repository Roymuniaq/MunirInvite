/* ============================================================
   KATALOG LAGU — cara mudah tambah lagu: buka lagu-saya.html
   fail : nama fail preview 30 saat dalam muzik/preview/ (tanpa .mp3)
   hak  : bukti anda boleh jual lagu itu (gubahan sendiri, domain awam,
          atau nombor lesen / surat kebenaran). Lagu tanpa "hak" tidak
          akan dipaparkan.
   Fail lagu PENUH jangan disimpan dalam repo ini — repo awam, sesiapa
   pun boleh ambil. Simpan dalam Google Drive, hantar pautan selepas bayar.
   ============================================================ */

/* Satu lagu untuk semua kad online dan video. Isi nama fail preview,
   atau "" supaya setiap design guna lagu asalnya sendiri. */
window.LAGU_UTAMA = "terkini-tarian-kita";

window.KATALOG_LAGU = [
  {
    id: "campur", nama: "Lagu Campur", ket: "Rentak ceria dan perlahan untuk sepanjang majlis.",
    lagu: [
      { fail: "campur-riang-kenduri", tajuk: "Riang Kenduri", gaya: "Ukulele & marimba, ceria", masa: "1:18", hak: "Gubahan asli Munir Invite" },
      { fail: "campur-malam-berinai", tajuk: "Malam Berinai", gaya: "Seruling & harpa, syahdu", masa: "1:08", hak: "Gubahan asli Munir Invite" },
    ],
  },
  {
    id: "kahwin", nama: "Klasik Kahwin", ket: "Lagu perarakan masuk dan potong kek yang semua orang kenal.",
    lagu: [
      { fail: "kahwin-canon-d", tajuk: "Canon in D", gaya: "Pachelbel · piano & tali", masa: "1:26", hak: "Domain awam (Pachelbel), rakaman Munir Invite" },
      { fail: "kahwin-bridal-chorus", tajuk: "Bridal Chorus", gaya: "Wagner · piano & orkestra", masa: "1:12", hak: "Domain awam (Wagner), rakaman Munir Invite" },
    ],
  },
  {
    id: "terkini", nama: "Lagu Terkini", ket: "Instrumental gaya pop moden untuk sesi foto dan makan beradab.",
    lagu: [
      { fail: "terkini-lembayung", tajuk: "Lembayung", gaya: "Balada piano", masa: "1:27", hak: "Gubahan asli Munir Invite" },
      { fail: "terkini-janji-kita", tajuk: "Janji Kita", gaya: "Gitar akustik", masa: "1:05", hak: "Gubahan asli Munir Invite" },
      { fail: "terkini-tarian-kita", tajuk: "Tarian Kita", gaya: "Piano, gitar & tali, romantik", masa: "1:31", hak: "Gubahan asli Munir Invite" },
    ],
  },
  {
    id: "klasik", nama: "Irama Lagu Klasik", ket: "Joget dan zapin untuk suasana majlis Melayu tradisi.",
    lagu: [
      { fail: "klasik-joget-seri", tajuk: "Joget Seri Pengantin", gaya: "Joget · biola & akordion", masa: "1:16", hak: "Gubahan asli Munir Invite" },
      { fail: "klasik-zapin-restu", tajuk: "Zapin Restu", gaya: "Zapin · petikan gambus", masa: "1:22", hak: "Gubahan asli Munir Invite" },
    ],
  },
];
