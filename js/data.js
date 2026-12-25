// ===== Cerita: edit di sini (isinya masih CONTOH) =====
// Pesan: [dari, teks, 'YYYY-MM-DDTHH:MM', pilihan?]   dari: 'me' = Ranu, 'them' = lawan chat
// pilihan = { id:'unik', opsi:[ { teks, balasan:['...', '...'] } ] }
const CHATS = [
  { id: 'nanda', name: 'Nanda', msgs: [
    ['them', 'Mas, sudah tidur?', '2026-12-24T22:10'],
    ['me', 'Belum. kenapa?', '2026-12-24T22:12'],
    ['them', 'Jangan lupa sarapan besok, ya.', '2026-12-24T22:13'],
    ['them', 'Nanti malam jadi ikut makan bareng keluarga?', '2026-12-25T09:00', { id: 'makan', opsi: [
      { teks: 'Jadi, sayang', balasan: ['Yeay', 'Berangkat jam 7 ya'] },
      { teks: 'Kayaknya nggak bisa', balasan: ['Lho, kenapa?', 'Ya udah. Kabarin kalau berubah pikiran'] },
    ] }],
  ] },
  { id: 'ibu', name: 'Ibu', msgs: [
    ['them', 'Nak, pulang jam berapa?', '2026-12-25T08:15'],
  ] },
];

// Foto galeri (CONTOH). Taruh fotomu di assets/photos/ lalu tulis di sini.
// at = kapan foto itu muncul di galeri (ikut jam cerita)
const PHOTOS = [
  { src: 'assets/wallpapers/lockscreen.jpg', at: '2026-12-20T17:40', ket: 'Contoh foto 1' },
  { src: 'assets/wallpapers/homescreen.jpg', at: '2026-12-24T19:05', ket: 'Contoh foto 2' },
];

// Panggilan masuk sesuai jam cerita (CONTOH)
const CALLS = [{ name: 'Ibu', at: '2026-12-25T19:00' }];
// YouTube (CONTOH). id = bagian setelah watch?v=
const VIDEOS = [
  { title: 'Contoh video 1', channel: 'Kanal A', id: '' },
  { title: 'Contoh video 2', channel: 'Kanal B', id: '' },
];

// Isi aplikasi lain (CONTOH). Format: ['judul', 'keterangan kecil', 'isi']
const APPS = {
  notes: [['Belanja', 'Kemarin', 'Susu, roti, telur.']],
  mail: [['Kampus', 'Jadwal baru', 'Kelas pindah ke hari Senin.']],
  calendar: [['Makan malam keluarga', '25 Des, 19:00', 'Di rumah.']],
  clock: [['06:30', 'Alarm harian', 'Aktif.']],
  weather: [['Cikarang 28°', 'Berawan', 'H:30° L:24°']],
  settings: [['Wi-Fi', 'Rumah', 'Tersambung.']],
  instagram: [['nanda', 'Postingan', 'Sore yang cerah.']],
  x: [['@ranu', '2 jam', 'Ngantuk.']],
  safari: [['Riwayat', 'resep nasi goreng', 'Contoh halaman.']],
  music: [['Lagu Contoh', 'Artis Contoh', 'Belum ada audio.']],
  health: [['Langkah', 'Hari ini', '4.200 langkah.']],
  camera: [['Kamera', 'Contoh', 'Belum mengambil foto.']],
  findmy: [['Nanda', 'Lokasi', 'Tidak ada pembaruan.']],
};
