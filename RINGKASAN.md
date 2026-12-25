# Ringkasan Serah Terima Proyek
Diperbarui: 26 Des 2026

## Prompt pembuka (salin ke akun baru, lampirkan file ini)
> Lanjutkan proyek saya sesuai RINGKASAN.md. Jangan bangun dari nol, ikuti rencana dan aturan di dalamnya. Balas dalam bahasa Indonesia. Baca repositori dan CHANGELOG.md dulu, lalu bantu saya lanjut.

Lampirkan juga Prototype_vs_HP-Kino_audit_and_comparison.docx, dan Prototype-update-4.zip kalau belum diunggah.

## Repositori
- Proyek utama (sudah berisi hasil prompt dan kustomisasi lama): https://github.com/doremiiang/Prototype
- Live: https://doremiiang.github.io/Prototype/
- Referensi utama untuk desain, layout, navigasi, komponen, interaksi: https://github.com/antarestars8-ops/HP-Kino (sudah dapat izin)
  - Saat audit, versi terbarunya layar hitam; bandingkan dengan 2 commit sebelumnya.

## Permintaan saya
1. Layar dibangun JavaScript sebagai layer bertumpuk.
2. Bisa dipasang, push notification, panggilan, suara.
3. Claude diganti YouTube, KakaoTalk diganti WhatsApp. Lainnya sama dengan referensi.
4. Konten yang belum ada: contoh prototype yang mudah diubah, plus panduan markdown (PANDUAN.md).
5. Ajari saya Supabase nanti (belum pernah coba).

## Aturan wajib di setiap permintaan perubahan
- Sebutkan: perubahan, yang harus dicek, kegiatan selanjutnya.
- Catat di CHANGELOG.md dan perbarui RINGKASAN.md.
- Zip hanya berisi file yang berubah atau baru.

## Pertahankan
Data cerita di js/data.js, nama Ranu, passcode 0670, kedua wallpaper, Cikarang, UI bahasa Inggris, cerita bahasa Indonesia, daftar app termasuk YouTube, ?now= dan ?reset, progres chat, HTML/CSS/JS terpisah tanpa build.

## Pembaruan
1. Layer JS (YouTube, video, Contacts), bisa dipasang, suara, simulasi panggilan, notifikasi lokal. SUDAH di GitHub.
2. Lock screen baru, gesture, konten contoh (APPS), PANDUAN.md. SUDAH di GitHub.
3. js/screens.js, tab WhatsApp (Chats, Calls) dan foto profil, Photos per bulan dan Memories. SUDAH di GitHub.
4. Perbaikan animasi keluar app (features.js, homescreen.css, index.html). BELUM di GitHub. Dites otomatis di browser tanpa error JavaScript; belum dites di HP.
5. Ikon dari HP-Kino dan gesture baru (icons.js, gestures.js). BELUM di GitHub.
6. Koleksi SVG dimasukkan (js/icon-library.js, assets/icons/svg/), ikon Home dan status bar. BELUM di GitHub.

7. Isi cerita Ranu × Nanda, jam cerita per bab, anomali dan reset (js/story.js). BELUM di GitHub. Belum dites di HP.

8. Layout HP-Kino untuk 11 app (js/kino.js, css/kino.css). BELUM di GitHub, belum dites di HP. Berikutnya: Instagram, X, Foto, Kamera, lalu YouTube dan WhatsApp.

## Yang perlu dicek
- [ ] Unggah update 6, cek ikon Home dan status bar di HP.
- [ ] Unggah update 4 sesuai folder, lalu cek animasi keluar app di HP.
- [ ] Buka kunci (ketuk, geser, passcode, Cancel), semua ikon, gesture home dan kembali.
- [ ] Balasan chat, badge, notifikasi, tab WhatsApp dan Photos, buka foto.
- [ ] Pasang ke home screen; tes panggilan dengan ?call=Ibu.

## Rencana (ikuti urutan ini)
1. Unggah dan tes update 4; selesaikan tes HP untuk update 3.
2. Tahap 3: header seragam, ikon lebih detail, tampilan khusus app lain (sederhana dulu: Settings, Clock, Calendar, Weather, Notes; lalu Mail, Phone, Safari, Music, Health, Camera, Find My; terakhir Instagram dan X).
3. Supabase: ajari dan pasang push saat aplikasi tertutup (paket gratis ada, proyek dijeda setelah seminggu tidak aktif; cek harga terbaru).

## Keterbatasan saat ini
- Panggilan hanya simulasi tanpa suara lawan bicara.
- Notifikasi hanya saat aplikasi berjalan.
- Senter hanya berubah tampilan; tombol kamera belum berfungsi.
- Notifikasi Calendar di lock screen masih tertimpa notifikasi WhatsApp.
- Cuaca dan agenda widget masih teks tetap.
- Video YouTube belum punya ID (isi di js/data.js).
