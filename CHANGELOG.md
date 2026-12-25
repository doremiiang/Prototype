# Catatan Pembaruan

Pembaruan terbaru ditulis paling atas. File ini diperbarui di setiap kiriman.

## Pembaruan 3 (25 Des 2026)

**Perubahan**
- Lock, Passcode, Home, dan jendela app sekarang dibuat oleh `js/screens.js`.
- WhatsApp: tab Chats dan Calls, bisa pakai foto profil (`foto: 'assets/...'` di `CHATS`).
- Photos: judul per bulan, tab Library dan For You, kartu Memories.

**Perlu dicek**
- [ ] Buka kunci, home, dan semua ikon masih berfungsi.
- [ ] Chat, balasan, notifikasi, dan badge WhatsApp.
- [ ] Tab WhatsApp dan Photos, lalu buka satu foto.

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
- Tahap 3: header seragam, ikon lebih detail, dan tampilan khusus untuk app lain.
- Nanti: Supabase untuk push saat aplikasi tertutup.
