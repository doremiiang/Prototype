// ===== Cerita Ranu × Nanda =====
// Baris berawalan ~ = fragmen anomali: berkedip sebentar di dalam chat lalu hilang.
// S(hari, 'jam', `baris`): baris berawalan > = dikirim Ranu. Hari 0 = pertama kali dibuka.
const S = (day, hm, text) => text.trim().split('\n').map((t, i) => {
  const at = new Date(Date.parse(D(day, hm)) + i * 20000);
  return [t[0] === '>' ? 'me' : t[0] === '~' ? 'ghost' : 'them', t.replace(/^[>~]/, ''), at.toISOString()];
});
const chat = (id, name, ...m) => ({ id, name, msgs: m.flat() });
const CHATS = [
{ ...chat('nanda', 'Nandaku 🤍',
 S(-20,'19:00',`Mas, anakmu nggak mau tidur sendiri\nKatanya kamarnya kejauhan\n>Kamarnya sebelahan\nMenurut dia itu sejauh Neptunus\n>Yaudah temenin dulu\nSama kamu. Aku kemarin udah\n>Gantian, siap`),
 S(-200,'11:00',`Mas, aku lagi pengen makan yang waktu itu\n>Yang balas budi?`),
 S(-14,'12:15',`>[foto soto]\n>Laporan, Sayang. Makan siang soto, nasinya setengah aja\nDiterima\nBtw sambelnya kebanyakan\n>Dari foto keliatan?\nDari suamiku keliatan\nNanti perutmu protes, yang repot aku\n>Repot tapi sayang\nRepot dulu`),
 S(-9,'16:00',`MAS\nSAKA JATOH DARI SOFA\n>Nangis nggak\nNangis. Lututnya merah\nOke. Es batu, lap, peluk\nAku bilang ke dia, lihat Papa dulu, pelan-pelan aja\n>Terus?\nSekarang minta es krim\n>Sembuh total\nAku yang belum. Tanganku masih gemeter wkwk\n>Aku pulang cepet`),
 S(-4,'12:00',`Deadline. Jangan ajak aku ngobrol\n>Oke\nKok oke doang\n>Katanya jangan diajak ngobrol\nYa tapi tanya kek udah makan apa belum\n>Udah makan belum sayang?\nBelum\n>Buka pintu\n...MAS KOK DI RUMAH\n>Bawa nasi padang`),
 S(-1,'18:00',`Tali tasku putus dikit\n>Ganti aja tasnya\nNggak ah. Gantungannya udah pas di situ\n>Yang kuningnya udah bulukan\nBulukan tapi setia\nOh iya lem di laci mana? Cincin Saturnus copot\n>Laci bawah TV\nNggak ada\n>Cari pake mata\nKetemu. Di tasmu, Pak`),
 S(0,'07:12',`Mas\nKostumnya jangan ketinggalan di mobil\nCincinnya udah aku lem ulang, jangan didudukin 🙏\n>Siap sayang\n>Udah di tangan anaknya\nITU LEBIH BAHAYA`),
 S(0,'12:20',`>[foto bekal]\n>Laporan makan siang\n>Sayang, kok nasiku bentuk beruang\n...\nMAS ITU BEKAL SAKA\n>Pantesan sosisnya gurita\nTerus anakku makan sambel teri kamu??\n>Udah aku telepon Bu Sinta. Aman, bekalnya belum dibuka`),
 S(0,'13:05',`>Marlo nanya apa aku lagi diet lucu\nWKWKWKWK\nHabisin ya, Ayah. Gurita nggak boleh disia-siain`),
 S(0,'23:41',`>Belum tidur?\nBelum. Lagi mandangin Saka tidur masih pake cincinnya\n>Lepas nanti penyok\nNggak tega\n>Yaudah aku yang lepas`),
 S(1,'19:00',`Balon 20 cukup nggak\n>Cukup\nKamu udah niup berapa\n>Tiga\nDalam satu jam??\n>Dua diambil anaknya\nKado udah diumpetin?\n>Di bagasi\nMobil yang kamu panasin setengah jam itu?\n>Kadonya jadi hangat\nMas sumpah wkwk`),
 S(2,'19:00',`Lima tahun, Mas\nKemarin dia masih segede guling kecil\n>Sekarang udah bisa nawar jam tidur\nNurun kamu\n>Ngeyelnya nurun Papa`),
 S(10,'19:00',`Mas tadi tidurnya lama banget\n>Jam berapa emang\nNggak tau. Lama aja\nNanti pulang beli telur ya\n>Kemarin kan udah\n~Kemarin yang mana?`),
 S(15,'19:00',`Seru ya tadi. Saka diem pas lampunya mati\n>Aku fotoin kok nggak ada ya\n~Kamu nggak foto, Mas\n>Foto. Tiga kali\nYaudah, yang penting kamu lihat`),
 S(21,'19:50',`>Sayang kamu di mana\n>Saka udah dijemput?\nDi rumah, Mas\n>Aku di rumah`),
 S(21,'19:58',`~Lihat aku dulu. Pelan-pelan aja.`),
 S(-292,'20:00',`Lima tahun. Masih betah?\n>Masih\nJawabannya pendek banget\n>Lihat meja\n...Mas\n[foto Nanda megang bunga mawar] Makasih sayang 🥺❤️\n>Sama sama, sayang ❤️`),
 S(-40,'21:00',`Mas, inget nggak dulu kamu ngechat aku pake “saya”\n>Kenapa sayang?\n“Selamat siang. Saya Ranu. Apakah Nanda sedang ada kelas?”\n>Itu namanya sopan\nKayak mau nagih tugas kelompok wkwk\n>Kamu juga balesnya “Iya, Mas Ranu 🙏🏻”`),
 S(17,'19:00',`>Sayang, kamu ngerasa ada yang aneh nggak\nAneh gimana, Mas?\n>Foto yang di planetarium beneran nggak ada\nKamu capek kayaknya\nMau aku masakin sup?\n>Aku nanya foto\nIya, supnya pake jagung ya`),
 S(27,'19:50',`>Kalau aku lupa sesuatu yang penting, kamu bakal kasih tau kan\nMas udah beli galon?\n>Nanda\n~Lihat aku dulu. Pelan-pelan aja.`)),pin:1 },
{ ...chat('kecil', 'Keluarga Kecil',
 S(-20,'19:00',`Nandaku 🤍: Yang nyalain AC 16 siapa\n>Saturnus dingin katanya\nNandaku 🤍: Saturnus apa ayahnya Saturnus\nSaka anakku 🤍: aku tidur sama ayah papa yaaa 🥺🪐\nNandaku 🤍: Kamu udah gede\nSaka anakku 🤍: blm 5\n>Ada aja kalo ngeles`),
 S(0,'19:00',`Saka anakku 🤍: AYAHHHH\nSaka anakku 🤍: [stiker] [stiker] [stiker]\nSaka anakku 🤍: [foto lantai, blur]\nSaka anakku 🤍: Papa liat aku gmbar aaapaaa 😎\nNandaku 🤍: Bagus, Sayang. Tapi janjinya iPad sampai jam berapa?\nSaka anakku 🤍: 5 meniiiit\nNandaku 🤍: Lima menitnya udah dari setengah jam lalu.\n>Jagoan, iPad-nya taruh nak\nSaka anakku 🤍: [stiker nangis]\n>Ayah kunci sekarang.\nSaka anakku 🤍: Ayah jangannn 😱😢😭`),
 S(21,'19:00',`Nandaku 🤍: Jangan lupa galon\n~Saka anakku 🤍: ayah bangun\n~Saka anakku 🤍: eh salah 😝 ayah PULANG`),
 S(-12,'19:00',`Nandaku 🤍: Tagihan listrik udah keluar\nNandaku 🤍: Tersangka utama: AC\n>Tersangka utama: iPad\nSaka anakku 🤍: Bukan akuuu 🙈`),
 S(-7,'19:00',`Nandaku 🤍: Malam ini mau makan apa\nSaka anakku 🤍: Naget dino 🦖\n>Ikut Saka\nNandaku 🤍: Kalian berdua umurnya sama ya`),
 S(-2,'19:00',`Saka anakku 🤍: [voice note 0:04: “Pluto jangan dibuang”]\n>Nggak dibuang, Nak\nNandaku 🤍: Siapa yang ngasih iPad di meja makan\n>Bukan saya\nNandaku 🤍: “Saya”. Ketahuan`),
 S(25,'19:00',`>Kalian lagi di mana\nSaka anakku 🤍: Ayah liat gambar aku\n>Mana, Nak\n~Saka anakku 🤍: [foto tidak dapat dimuat]\n>Papa mana\n~Saka anakku 🤍: Ayah jangan nanya terus nanti pusing 🪐`)),pin:1 },
{ ...chat('ibu', 'Ibu',
 S(19,'19:00',`>Bu, waktu aku kecelakaan dulu aku dirawat berapa lama\nSudah makan, Mas?\n>Sudah. Berapa lama, Bu\nJangan tidur terlalu malam.\n~Ibu kangen.`)) },
{ ...chat('wisesa', 'Wisesa',
 S(-60,'19:00',`Bro, gue masih nunggu komisi mak comblang\n>Udah dibayar pake katering nikahan\nItu 6 tahun lalu\nLu minta nomor dia tuh mukanya kayak mau minjem duit\n>Gue cuma mau bilang makasih\nMakasih kok sampe punya anak`),
 S(10,'19:00',`~Ran, lu denger gue ngga sih\n>Denger apa\n~Hah? gue ngga chat apa apa`),
 S(20,'19:00',`>Ses, pertama kali gue ketemu Nanda itu gimana\nlah lu yang ngalamin\n>Gue nggak inget urutannya\neh bola semalem lu nonton ga\n>Jawab dulu\n~gue disini ran\nlanjut besok ya`)) },
{ ...chat('shawn', 'Ko Shawn',
 S(22,'19:00',`>Ko, Nanda belakangan aneh nggak\nAneh dari lahir\n>Serius, Ko\nDia nitip nanya, lu mau kopi nggak\n>Dia di sebelah aku\n~Oh ya?`)) },
{ ...chat('sinta', 'Bu Sinta TK',
 S(0,'14:00',`Pak, tadi Saka cerita panjang. Katanya cincin Saturnus itu sama seperti cincin Ayah dan Papanya.\nTeman-temannya jadi periksa cincin orang tua masing-masing 😄\n>Maaf kelasnya jadi heboh, Bu`),
 S(21,'19:00',`Pak Ranu, hari ini Saka menunggu lama.`),
 S(23,'19:00',`>Bu, Saka masuk hari ini?\n~Kostumnya lucu sekali, Pak.\n>Itu sudah tiga minggu lalu, Bu\n~Iuran kegiatan ditunggu sampai Jumat 🙏`)) },
{ ...chat('adiwangsa', 'Keluarga Adiwangsa',
 S(0,'19:00',`Ibu: Minggu depan makan di rumah ya. Ibu masak rawon.\nBapak: [video: kucing jatuh dari kulkas]\nWildan: Mas, kado saka titip di aku aja dulu. Jangan bilang anaknya\nIbu: Saka mau kue apa?\n>Saturnus, Bu\nIbu: Kue bentuknya bagaimana itu`),
 S(21,'19:00',`Ibu: Mas, sudah makan?\n~Ibu: Ibu di sini.`),
 S(-30,'19:00',`Ibu: Mas, Saka tingginya sudah berapa?\n>Sepinggang lebih dikit, Bu\nBapak: [video: tutorial tanam cabai, 11 menit]\nWildan: Pak gaada yang nonton\nBapak: Kamu belum,,\nIbu: Nanda sehat? Suruh jangan begadang gambar terus lho iku\nNandaku 🤍: Sehat, Bu. Ini lagi nggak begadangg\n>Jam 1 kemarin\nNandaku 🤍: Mas 🙂`)) },
{ ...chat('karsa', 'Keluarga Karsa',
 S(0,'19:00',`Mama Meilani: Ahma kirim bakcang sama sup. Dimakan, jangan difoto saja.\nPapa Hendra: Saka, Akong mau tanya. Pluto itu planet bukan?\nNandaku 🤍: Pa, jangan dipancing\nKo Shawn: Terlambat. Dia udah ngetik\nKo Shawn: Panggil gue Koko dong sekali-sekali.\nNandaku 🤍: Ogah. Kita cuma beda setahun kalii.\nKo Shawn: Setahun tetep setahun.\nNandaku 🤍: Waktu kecil aja kita dikira kembar wlee`),
 S(-30,'19:00',`Mama Meilani: Minggu depan ke rumah Ahma ya. Ada lapis legit.\nKo Shawn: Buat aku aja, Ma\nNandaku 🤍: Koko kan diet\nKo Shawn: AKHIRNYA DIPANGGIL KOKO\nNandaku 🤍: Kepencet\nPapa Hendra: Ranu, mobilmu masih dipanaskan lama?\n>Masih sehat, Pa\nNandaku 🤍: Yang sehat mobilnya, tetangganya engap`)) },
{ ...chat('tk', 'TK B Matahari',
 S(-1,'19:00',`Bu Sinta TK: Ayah Bunda, besok Hari Luar Angkasa. Kostum dipakai dari rumah ya.\nMama Alya: Bu, kalau jadi bulan boleh pakai piyama?\nBu Sinta TK: Boleh sekali.\nBu Sinta TK: Iuran kegiatan ditunggu sampai Jumat 🙏`)),mute:1 },
{ ...chat('tim', 'Tim Proyek',
 S(0,'13:00',`Pak Jaya: Revisi denah masuk hari ini.\nMarlo Kantor: On it. Ranu, is that a bear in your lunch?\nJendral: Saksi mata, itu beruang\nJusa: Rapat diundur jam 4\nPak Jaya: Fokus, Team!! 👍🏼🙌🏻`),
 S(-30,'19:00',`Pak Jaya: Siapa yang pegang file denah terbaru?\nJusa: Ranu\nMarlo Kantor: Ranu. He’s busy eating an octopus\n>Sudah dikirim, Pak`)),mute:1 },
{ ...chat('yani', 'Bu Yani Katering',
 S(0,'09:00',`Pak, menunya jadi nasi kuning atau mie ulang tahun?\nSisa pembayarannya bisa sebelum hari H ya.`),
 S(1,'19:00',`>Dua-duanya, Bu. Sudah saya transfer`)) },
];

// ---- Foto. Punya file aslinya? Taruh di assets/img/ lalu daftarkan ID dan nama filenya di FOTO.
const FOTO = {
  P09: 'saka pake kostum saturnus',
  P24: 'foto futsal',
  P32: 'foto baju hanbok',
  P59: 'adik kesyill',
  P60: 'ini lagi mau pesen mam',
  P61: 'lagi megang bola basket',
  P62: 'lagi megang bola juga',
  P63: 'random difotoin',
  P64: 'rebahan di lantai',
  P65: 'papa gendong saka (1)',
  P66: 'wle',
  P67: 'duduk melongo',
  P68: 'dede gaya',
  P69: 'gaya tengil',
  P70: 'foto ayah megang paha papa',
};
const RAW = `-2484|Foto pertama berdua, miring;-2118|Tangan bercincin di atas berkas;-1824|Tangan kecil. Halo;-1459|Krim kue di hidung;-292|Nanda pura-pura baca bon;-132|Gudeg, Saka ketiduran;-40|Kopi dingin, gantungan kuning;-6|Resep sup, roket;0|Saka jadi Saturnus;0|Bekal nasi beruang. Laporan;2|Tiup lilin;10|Meja makan, empat kursi;-2400|Nanda tertawa, buram;-2118|Habis akad, dasi miring;-1900|Bayangan di trotoar;-700|Nanda ketiduran pegang stylus;-200|Selfie di lift;-60|Nanda pakai kaus Ranu;-14|Pap manyun;-1700|Saka tidur di dada Ayah;-1500|Merangkak ke kamera;-1200|Pakai sepatu Ayah;-800|Coretan di tembok;-400|Seragam pertama;-90|Selfie dahi;-30|Menyusun planet;-9|Lutut merah, es krim;-1|Hafalan pakai cincin;2|Sepeda baru;-2000|Meja dua keluarga;-1400|Digendong Akong;-900|Imlek;-500|Lebaran;-100|Cabai Bapak;8|Rawon, satu kursi buram;-132|Papan stasiun;-132|Jendela kereta;-132|Saka di kaca;-131|Becak;-131|Malioboro;-131|Menawar kaus;-130|Candi, payung kuning;-130|Es krim meleleh;-129|Koper pulang;-45|Harga kartu Pokémon;-25|Jadwal TK;-10|Cara betulkan tali tas;-3|Rundown Luar Angkasa;13|Jadwal planetarium;-19|Remote AC;-15|Struk, galon lupa;-12|Makan siang kantor;-8|Macet;-4|Nasi padang;-2|Foto jempol;1|Balon;6|Saka tidur melintang;11|Lampu lorong, terang sekali;-1450|Adik kesyill;-1250|Lagi mau pesen mam;-1100|Lagi megang bola basket;-1000|Megang bola lagi;-950|Random difotoin;-850|Rebahan di lantai;-700|Papa gendong Saka;-600|Wle, lagi ngemil;-500|Duduk melongo;-200|Dede gaya;-80|Gaya tengil;-60|Tangan Ayah di paha Papa`;
// gambar sementara; dipakai Foto, Instagram, dan Kamera
const fotoSrc = (id, ket) => FOTO[id] ? encodeURI(`assets/img/${FOTO[id]}.jpg`) : 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="#c9cede"/><text x="200" y="190" font-size="40" text-anchor="middle" fill="#2a2f4a">${id}</text><text x="200" y="240" font-size="22" text-anchor="middle" fill="#2a2f4a">${ket}</text></svg>`);
// album -> daftar ID foto. Video: V01-V03.
const ids = s => s.split(' ').map(x => x.includes('-') ? x.split('-') : [x]).flatMap(([a, b]) => b ? Array.from({ length: b - a + 1 }, (_, i) => +a + i) : [+a]).map(n => 'P' + String(n).padStart(2, '0'));
const ALBUMS = {
  Favorit: ids('1-3 13 14 20'),
  'Ranu & Nanda': ids('1 5 7 13-19 70'),
  Family: ids('2 11 30-35 65'),
  Saka: ids('3 4 9 11 20-29 59 60 61 62 63 64 66 67 68 69'),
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
CALLS.push({ name: 'Bu Sinta TK', at: D(0, '13:30'), direction: 'in', duration: '' }, { name: 'Wisesa', at: D(21, '17:00'), missed: true });
const VIDEOS = [
  { title: 'Belajar planet', channel: 'Riwayat tontonan', id: 'PJIjtA2_EQ8', note: 'Riwayat video planet' },
  { title: 'Ms Rachel', channel: 'Riwayat tontonan', id: '1ZQ9MyRgXcA', note: 'Video anak' },
  { title: 'Video Pokémon', channel: 'Riwayat tontonan', id: 'r7sdAmAnXHM', note: 'Video Pokémon' },
];

// ---- Aplikasi lain: [hari, judul, keterangan, isi]
const pick = (...rows) => rows.filter(r => r[0] <= DAY).map(r => r.slice(1));
const memo = DAY >= 2 && DAY < 15;
const APPS = {
  notes: DAY >= 27 ? [] : pick(
    [-99,'Belanja minggu ini','Disematkan','Telur, galon, susu Saka, lem (buat cincin), kopi Nanda. Jangan lupa satu barang lagi (pasti lupa)'],
    [-99,'Jangan dilupakan soal Saka','Disematkan','Nggak suka daun bawang. Tidur harus lampu lorong nyala. Kalau nangis, jangan ditanya dulu, dipeluk dulu'],
    [-99,'Ide hadiah Nanda','Keluarga','Mug penghangat (biar kopinya nggak dingin). Kursi kerja. Gantungan barunya? Jangan, dia sayang yang lama padahal udah pudar'],
    [-99,'Pertanyaan aneh','Saka','"Saturnus kalau cincinnya lepas, masih Saturnus?" "Ayah waktu kecil udah jadi ayah belum?"'],
    [-99,'Tumbuh kembang','Saka','Kata pertama: Yah. Papa protes 3 hari. Umur 4: bisa pakai sepatu sendiri, kebalik'],
    [-99,'Random jam 1 pagi','Personal','Kenapa orang bisa hafal suara langkah orang lain'],
    [-99,'Anniversary','Keluarga','Tempat balas budi. Pesan meja pojok. Jangan pura-pura kaget'],
    [-99,'Rapat','Work','Denah blok C, tenggat Jumat, Pak Jaya minta opsi kedua'])
    .concat(memo ? [['Tanpa judul', '', 'Aku nggak ingat persis pertama kali lihat kamu. Orang bilang harusnya aku cerita itu dengan bangga, tapi yang aku punya cuma suara kamu dan sesuatu warna kuning<br><br>Selebihnya aku ingat semua. Cara kamu ngetik kalau panik. Kopi kamu. Muka kamu waktu dia manggil aku duluan<br><br>Kalau suatu hari aku lupa urutannya, nggak apa-apa. Yang penting aku sempat di sini']] : []),
  calendar: pick([-99,'Deadline ilustrasi Nanda','H-4','Jangan diajak ngobrol'],[-99,'Hari Luar Angkasa TK B','Day 0','Bawa cincin'],[-99,'Ulang tahun ke-5 Saka','+2 hari','Kue Saturnus'],[-99,'Makan di rumah Ibu','+8 hari','Rawon'],[-99,'Planetarium bertiga','+15 hari','3 tiket'],[-99,'Beli galon','+21 hari',''],[-99,'Anniversary jadian','+73 hari',''],[-99,'Ulang tahun Nanda','+117 hari',''],[-99,'Ulang tahun Ranu','+257 hari','']),
  phone: pick(
    [-9, "Nandaku 🤍", "0:31", "Nanda: Mas, lututnya, Mas, lututnya merah, LUTUTNYA<br>Ranu: Sayang. Berdarah nggak<br>Nanda: ...Nggak. Oke. Es batu. Lap. Udah.<br>Ranu: Pinter<br>Nanda: Aku gemeteran.<br>Ranu: Aku pulang"],
    [0, "Nandaku 🤍", "0:38", "Nanda: Mas, cincinnya?<br>Ranu: Di anaknya<br>Nanda: Didudukin nggak?<br>Ranu: ...Sedikit<br>Nanda: Mas Ranu.<br>Ranu: Bercanda sayang"],
    [1, "Nandaku 🤍", "0:22", "Ranu: Lilinnya angka lima kan<br>Nanda: Iya<br>Ranu: Kalau dapetnya dua sama tiga<br>Nanda: Mas balik ke toko."],
    [10, "Ibu", "0:29", "Ibu: Mas, dengar Ibu?<br>Ranu: Dengar, Bu. Kenapa?<br>Ibu: Nggak apa-apa. Ibu cuma mau kamu dengar.<br>Ranu: Minggu jadi kok<br>Ibu: Iya. Ibu tunggu."],
    [21, "Nandaku 🤍", "0:44", "Ranu: Kamu di mana<br>Nanda: Di sini.<br>Ranu: Aku nggak lihat<br>Nanda: Lihat aku dulu. Pelan-pelan aja.<br>Ranu: ...Kok kamu ngomongnya gitu<br>Nanda: Gitu gimana, Mas? Aku selalu gitu.<br>(sambungan terputus)"]),
  mail: pick([-99,'Tiket Yogyakarta','3 orang','Kereta dan hotel.'],[-99,'Reservasi meja pojok','Anniversary','Terkonfirmasi.'],[1,'Invoice Bu Yani','Katering','Lunas.'],[15,'E-tiket planetarium','3 orang','Status: digunakan 1'],[-12,'Tagihan listrik','PLN','Tagihan bulan ini.'],[-11,'Roket kardus dikirim','Toko mainan','Pesanan dalam pengiriman.'],[-8,'Notulen rapat denah blok C','Kantor','Notulen terlampir.'],[-5,'Revisi halaman 7','Klien Nanda','"Bulannya kurang ramah"'],[-3,'Rundown Hari Luar Angkasa','TK B','Rundown terlampir.'],[1,'Foto kegiatan','TK B','Foto Hari Luar Angkasa.']),
  safari: [['kenapa Saturnus punya cincin', 'Tab', 'Cincinnya dari es dan batu.'], ['sup untuk anak', 'Tab', 'Resep.'], ['harga kartu Pokémon', 'Tab', 'Pencarian.'], ['roket mainan', 'Tab', 'Pencarian.']],
  clock: [['Mas bangun', 'Alarm', 'Aktif'], ['Jemput Saka', 'Alarm', 'Aktif'], ['INI BENERAN', 'Alarm', 'Aktif'], ['19:58', 'Tanpa nama', 'Aktif']],
  weather: [['Jakarta 28°', 'Berawan', 'H:30° L:24°']],
  settings: [['iPhone Ranu', 'Nama perangkat', 'Ranu'], ['Durasi Layar', 'iPad Saka', '1 jam per hari']],
  music: [['Masterpiece', 'LNGSHOT', 'Lagu yang Disukai.'], ['Moya', 'LNGSHOT', 'Lagu yang Disukai.'], ['Moonwalkin\'', 'LNGSHOT', 'Lagu yang Disukai.'], ['Summer Eyes', 'OHYUL of LNGSHOT', 'Lagu yang Disukai.'], ['Trust Myself', 'RYUL of LNGSHOT', 'Lagu yang Disukai.']],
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
