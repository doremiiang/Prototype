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

## Kondisi fitur pada ZIP terakhir
- Fondasi layar HP, lock screen, home, passcode, wallpaper, jam cerita, dan reset sudah tersedia.
- WhatsApp sebelumnya sudah memiliki daftar chat, ruang chat, balasan, notifikasi, pencarian, dan tab Panggilan.
- Memo Suara sudah memiliki daftar rekaman dan pemutar simulasi.
- Instagram, X, Kamera, Photos, dan aplikasi pendukung sudah ada di repository yang diunggah.
- Pembaruan lokal 26 Desember 2026: YouTube difokuskan pada Riwayat tontonan; WhatsApp memiliki lima tab utama; tujuh transkrip Voice Memos dilengkapi.
- Perubahan lokal ini belum dianggap sudah diunggah ke GitHub.

## Yang perlu dicek
- [ ] Terapkan patch ZIP ke root repository dan commit ke GitHub.
- [ ] Tes di HP: kelima tab WhatsApp, pencarian chat, buka grup dari Komunitas, dan riwayat Panggilan.
- [ ] Tes YouTube: pencarian riwayat, buka detail, dan kembali.
- [ ] Tes ketujuh transkrip Memo Suara serta durasi pemutar simulasi.
- [ ] Tes alur Sleep sampai reset dan pastikan progres chat lama tidak rusak.

## Rencana berikutnya
1. Tes patch ini di HP dan perbaiki jika ada masalah layout/interaksi.
2. Lengkapi konten aplikasi lain dari draf (chat, notes, mail, syarat special memo, foto asli).
3. Bahas Supabase untuk push notification saat aplikasi tertutup (cek harga terbaru sebelum implementasi).

## Sudah diputuskan
- Foto Saka mulai berkurang di Day +15.
- Cuaca Jakarta, label Indonesia.

## Pembaruan foto, lagu, YouTube (26 Des 2026)
Sudah terpasang; detail di CHANGELOG.md. Menggantikan catatan lama soal CoComelon, ID video, dan placeholder. Perlu dites di HP.

## Keterbatasan saat ini
- YouTube hanya menampilkan riwayat yang disebut draf; ID video tidak tersedia sehingga halaman detail memakai placeholder.
- Voice Memos belum memiliki file audio asli; durasi dan transkrip disimulasikan.
- Panggilan hanya simulasi tanpa suara lawan bicara.
- Notifikasi hanya saat aplikasi berjalan.
- Senter hanya berubah tampilan; tombol kamera belum berfungsi.
- Notifikasi Calendar di lock screen masih tertimpa notifikasi WhatsApp.
- Cuaca dan agenda widget masih teks tetap.

## Update 12
- "Lihat aku dulu" = anomali tersendiri (awalan ~ di js/data.js), tidak dihubungkan dengan panggilan +21. Transkrip panggilan belum diubah, menunggu keputusan.
- Berikutnya: tes HP, lalu layout YouTube dan WhatsApp ala HP-Kino.

## Update 13
- Layout WhatsApp dan YouTube ala HP-Kino selesai, belum dites di HP. Transkrip rekaman diedit di js/transkrip.js.
- Berikutnya: tes HP (termasuk update 12), lalu lengkapi isi dari draf.

## Update 14
- Detail chat (centang, status, pencarian, mik) selesai, belum dites di HP.
- Berikutnya: tampilan video (feed, pemutar, komentar, navigasi bawah).

## Update 16
- Isi HP diselaraskan dengan draf 1 (lampirkan juga file draf). Belum dites di HP. Detail dan hal yang perlu dicek ada di CHANGELOG.md, Pembaruan 16.
- Berikutnya: tes HP dengan `?reset`, cek lock screen (notifikasi Calendar tertimpa), lalu foto asli.

## Update 17
- WhatsApp tinggal tab Panggilan, Komunitas, Chat (status dan akun tidak dipakai; jangan dikembalikan). Label "Chat". Garis baris antar app dirapikan. Sudah dipotret di Chromium desktop, belum di HP.
- Berikutnya: rapikan layout per app, mulai WhatsApp, banding HP-Kino.

## Update 18
- Ruang chat WhatsApp dirapikan (pengirim grup, media, avatar). Pengguna merasa proyek "kurang greget".
- Usulan berikutnya (belum disetujui): foto asli, lalu momen cerita (getar, mengetik lalu berhenti).

## Update 19
- Pengguna ingin tampilan, suasana, dan cerita semuanya dibuat lebih greget. Suasana tahap 1 selesai.
- Berikutnya: foto asli (dari pengguna), adegan telepon +21, usulan cerita (belum disetujui; urutan peristiwa utama tidak diubah).

## Revisi draf (26 Des 2026)
- T03 jadi Nanda → Ranu, sekitar 20.00; dialog termasuk "Lihat aku dulu" tetap. Lampirkan draf revisi.
- Berikutnya: buat layar panggilan masuk Day +21 di kode.
- Teks anomali di draf 2 sudah ditandai 🔴/🟡 (tanda hanya untuk penulis).

## Update 20
- Chat anomali jelas muncul lalu hilang (awalan ~ di js/data.js). X dan app lain belum. Belum dites di HP.
- Berikutnya: layar telepon Nanda Day +21.

## Update 21
- Layout HP-Kino untuk Foto, bar X, header Instagram. Belum dites di HP.
- Berikutnya: layar telepon Nanda Day +21.

## Update 22
- Layout Instagram/X dirapikan, chat berdua tanpa avatar, jam pesan terkirim mengikuti jam HP. Belum dites di HP. Zip 21 harus diupload dulu.
- Berikutnya: layar telepon Nanda Day +21.

## Pembaruan 23 (26 Des 2026)

**Perubahan**
- css/style.css: safe-area dan mode standalone ala HP-Kino, gaya mode Layar Penuh, `touch-action: pan-y`.
- js/main.js: ukuran frame mengikuti rumus HP-Kino (lebih besar di HP); sakelar Layar Penuh di Pengaturan.
- css/features.css: status bar putih di Jam/Cuaca/Kamera; detail YouTube tanpa pinggiran abu-abu.
- js/features.js: geser dari tepi kiri = kembali.
- js/chat.js: posisi scroll tidak melompat; tanda "·" kosong di Panggilan dihapus.
- index.html: tanpa `?v=`. sw.js: selalu cek ulang file ke server.

**Perlu dicek di HP**
- [ ] Frame, lalu Pengaturan > Layar Penuh (nyala dan mati).
- [ ] Geser kiri di chat, detail YouTube, dan album Foto.
- [ ] Scroll chat ke atas saat pesan baru masuk.

Catatan: WhatsApp saat ini tiga tab (Panggilan, Komunitas, Chat).

## Pembaruan 24 (27 Des 2026)
- Sumber utama: Story Foundation v6 dan isi HP draf 12. Nama: Oris, Seymour, Yuri. Orang tua Ranu: Yogyakarta.
- Chat, telepon (tanpa T06), dan memo Part 1 sudah selaras. Belum dites di HP. Detail di CHANGELOG.md.
- Menunggu keputusan: dua kalimat berdialek Tegal di Keluarga Adiwangsa.
- Berikutnya: layar telepon +21, lalu Instagram/X, Mail, Notes, Kalender, Part 2.

## Pembaruan 25 (27 Des 2026)
- Aplikasi Part 1 diisi dari draf 12; dialek direvisi ke Yogyakarta. Belum dites di HP.
- Berikutnya: layar telepon +21 dan T06, lalu Part 2.

## Pembaruan 26 (27 Des 2026)
- Telepon +21/T06 dan Part 2 sudah dibuat, belum dites di HP.
- Berikutnya: tes HP, samakan tampilan Part 2 dengan Part 1, foto asli.
