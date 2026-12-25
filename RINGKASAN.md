# Ringkasan Proyek (untuk dilanjutkan di akun atau chat mana pun)
Terakhir diperbarui: 25 Des 2026

## Prompt pembuka (salin ke chat baru, lampirkan file ini)
> Lanjutkan proyek saya sesuai RINGKASAN.md. Jangan bangun dari nol. Baca repositori dan CHANGELOG.md dulu, lalu kerjakan tahap berikutnya.

## Repositori
- Proyek saya (utama): https://github.com/doremiiang/Prototype
- Live: https://doremiiang.github.io/Prototype/
- Referensi desain (sudah dapat izin): https://github.com/antarestars8-ops/HP-Kino
  - Saat diaudit, versi terbarunya layar hitam; bandingkan dengan 2 commit sebelumnya.

## Permintaan
1. Layar dibangun JavaScript sebagai layer bertumpuk.
2. Bisa dipasang (PWA), push notification, panggilan, suara.
3. Claude di referensi diganti YouTube, KakaoTalk diganti WhatsApp. Lainnya sama dengan referensi.

## Yang harus dipertahankan
Data cerita di `js/data.js`, nama Ranu, passcode 0670, wallpaper, Cikarang, UI bahasa Inggris, cerita bahasa Indonesia, `?now=` dan `?reset`, progres chat, HTML/CSS/JS biasa tanpa build.

## Aturan kerja
- Wajib di setiap permintaan perubahan. Selalu sebutkan: perubahan, yang harus dicek, kegiatan selanjutnya.
- Perbarui CHANGELOG.md dan RINGKASAN.md di setiap kiriman.
- Konten yang belum ada dibuat contoh yang mudah diubah (lihat PANDUAN.md).

## Status
- Pembaruan 1 dan 2 sudah diunggah. Pembaruan 3 sudah dikirim, menunggu diunggah dan dites.
- Belum dites di browser oleh Claude.
- Layar utama kini dibuat di `js/screens.js` (bukan lagi di `index.html`).
- Belum: header seragam, ikon detail, tampilan khusus app lain, push saat aplikasi tertutup (Supabase, minta diajari).
- Senter hanya berubah tampilan; tombol kamera belum berfungsi.

## Selanjutnya
1. Unggah dan tes Pembaruan 3.
2. Tahap 3: header, ikon, tampilan app lain.
3. Belajar Supabase.
