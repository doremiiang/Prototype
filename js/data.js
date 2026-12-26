// ===== Cerita Ranu × Nanda =====
// Baris berawalan ~ = fragmen anomali: berkedip sebentar di dalam chat lalu hilang.
// S(hari, 'jam', `baris`): baris berawalan > = dikirim Ranu. Hari 0 = pertama kali dibuka.
const S = (day, hm, text) => text.trim().split('\n').map((t, i) => {
  const at = new Date(Date.parse(D(day, hm)) + i * 20000);
  return [t[0] === '>' ? 'me' : t[0] === '~' ? 'ghost' : 'them', t.replace(/^[>~]/, ''), at.toISOString()];
});
const chat = (id, name, ...m) => ({ id, name, msgs: m.flat() });
const CHATS = [
chat('nanda', 'Nandaku 🤍',
 S(-292,'20:00',`Lima tahun. Masih betah?\n>Masih\nJawabannya pendek banget\n>Lihat meja\n...Mas. Ini tempat makan balas budi\n>Yang sekarang aku udah nggak kaget sama bonnya`),
 S(-200,'11:00',`Mas, aku lagi pengen makan yang waktu itu\n>Yang balas budi?`),
 S(-40,'21:00',`Mas, inget nggak dulu kamu ngechat aku pake "saya"\n>Kenapa sayang?\n"Selamat siang. Saya Ranu. Apakah Nanda sedang ada kelas?"\n>Itu namanya sopan\nKayak mau nagih tugas kelompok wkwk\n>Kamu juga balesnya "Iya, Mas Ranu"`),
 S(-20,'19:30',`Mas, anakmu nggak mau tidur sendiri\nKatanya kamarnya kejauhan\n>Kamarnya sebelahan\nMenurut dia itu sejauh Neptunus\n>Yaudah temenin dulu\nSama kamu. Aku kemarin udah\n>Gantian, siap`),
 S(-14,'12:15',`>[foto soto] Laporan\nDiterima\nBtw sambelnya kebanyakan\n>Dari foto keliatan?\nDari suamiku keliatan`),
 S(-9,'16:00',`MAS\nSAKA JATOH DARI SOFA\n>Nangis nggak\nNangis. Oke. Es batu, lap, peluk\nAku bilang ke dia, lihat Papa dulu, pelan-pelan aja\n>Terus?\nSekarang minta es krim\n>Sembuh total\nAku yang belum. Tanganku masih gemeter wkwk`),
 S(-4,'12:00',`Deadline. Jangan ajak aku ngobrol\n>Oke\nKok oke doang\n>Udah makan belum sayang?\nBelum\n>Buka pintu\n...MAS KOK DI RUMAH\n>Bawa nasi padang`),
 S(-1,'18:00',`Tali tasku putus dikit\n>Ganti aja tasnya\nNggak ah. Gantungannya udah pas di situ\n>Yang kuningnya udah bulukan\nBulukan tapi setia`),
 S(0,'07:12',`Mas\nKostumnya jangan ketinggalan di mobil\nCincinnya udah aku lem ulang, jangan didudukin 🙏\n>Siap sayang\n>Udah di tangan anaknya\nITU LEBIH BAHAYA`),
 S(0,'12:20',`>[foto bekal] Laporan\n>Kenapa nasinya bentuk beruang\n...\nMAS ITU BEKAL SAKA\n>Pantesan sosisnya gurita\nTerus anakku makan sambel teri kamu??\n>Aman, belum dibuka. Sudah aku telepon Bu Sinta\n>Marlo nanya apa aku lagi diet lucu\nWKWKWKWK`),
 S(0,'20:00',`>Belum tidur?\nBelum. Lagi mandangin Saka tidur masih pake cincinnya\n>Lepas nanti penyok\nNggak tega\n>Yaudah aku yang lepas`),
 S(1,'17:00',`Balon 20 cukup nggak\n>Cukup\nKamu udah niup berapa\n>Tiga\nDalam satu jam??\n>Dua diambil anaknya`),
 S(2,'19:00',`Lima tahun, Mas\nKemarin dia masih segede guling kecil\n>Sekarang udah bisa nawar jam tidur\nNurun kamu\n>Ngeyelnya nurun Papa`),
 S(10,'19:00',`Mas tadi tidurnya lama banget\n>Jam berapa emang\nNggak tau. Lama aja\nNanti pulang beli telur ya\n>Kemarin kan udah\nKemarin yang mana?`),
 S(15,'19:00',`Seru ya tadi. Saka diem pas lampunya mati\n>Aku fotoin kok nggak ada ya\nKamu nggak foto, Mas\n>Foto. Tiga kali\nYaudah, yang penting kamu lihat`),
 S(17,'21:00',`>Sayang, kamu ngerasa ada yang aneh nggak\nAneh gimana, Mas?\n>Foto yang di planetarium beneran nggak ada\nKamu capek kayaknya\nMau aku masakin sup?\n>Aku nanya foto\nIya, supnya pake jagung ya`),
 S(21,'19:50',`>Sayang kamu di mana\n>Saka udah dijemput?\nDi rumah, Mas\n>Aku di rumah\n~Lihat aku dulu. Pelan-pelan aja.`),
 S(27,'19:50',`>Kalau aku lupa sesuatu yang penting, kamu bakal kasih tau kan\nMas udah beli galon?\n>Nanda\n~Lihat aku dulu. Pelan-pelan aja.`)),
chat('kecil', 'Keluarga Kecil',
 S(-20,'20:00',`Nanda: Yang nyalain AC 16 siapa\n>Saturnus dingin katanya\nNanda: Saturnus apa ayahnya Saturnus\nSaka: aku tidur sama ayah papa yaaa 🥺🪐`),
 S(-7,'17:00',`Nanda: Malam ini mau makan apa\nSaka: naget dino 🦖\n>Ikut Saka\nNanda: Kalian berdua umurnya sama ya`),
 S(0,'17:00',`Saka: AYAHHHH\nSaka: Papa liat aku gmbar aaapaaa 😎\nNanda: Bagus, Sayang. Tapi janjinya iPad sampai jam berapa?\nSaka: 5 menit 👽\n>Jagoan, iPad-nya taruh nak\n>Ayah kunci sekarang.\nSaka: Ayah jangannn 😱😢😭`),
 S(21,'18:00',`Nanda: Jangan lupa galon\nSaka: ayah bangun\nSaka: eh salah 😝 ayah PULANG`),
 S(25,'18:00',`>Kalian lagi di mana\nSaka: ayah liat gambar aku\n>Mana, Nak\nSaka: [foto tidak dapat dimuat]\n>Papa mana\nSaka: ayah jangan nanya terus nanti pusing 🪐`)),
chat('ibu', 'Ibu',
 S(0,'08:15',`Minggu depan makan di rumah ya. Ibu masak rawon.`),
 S(19,'20:00',`>Bu, waktu aku kecelakaan dulu aku dirawat berapa lama\nSudah makan, Mas?\n>Sudah. Berapa lama, Bu\nJangan tidur terlalu malam.\nIbu kangen.`),
 S(21,'09:00',`Mas, sudah makan?\nIbu di sini.`)),
chat('wisesa', 'Wisesa',
 S(-60,'22:00',`bro gue masih nunggu komisi mak comblang\n>Udah dibayar pake katering nikahan\nitu 6 tahun lalu\nlu minta nomor dia tuh mukanya kayak mau minjem duit\n>Gue cuma mau bilang makasih\nmakasih kok sampe punya anak`),
 S(10,'22:00',`ran, lu denger gue ngga sih\n>Denger apa\nhah? gue ngga chat apa apa`),
 S(20,'22:00',`>Ses, pertama kali gue ketemu Nanda itu gimana\nlah lu yang ngalamin\n>Gue nggak inget urutannya\neh bola semalem lu nonton ga\n>Jawab dulu\ngue disini ran`)),
chat('shawn', 'Ko Shawn', S(22,'13:00',`>Ko, Nanda belakangan aneh nggak\nAneh dari lahir\n>Serius, Ko\nDia nitip nanya, lu mau kopi nggak\n>Dia di sebelah aku\nOh ya?`)),
chat('sinta', 'Bu Sinta TK',
 S(0,'14:00',`Pak, tadi Saka bilang cincin Saturnus itu sama seperti cincin Ayah dan Papanya.\n>Maaf kelasnya jadi heboh, Bu`),
 S(23,'10:00',`>Bu, Saka masuk hari ini?\nKostumnya lucu sekali, Pak.\n>Itu sudah tiga minggu lalu, Bu\nIuran kegiatan ditunggu sampai Jumat 🙏`)),
chat('adiwangsa', 'Keluarga Adiwangsa', S(0,'18:00',`Bapak: [video: kucing jatuh dari kulkas]\nWildan: mas, kado saka titip di aku aja dulu. jangan bilang anaknya\nIbu: Saka mau kue apa?\n>Saturnus, Bu\nIbu: Kue bentuknya bagaimana itu.`)),
chat('karsa', 'Keluarga Karsa', S(0,'16:00',`Mama Meilani: Ahma kirim bakcang sama sup. Dimakan, jangan difoto saja.\nPapa Hendra: Saka, Pluto itu planet bukan?\nNanda: Pa, jangan dipancing\nKo Shawn: Panggil gue Koko dong sekali-sekali.\nNanda: Ogah. Kita cuma beda setahun kalii.\nKo Shawn: Setahun tetep setahun.\nNanda: Waktu kecil aja kita dikira kembar wlee`)),
chat('tk', 'TK B Matahari', S(-1,'15:00',`Bu Sinta: Besok Hari Luar Angkasa. Kostum dipakai dari rumah ya.\nMama Alya: Kalau jadi bulan boleh pakai piyama?\nBu Sinta: Boleh sekali.`)),
chat('tim', 'Tim Proyek', S(0,'13:00',`Pak Jaya: Revisi denah masuk hari ini.\nMarlo: on it. Ranu, is that a bear in your lunch\nJendral: saksi mata, itu beruang\nJusa: rapat diundur jam 4\nPak Jaya: Fokus.`)),
chat('yani', 'Bu Yani Katering', S(0,'09:00',`Pak, menunya jadi nasi kuning atau mie ulang tahun?\nSisa pembayarannya bisa sebelum hari H ya.`), S(1,'10:00',`>Dua-duanya, Bu. Sudah saya transfer`)),
];

// ---- Foto. Punya file aslinya? Taruh di assets/photos/P01.jpg lalu tulis 'P01' di FOTO_ADA.
const FOTO_ADA = [];
const RAW = `-2484|Foto pertama berdua, miring;-2118|Tangan bercincin di atas berkas;-1824|Tangan kecil. Halo;-1459|Krim kue di hidung;-292|Nanda pura-pura baca bon;-132|Gudeg, Saka ketiduran;-40|Kopi dingin, gantungan kuning;-6|Resep sup, roket;0|Saka jadi Saturnus;0|Bekal nasi beruang. Laporan;2|Tiup lilin;10|Meja makan, empat kursi;-2400|Nanda tertawa, buram;-2118|Habis akad, dasi miring;-1900|Bayangan di trotoar;-700|Nanda ketiduran pegang stylus;-200|Selfie di lift;-60|Nanda pakai kaus Ranu;-14|Pap manyun;-1700|Saka tidur di dada Ayah;-1500|Merangkak ke kamera;-1200|Pakai sepatu Ayah;-800|Coretan di tembok;-400|Seragam pertama;-90|Selfie dahi;-30|Menyusun planet;-9|Lutut merah, es krim;-1|Hafalan pakai cincin;2|Sepeda baru;-2000|Meja dua keluarga;-1400|Digendong Akong;-900|Imlek;-500|Lebaran;-100|Cabai Bapak;8|Rawon, satu kursi buram;-132|Papan stasiun;-132|Jendela kereta;-132|Saka di kaca;-131|Becak;-131|Malioboro;-131|Menawar kaus;-130|Candi, payung kuning;-130|Es krim meleleh;-129|Koper pulang;-45|Harga kartu Pokémon;-25|Jadwal TK;-10|Cara betulkan tali tas;-3|Rundown Luar Angkasa;13|Jadwal planetarium;-19|Remote AC;-15|Struk, galon lupa;-12|Makan siang kantor;-8|Macet;-4|Nasi padang;-2|Foto jempol;1|Balon;6|Saka tidur melintang;11|Lampu lorong, terang sekali`;
// gambar sementara; dipakai Foto, Instagram, dan Kamera
const fotoSrc = (id, ket) => FOTO_ADA.includes(id) ? `assets/photos/${id}.jpg` : 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="#c9cede"/><text x="200" y="190" font-size="40" text-anchor="middle" fill="#2a2f4a">${id}</text><text x="200" y="240" font-size="22" text-anchor="middle" fill="#2a2f4a">${ket}</text></svg>`);
// album -> daftar ID foto. Video: V01-V03.
const ids = s => s.split(' ').map(x => x.includes('-') ? x.split('-') : [x]).flatMap(([a, b]) => b ? Array.from({ length: b - a + 1 }, (_, i) => +a + i) : [+a]).map(n => 'P' + String(n).padStart(2, '0'));
const ALBUMS = {
  Favorit: ids('1-3 13 14 20'),
  'Ranu & Nanda': ids('1 5 7 13-19'),
  Family: ids('2 11 30-35'),
  Saka: ids('3 4 9 11 20-29'),
  Liburan: ids('6 36-44'),
  'Tangkapan Layar': ids('8 45-49'),
  Video: ['V01', 'V02', 'V03'],
};
const VID = [['V01', 0, 'Saka menyebut urutan planet. Pluto dua kali'], ['V02', 2, 'Tiup lilin, gagal, diulang'], ['V03', -132, 'Sawah lewat, Saka menghitung sapi']];
let PHOTOS = RAW.split(';').map((r, i) => { const [day, ket] = r.split('|'); return { id: 'P' + String(i + 1).padStart(2, '0'), day: +day, ket }; })
  .concat(VID.map(([id, day, ket]) => ({ id, day, ket, video: true })))
  .map(p => ({ ...p, at: D(p.day, '12:00'), src: fotoSrc(p.id, p.ket) }))
  .filter(p => DAY < 21 || p.day < -40 || (DAY < 27 && p.day % 2 === 0))
  .filter(p => DAY < 27 || p.day < -1800);
// Mulai Day +15 foto Saka berkurang (terbaru dulu), tanpa masuk Recently Deleted
if (DAY >= 15) {
  const gone = PHOTOS.filter(p => ALBUMS.Saka.includes(p.id) && p.day > -1800).sort((a, b) => b.day - a.day).slice(0, DAY >= 21 ? 8 : 4).map(p => p.id);
  PHOTOS = PHOTOS.filter(p => !gone.includes(p.id));
}

// ---- Instagram: [hari, akun, ID foto, caption, suka, komentar]
const IG_USERS = {
  ranuadiwangsa: { name: 'Ranu Adiwangsa', highlights: ['Saka', 'Cintaku'] },
  nandakarsa: { name: 'Nanda Karsa', highlights: ['👨‍👩‍👦‍👦', '❤️'] },
};
// Mulai reset (Day +27) postingan baru hilang, yang lama bertahan
const lama = r => DAY < 27 || r[0] < -1000;
const IG_POSTS = [
  [-2118, 'ranuadiwangsa', 'P14', 'Sah', 214],
  [-1824, 'ranuadiwangsa', 'P03', 'Halo, Saka', 301],
  [-1459, 'ranuadiwangsa', 'P04', 'Satu', 188],
  [-292, 'ranuadiwangsa', 'P05', 'Lima. Masih', 176, [['wisesa', 'Komisi gue mana']]],
  [-132, 'ranuadiwangsa', 'P06', 'Jogja, koper jadi kasur', 142, [['nandakarsa', 'Kopernya aku yang geret ya Mas']]],
  [-40, 'ranuadiwangsa', 'P07', 'Kopinya dingin lagi', 97, [['ko.shawn', 'Buang. Udah basi itu']]],
  [-200, 'nandakarsa', 'P17', 'Mas foto aku, hasilnya begini', 233],
  [-291, 'nandakarsa', 'P05', 'Anniv. Dia latihan muka nggak kaget', 265, [['wisesa', 'Komisi gue mana']]],
  [-131, 'nandakarsa', 'P41', 'Jogja', 190],
  [-60, 'nandakarsa', 'P57', 'Sketsa Saka tidur', 412, [['ranuadiwangsa', 'Mirip. Ngileran juga']]],
  [-45, 'nandakarsa', 'P07', 'Kopi ke-2, masih penuh', 156],
  [-10, 'nandakarsa', 'P08', 'Roket kardus', 178],
  [-4, 'nandakarsa', 'P54', 'Deadline, tolong', 121],
  [0, 'nandakarsa', 'P09', 'Astronot gagal, jadi planet', 356],
  [2, 'nandakarsa', 'P11', 'Lima tahun jadi Papa', 389],
].filter(lama);
// story: [hari, akun, ID foto, teks] (tampil 1 hari)
const IG_STORIES = [[2, 'nandakarsa', 'P11', 'Kue Saturnus, cincinnya miring. "Ayahnya yang bawa"']];

// ---- X: [hari, jam, akun, teks, balasan]
const X_USERS = { ranu: 'Ranu', nanda: 'Nanda', wisesa: 'Wisesa', wildan: 'Wildan' };
const X_POSTS = [
  [-292, '22:10', 'ranu', 'Lima tahun. Orang yang sama, untungnya'],
  [-30, '17:45', 'ranu', 'Rapat jam 4 jadi jam 6'],
  [-15, '18:50', 'ranu', 'Galon lupa lagi'],
  [-8, '18:20', 'ranu', 'Macet. Saka nanya kenapa mobil nggak terbang'],
  [-25, '07:05', 'nanda', 'Ada yang manasin mobil sampai aku selesai satu halaman'],
  [-5, '14:30', 'nanda', 'Klien: bisa lebih ceria?\nAku: (tidak ceria)'],
  [-2, '20:15', 'nanda', 'Anakku tanya Pluto sedih nggak. Aku nggak siap'],
  [10, '18:30', 'nanda', 'Kalau ada yang tidur lama banget, boleh dibangunin kan', [['wisesa', 'romantis amat lu berdua'], ['wildan', 'kak itu mas ranu kan']]],
].filter(lama);

const CALLS = [
  { name: 'Nandaku 🤍', at: D(-9, '16:10'), direction: 'in', duration: '0:31', transcript: 'T04' },
  { name: 'Nandaku 🤍', at: D(0, '07:40'), direction: 'in', duration: '0:38', transcript: 'T01' },
  { name: 'Nandaku 🤍', at: D(1, '17:30'), direction: 'out', duration: '0:22', transcript: 'T05' },
  { name: 'Ibu', at: D(10, '18:15'), direction: 'in', duration: '0:29', transcript: 'T02' },
  { name: 'Nandaku 🤍', at: D(21, '19:50'), direction: 'out', duration: '0:44', transcript: 'T03' },
];
const VIDEOS = [
  { title: 'Video tentang planet', channel: 'Riwayat tontonan', id: '', note: 'Riwayat video planet' },
  { title: 'CoComelon', channel: 'Riwayat tontonan', id: '', note: 'Video anak' },
  { title: 'Video Pokémon', channel: 'Riwayat tontonan', id: '', note: 'Video Pokémon' },
];

// ---- Aplikasi lain: [hari, judul, keterangan, isi]
const pick = (...rows) => rows.filter(r => r[0] <= DAY).map(r => r.slice(1));
const memo = DAY >= 2 && DAY < 15;
const APPS = {
  notes: DAY >= 27 ? [] : pick(
    [-99,'Belanja minggu ini','Disematkan','Telur, galon, susu Saka, lem, kopi Nanda. Satu barang lagi (pasti lupa)'],
    [-99,'Jangan dilupakan soal Saka','Disematkan','Nggak suka daun bawang. Lampu lorong nyala. Kalau nangis, peluk dulu'],
    [-99,'Ide hadiah Nanda','Keluarga','Mug penghangat. Gantungan baru? Jangan, dia sayang yang lama'],
    [-99,'Pertanyaan aneh','Saka','"Saturnus kalau cincinnya lepas, masih Saturnus?"'],
    [-99,'Tumbuh kembang','Saka','Kata pertama: Yah. Papa protes 3 hari'])
    .concat(memo ? [['Tanpa judul', '', 'Aku nggak ingat persis pertama kali lihat kamu. Yang aku punya cuma suara kamu dan sesuatu warna kuning<br><br>Selebihnya aku ingat semua.']] : []),
  calendar: pick([-99,'Deadline ilustrasi Nanda','H-4','Jangan diajak ngobrol'],[-99,'Hari Luar Angkasa TK B','Day 0','Bawa cincin'],[-99,'Ulang tahun ke-5 Saka','+2 hari','Kue Saturnus'],[-99,'Makan di rumah Ibu','+8 hari','Rawon'],[-99,'Planetarium bertiga','+15 hari','3 tiket']),
  phone: pick([0,'Nandaku 🤍','0:38','Nanda: Mas, cincinnya?<br>Ranu: Di anaknya<br>Nanda: Didudukin nggak?<br>Ranu: ...Sedikit'],
    [10,'Ibu','0:29','Ibu: Mas, dengar Ibu?<br>Ranu: Dengar, Bu. Kenapa?<br>Ibu: Ibu cuma mau kamu dengar.'],
    [21,'Nandaku 🤍','0:44','Ranu: Kamu di mana<br>Nanda: Di sini.<br>Ranu: Aku nggak lihat<br>Nanda: Lihat aku dulu. Pelan-pelan aja.<br>(sambungan terputus)']),
  mail: pick([-99,'Tiket Yogyakarta','3 orang','Kereta dan hotel.'],[-99,'Reservasi meja pojok','Anniversary','Terkonfirmasi.'],[1,'Invoice Bu Yani','Katering','Lunas.'],[15,'E-tiket planetarium','3 orang','Status: digunakan 1']),
  safari: [['kenapa Saturnus punya cincin', 'Tab', 'Cincinnya dari es dan batu.'], ['sup untuk anak', 'Tab', 'Resep.'], ['harga kartu Pokémon', 'Tab', 'Pencarian.']],
  clock: [['Mas bangun', 'Alarm', 'Aktif'], ['Jemput Saka', 'Alarm', 'Aktif'], ['19:58', 'Tanpa nama', 'Aktif']],
  weather: [['Jakarta 28°', 'Berawan', 'H:30° L:24°']],
  settings: [['iPhone Ranu', 'Nama perangkat', 'Ranu'], ['Durasi Layar', 'iPad Saka', '1 jam per hari']],
  music: [['Lagu yang Disukai', 'Lngshot', 'Belum ada audio.']],
  health: [['Langkah', 'Hari ini', DAY < 21 ? '4.200 langkah. Tidur 6 j.' : '0 langkah. Tidur —']],
  findmy: [['Nanda', 'Lokasi', DAY < 21 ? 'Rumah' : 'Lokasi tidak ditemukan'], ['iPad Saka', 'Lokasi', DAY < 21 ? 'Rumah' : 'Lokasi tidak ditemukan']],
};

// ---- Anomali Day 27: nama berubah, chat terbaru hilang setelah chatnya ditutup
const trim = c => { c.msgs = c.msgs.filter(m => Date.parse(m[2]) < Date.parse(D(-100))); };
if (DAY >= 27) {
  CHATS[0].name = 'Nanda (sepupu Wisesa)';
  CHATS.forEach(c => { if (STORY.x[c.id]) trim(c); });
}

// pertama kali dibuka: pesan lama dianggap sudah dibaca
try {
  if (!localStorage.getItem('ranu:chat')) localStorage.setItem('ranu:chat', JSON.stringify({ ans: {}, seen: Object.fromEntries(CHATS.map(c => [c.id, Date.parse(D(0, '00:00'))])) }));
} catch (e) {}
