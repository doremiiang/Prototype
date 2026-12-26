# Panduan mengubah konten

Hampir semua konten ada di `js/data.js`.

| Yang diubah | Bagian |
|---|---|
| Chat WhatsApp | `CHATS` |
| Foto | `RAW` dan `ALBUMS` (file foto taruh di `assets/photos/`) |
| Instagram | `IG_POSTS`, `IG_STORIES` |
| X | `X_POSTS` |
| Riwayat panggilan WhatsApp | `CALLS` |
| Riwayat tontonan YouTube | `VIDEOS` |
| Transkrip Memo Suara | `js/transkrip.js` (`REKAMAN`) |
| Aplikasi lain | `APPS` |

Wallpaper: ganti file di `assets/wallpapers/` dengan nama yang sama.

## Aturan menulis
- Teks diapit tanda kutip: `'Halo'`. Kalau teks berisi `'`, pakai `"Jum'at"`.
- Pisahkan tiap isian dengan koma.
- Waktu: `'2026-12-25T19:00'` (tahun-bulan-tanggal T jam:menit).

## Contoh: menambah catatan
    notes: [
      ['Belanja', 'Kemarin', 'Susu, roti, telur.'],
      ['Ide', 'Hari ini', 'Tulis idemu di sini.'],
    ],

## YouTube
- Isi riwayat tontonan di `VIDEOS` dalam `js/data.js`.
- Jika ID video asli tersedia dari `youtube.com/watch?v=ABC123`, isi `id: 'ABC123'`.
- Jika ID kosong, halaman detail menampilkan placeholder, bukan video acak.

## Memo Suara
- Tujuh rekaman diatur dalam `js/transkrip.js` melalui `REKAMAN`.
- Format: `[Day, 'judul', durasiDetik, \`transkrip\`]`.
- Transkrip muncul saat rekaman dibuka/diputar. Pemutar saat ini simulasi; belum ada file audio asli.

## Tes
- `?now=2026-12-25T18:59` memajukan jam cerita.
- `?call=Ibu` mencoba panggilan.
- `?reset` menghapus progres chat.

## Menyimpan ke GitHub
1. Ubah file, lalu **Commit changes**.
2. Di `index.html`, naikkan angka `?v=` file yang kamu ubah (misalnya `data.js?v=8` jadi `?v=9`).
3. Tunggu beberapa menit, lalu muat ulang halaman.

Kalau layar kosong, biasanya ada koma atau kutip yang kurang.

## Ikon
- Semua ikon ada di `js/icon-library.js`, contoh: `SVGLIB.IG.heart`.
- Ikon app di Home diatur lewat daftar `PAKAI` di `js/icons.js`.
- `assets/icons/svg/` berisi salinan per file. Mengubah file di sana tidak mengubah tampilan app.

## Foto asli
Taruh di `assets/photos/P01.jpg`, lalu tulis `'P01'` di `FOTO_ADA` (`js/data.js`).

## Keyboard
Baris berawalan `>` di bab yang sedang berjalan akan "diketik" Ranu saat pembaca mengetuk kolom pesan.
