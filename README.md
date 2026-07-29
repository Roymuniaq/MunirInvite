# Munir Invite — GitHub Pages + Google Apps Script

Website utama diterbitkan melalui GitHub Pages. Google Apps Script digunakan
sebagai sambungan belakang untuk:

- menyimpan data tempahan dalam Google Sheets;
- menyimpan bukti bayaran dalam folder Google Drive yang private;
- memulangkan nombor tempahan kepada website;
- memaparkan resit selepas data benar-benar berjaya disimpan.

## Fail utama

- `index.html` — kandungan website dan borang tempahan
- `styles.css` — reka bentuk website
- `script.js` — pilihan pakej, kiraan harga dan sambungan Apps Script
- `munir-invite-logo.png` — logo dan ikon tab
- `payment-qr.jpeg` — QR bayaran
- `apps-script/Code.gs` — kod yang perlu disalin ke Google Apps Script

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
- folder `apps-script`

Kemudian buka:

1. `Settings > Pages`
2. Pilih `Deploy from a branch`
3. Pilih branch `main`
4. Pilih folder `/(root)`
5. Tekan `Save`

Jika repository bernama `kadkahwinonline`, alamatnya dijangka:

`https://roymuniaq.github.io/kadkahwinonline/`

## G. Ujian wajib

1. Pilih pakej, rekaan dan warna.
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
