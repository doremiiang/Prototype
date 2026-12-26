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
Data cerita di js/data.js, nama Ranu, passcode 0670, kedua wallpaper, Jakarta, UI dan cerita bahasa Indonesia, daftar app termasuk YouTube, ?now= dan ?reset, progres chat, HTML/CSS/JS terpisah tanpa build.

## Pembaruan
1. Layer JS (YouTube, video, Contacts), bisa dipasang, suara, simulasi panggilan, notifikasi lokal. SUDAH di GitHub.
2. Lock screen baru, gesture, konten contoh (APPS), PANDUAN.md. SUDAH di GitHub.
3. js/screens.js, tab WhatsApp (Chats, Calls) dan foto profil, Photos per bulan dan Memories. SUDAH di GitHub.
4. Perbaikan animasi keluar app (features.js, homescreen.css, index.html). SUDAH di GitHub. Dites otomatis di browser tanpa error JavaScript; belum dites di HP.
5. Ikon dari HP-Kino dan gesture baru (icons.js, gestures.js). SUDAH di GitHub.
6. Koleksi SVG dimasukkan (js/icon-library.js, assets/icons/svg/), ikon Home dan status bar. SUDAH di GitHub.

7. Isi cerita Ranu × Nanda, jam cerita per bab, anomali dan reset (js/story.js). SUDAH di GitHub. Belum dites di HP.

8. Layout HP-Kino untuk 11 app (js/kino.js, css/kino.css). SUDAH di GitHub, lolos tes otomatis di browser, belum dites di HP.

9. Instagram, X, Kamera (js/social.js) dan album Foto. BELUM di GitHub. Lolos tes otomatis, belum dites di HP. Berikutnya: YouTube dan WhatsApp.

10. Keyboard buatan untuk balasan Ranu (js/keyboard.js), label Indonesia, Jakarta. BELUM di GitHub. Lolos tes otomatis Day 0 sampai reset.

11. Ikon Cuaca diganti Memo Suara (js/memo.js); Cuaca dibuka lewat widget. BELUM di GitHub.

## Yang perlu dicek
- [ ] Unggah update 10 sesuai folder (sudah mencakup update 9), lalu tes di HP (daftar di CHANGELOG.md).
- [ ] Tes HP update 7 dan 8: Sleep sampai reset, buka semua app.

## Rencana (ikuti urutan ini)
1. Tes update 7, 8, 9 di HP.
2. Layout YouTube dan WhatsApp ala HP-Kino.
3. Lengkapi isi dari draf (chat, notes, mail, calls, voice memo), syarat special memo, foto asli.
4. Supabase untuk push saat aplikasi tertutup (cek harga terbaru).

## Sudah diputuskan
- Foto Saka mulai berkurang di Day +15.
- Cuaca Jakarta, label Indonesia.

## Keterbatasan saat ini
- Panggilan hanya simulasi tanpa suara lawan bicara.
- Notifikasi hanya saat aplikasi berjalan.
- Senter hanya berubah tampilan; tombol kamera belum berfungsi.
- Notifikasi Calendar di lock screen masih tertimpa notifikasi WhatsApp.
- Cuaca dan agenda widget masih teks tetap.
- Video YouTube belum punya ID (isi di js/data.js).

## Update 12
- "Lihat aku dulu" = anomali tersendiri (awalan ~ di js/data.js), tidak dihubungkan dengan panggilan +21. Transkrip panggilan belum diubah, menunggu keputusan.
- Berikutnya: tes HP, lalu layout YouTube dan WhatsApp ala HP-Kino.

## Update 13
- Layout WhatsApp dan YouTube ala HP-Kino selesai, belum dites di HP. Transkrip rekaman diedit di js/transkrip.js.
- Berikutnya: tes HP (termasuk update 12), lalu lengkapi isi dari draf.

## Update 14
- Detail chat (centang, status, pencarian, mik) selesai, belum dites di HP.
- Berikutnya: tampilan video (feed, pemutar, komentar, navigasi bawah).
