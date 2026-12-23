# Munir Invite — GitHub Pages + Google Apps Script

Website utama diterbitkan melalui GitHub Pages. Google Apps Script digunakan
sebagai sambungan belakang untuk:

- menyimpan data tempahan dalam Google Sheets;
- menyimpan bukti bayaran dalam folder Google Drive yang private;
- memulangkan nombor tempahan kepada website;
- memaparkan resit selepas data benar-benar berjaya disimpan.

## Fail utama

- `index.html`, `styles.css`, `kedai.css` — laman utama
- `script.js` — borang tempahan kad digital (Apps Script)
- **`tetapan.js` — harga dan nombor WhatsApp. Ubah di sini dahulu.**
- `kedai.js`, `troli.js` — koleksi 21 design, video, lagu dan troli (pesanan ke
  WhatsApp). Pautan demo T01–T05 ada di bahagian `koleksi` dalam `kedai.js`.
- `aset/T01.jpg` … `T21.jpg` — gambar kad 400 × 640 dalam koleksi
- `kad/` — kad digital T06–T21 (`kad/?d=T06` untuk demo)
- `cetak.html` — pelanggan isi butiran, lihat kad, pilih PDF atau cetak & pos
- `studio.html` — alat pemilik untuk siapkan kad, PDF dan video (tidak dipautkan)
- `enjin/` — 16 design, lukisan PDF dan 11 template video;
  `tari.js` + `tari-data.js` melukis pasangan menari untuk T21 dan V11
- `video/` — contoh video bertanda air
- `lagu-saya.html` — masukkan lagu sendiri dan pilih lagu utama (pemilik sahaja)
- `muzik/katalog.js`, `muzik/preview/` — senarai lagu dan preview 30 saat
- `pelanggan/` — fail kad pelanggan untuk pautan pendek
- `alat/` — skrip untuk jana semula gambar, video dan lagu
- `munir-invite-logo.png`, `payment-qr.jpeg` — logo dan QR bayaran

Nota: `apps-script/Code.gs` disebut di bawah tetapi tiada dalam repo ini. Kod
yang sedang berjalan hanya ada dalam editor Apps Script anda.

## Kerja harian

### Tukar harga

1. Ubah angka dalam `tetapan.js`. Laman, borang dan troli ikut harga itu.
2. Untuk pakej kad digital dan tambahan, ubah juga harga dalam `Code.gs` di
   editor Apps Script, kemudian `Deploy > New version`. Kalau tidak, resit di
   laman betul tetapi jumlah dalam Google Sheet masih harga lama.
3. Pakej 3 dalam 1 = kad online Lengkap + cetak + lagu, tolak `pakej.jimat`.
   Pesanannya masuk melalui WhatsApp, bukan Google Sheet.
4. Harga design eksklusif ada dalam `eksklusif`: `kad` ditambah atas harga
   pakej, `video` ialah harga penuh. `Code.gs` belum kenal tambahan ini, jadi
   jumlah pesanan T21 dalam Google Sheet kurang sebanyak `eksklusif.kad`.

### Bila pesanan masuk

Pesanan kad cetak datang dengan pautan `studio.html#k=…`. Buka pautan itu dan
butiran pelanggan terus terisi. Untuk produk lain, buka `studio.html` dan isi
butiran.

- **Kad digital:** tekan `Salin pautan kad`. Untuk pautan pendek, tekan
  `Simpan fail pautan pendek`, muat naik fail `.json` ke folder `pelanggan/`,
  kemudian guna `kad/?id=nama-fail`. Repo ini awam, jadi butiran dalam folder
  itu boleh dibaca orang.
- **PDF:** selepas bayaran disahkan, muat turun PDF atau tekan `Salin pautan PDF
  pelanggan` supaya pelanggan muat turun sendiri. Saiz siap 127 × 178 mm,
  bleed 3 mm, 300 dpi, RGB. Minta kedai cetak buat proof warna dahulu.
- **Video:** guna Google Chrome terkini di komputer supaya fail keluar sebagai
  MP4. Rakaman berjalan 15 saat; jangan tukar tab.

Tanda air dan pautan pelanggan hanya halangan biasa. Orang yang mahir kod masih
boleh memintasnya kerana semuanya berjalan dalam pelayar.

### Tukar atau tambah lagu

1. Buka `lagu-saya.html`, pilih fail MP3 dan isi tajuk, folder dan hak jual.
   Preview 30 saat dipotong dalam pelayar.
2. Tandakan satu lagu sebagai **lagu utama semua kad**. Lagu itu dimainkan pada
   semua kad online dan rakaman video baharu dalam studio.
3. Tekan `Simpan untuk laman`, kemudian muat naik fail MP3 ke `muzik/preview/`
   dan `katalog.js` ke `muzik/` di GitHub.
4. Simpan lagu penuh dalam Google Drive dan hantar pautan selepas bayaran.
   Jangan letak lagu penuh dalam repo awam ini.

Masukkan lagu yang anda ada hak menjualnya sahaja. Video contoh dalam `video/`
menyimpan lagunya sendiri; jana semula dengan `alat/render-video.js` kalau nak
ia ikut lagu utama yang baharu.

## A. Sediakan Google Sheet

1. Cipta Google Sheet bernama `Munir Invite - Tempahan`.
2. Tukar nama tab pertama kepada `Tempahan`.
3. Salin ID Sheet daripada URL:

   `https://docs.google.com/spreadsheets/d/SHEET_ID_ADA_DI_SINI/edit`

## B. Sediakan folder Google Drive

1. Cipta folder bernama `Munir Invite - Bukti Bayaran`.
2. Pastikan folder menggunakan akses `Restricted`.
3. Salin ID folder daripada URL:

   `https://drive.google.com/drive/folders/FOLDER_ID_ADA_DI_SINI`

## C. Sediakan Google Apps Script

1. Dalam Google Sheet, buka `Extensions > Apps Script`.
2. Buka fail `apps-script/Code.gs` dalam folder website ini.
3. Salin semua kod dan tampal ke fail `Code.gs` dalam editor Apps Script.
4. Dalam salinan di Apps Script sahaja, gantikan:

   - `PASTE_GOOGLE_SHEET_ID_HERE`
   - `PASTE_GOOGLE_DRIVE_FOLDER_ID_HERE`

5. Pilih fungsi `setup` dan tekan `Run`.
6. Beri kebenaran untuk Google Sheets dan Google Drive.
7. Pastikan tajuk kolum muncul dalam tab `Tempahan`.

Jangan masukkan ID sebenar ke dalam fail `apps-script/Code.gs` yang berada
dalam repository GitHub awam. Masukkannya pada salinan dalam editor Apps
Script sahaja.

## D. Terbitkan Apps Script

1. Tekan `Deploy > New deployment`.
2. Pilih jenis `Web app`.
3. Pada `Execute as`, pilih `Me`.
4. Pada `Who has access`, pilih `Anyone`.
5. Tekan `Deploy`.
6. Salin URL Web App yang berakhir dengan `/exec`.

Jangan gunakan URL yang berakhir dengan `/dev`.

## E. Sambungkan URL Apps Script ke website

Buka `script.js` dan cari:

```js
const APPS_SCRIPT_URL = "PASTE_URL_APPS_SCRIPT_DI_SINI";
```

Gantikan dengan URL `/exec`, contohnya:

```js
const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/CONTOH_DEPLOYMENT_ID/exec";
```

## F. Masukkan ke GitHub

Upload kandungan folder ini ke bahagian utama repository:

- `.nojekyll`
- `README.md`
- `index.html`
- `script.js`
- `styles.css`
- `munir-invite-logo.png`
- `payment-qr.jpeg`
- folder `aset`, `enjin`, `kad`, `muzik`, `video`, `pelanggan`
- `kedai.css`, `kedai.js`, `troli.js`, `tetapan.js`, `borang.js`
- `cetak.html`, `cetak.js`, `studio.html`, `studio.js`

Kemudian buka:

1. `Settings > Pages`
2. Pilih `Deploy from a branch`
3. Pilih branch `main`
4. Pilih folder `/(root)`
5. Tekan `Save`

Jika repository bernama `kadkahwinonline`, alamatnya dijangka:

`https://roymuniaq.github.io/kadkahwinonline/`

## G. Ujian wajib

1. Pilih pakej, rekaan (cuba satu daripada T06–T21) dan warna.
2. Isi nama serta nombor WhatsApp.
3. Pilih bukti bayaran JPG, PNG atau PDF yang lebih kecil daripada 5MB.
4. Tekan `Hantar bukti & jana resit`.
5. Pastikan resit hanya muncul selepas penghantaran berjaya.
6. Semak satu baris baharu dalam Google Sheet.
7. Semak fail bukti bayaran dalam folder Google Drive.

Status awal ialah `MENUNGGU SEMAKAN`. Pemilik perlu menyemak transaksi bank
sebelum mengesahkan bayaran pelanggan.

## Mengemas kini Apps Script

Selepas kod Apps Script diubah:

1. Buka `Deploy > Manage deployments`.
2. Tekan ikon edit.
3. Pilih `New version`.
4. Tekan `Deploy`.

URL `/exec` yang sama boleh terus digunakan.
