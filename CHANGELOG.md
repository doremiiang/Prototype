# Catatan Pembaruan

Pembaruan terbaru ditulis paling atas. File ini diperbarui di setiap kiriman.

## Pembaruan 2 (25 Des 2026)

**Perubahan**
- Lock screen: jam lebih besar, notifikasi di bawah, ikon senter dan kamera, ketuk atau geser untuk membuka, tombol Cancel.
- Gesture: geser dari bawah ke home.
- Aplikasi kosong diisi konten contoh (`APPS` di `js/data.js`).
- Tambah `PANDUAN.md`.

**Perlu dicek**
- [ ] Buka kunci dengan ketuk dan geser, passcode 0670, tombol Cancel.
- [ ] Geser dari bawah ke home dan geser dari kiri untuk kembali.
- [ ] Semua aplikasi terbuka dan bisa kembali.
- [ ] Gesture tidak mengganggu scroll di chat dan foto.
- [ ] WhatsApp, Photos, dan progres chat lama masih jalan.
- Catatan: senter hanya berubah tampilan, tombol kamera belum berfungsi.

## Pembaruan 1 (25 Des 2026)

**Perubahan**
- Layer JavaScript untuk YouTube, halaman video, dan Contacts.
- Bisa dipasang ke home screen, ada suara, simulasi panggilan, notifikasi lokal.

**Perlu dicek**
- [ ] Pasang ke home screen.
- [ ] Panggilan lewat `?call=Ibu` (ketuk layar sekali agar ada suara).
- [ ] Izin notifikasi muncul saat membuka WhatsApp.

## Selanjutnya
- Tahap 2: rapikan WhatsApp, Photos, header aplikasi; pindahkan lock dan home screen ke layer JavaScript.
- Tahap 3: lengkapi tampilan aplikasi lain.
- Nanti: belajar Supabase untuk push saat aplikasi tertutup.
