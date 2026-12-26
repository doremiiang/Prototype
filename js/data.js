// ===== Cerita Ranu × Oris =====
// Baris berawalan ~ = fragmen anomali: berkedip sebentar di dalam chat lalu hilang.
// S(hari, 'jam', `baris`): baris berawalan > = dikirim Ranu. Hari 0 = pertama kali dibuka.
const S = (day, hm, text) => text.trim().split('\n').map((t, i) => {
  const at = new Date(Date.parse(D(day, hm)) + i * 20000);
  return [t[0] === '>' ? 'me' : t[0] === '~' ? 'ghost' : 'them', t.replace(/^[>~]/, ''), at.toISOString()];
});
const chat = (id, name, ...m) => ({ id, name, msgs: m.flat() });
const CHATS = [
{ ...chat("nanda", "Oyisku 🤍",
 S(-300,"19:00","Mas, aku lagi pengen makan yang waktu itu\n>Yang balas budi?\nIya. Yang kamu pura-pura nggak kaget lihat bonnya wkwk 🤭\n>Masih kaget sampai sekarang"),
 S(-292,"19:00","Lima tahun. Masih betah?\n>Masih lah, mau dituker ke mana\nJawabannya gitu banget 🙄\n>Lihat meja\n...Mas\n[foto Oyis megang bunga mawar] Makasih sayang 🥺❤️\n>Sama sama, sayang ❤️"),
 S(-210,"19:00","Mas, mobilnya bunyi tek tek tek\n>Itu lagi pemanasan\nPemanasan apa latihan marawis 🙄\n>Itu nadanya bagus loh, sayang dibenerin\n>Iya iya besok aku bawa ke bengkel\nBesok yang kamu bilang bulan lalu juga belum dateng"),
 S(-150,"19:00","Saka udah bisa hitung mundur. Buat roketnya\n>Abis tiga apa\nMenurut dia, berangkat\n>Dua sama satu ditinggal?\nDitinggal. Kayak galon di daftar belanja kamu\n>Aku kalah sama anak sendiri 😔\nUdah lama"),
 S(-75,"19:00","Saka anget\n37,8. Udah minum, udah aku kompres\n>Aku izin pulang\nNggak usah. Dia masih sempet protes warna gelasnya\n>Oh aman\nPulang tetep ya. Yang ini buat aku"),
 S(-40,"19:00","Mas, inget nggak dulu kamu ngechat aku pake “saya”\n>Kenapa sayang?\n“Selamat siang. Saya Ranu. Apakah Oyis sedang ada kelas?”\n>Itu namanya sopan\nKayak mau nagih tugas kelompok wkwk\n>Kamu juga balesnya “Iya, Mas Ranu 🙏🏻”"),
 S(-33,"19:00","Aduh punggungku 😩\n>Gambar dari jam berapa\nDari Saka berangkat\n>Berdiri dulu\nNanti\n>Sekarang, Sayang\nIya Pak Mandor 🫡"),
 S(-20,"19:00","Mas, anakmu nggak mau tidur sendiri\nKatanya kamarnya kejauhan\n>Kamarnya sebelahan\nMenurut dia itu sejauh Neptunus\n>Yaudah temenin dulu\nSama kamu. Aku kemarin udah\n>Gantian, siap 🫡"),
 S(-14,"12:15",">[foto soto]\n>Laporan, Sayang. Makan siang soto, nasinya setengah aja\nDiterima\nBtw sambelnya kebanyakan\n>Dari foto keliatan?\nDari suamiku keliatan\nNanti perutmu protes, yang repot aku\n>Repot tapi sayang kan 😌\nRepot dulu"),
 S(-11,"19:00","Kardus roketnya dateng\nGede banget, Mas. Kita mau taruh di mana\n>Kamar Saka\nTerus Saka tidur di mana\n>Di roket. Kan katanya kamarnya kejauhan, biar sekalian berangkat\nJadi maksud kamu anak aku disuruh pergi yang jauh sekalian gitu?? 😠\n>Aduh, Mas blunder"),
 S(-9,"19:00","MAS\nSAKA JATOH DARI SOFA\n>Nangis nggak\nNangis. Lututnya merah\nOke. Es batu, lap, peluk\nAku bilang ke dia, lihat Papa dulu, pelan-pelan aja\n>Terus?\nSekarang minta es krim\n>Sembuh total\nAku yang belum. Tanganku masih gemeter wkwk\n>Aku pulang cepet"),
 S(-5,"19:00","Klien bilang bulan gambarku kurang ramah\n>Kasih alis\n...\nDisetujui. Aku sebel 😑"),
 S(-4,"19:00","Deadline. Jangan ajak aku ngobrol\n>Oke\nKok oke doang\n>Katanya jangan diajak ngobrol\nYa tapi tanya kek udah makan apa belum\n>Udah makan belum sayang?\nBelum\n>Buka pintu\n...Mas kok di rumah 🥺\n>Bawa nasi padang"),
 S(-1,"19:00","Tali tasku putus dikit\n>Ganti aja tasnya\nNggak ah. Gantungannya udah pas di situ\n>Yang kuningnya udah bulukan\nBulukan tapi setia\nOh iya lem di laci mana? Cincin Saturnus copot\n>Laci bawah TV\nNggak ada\n>Cari pake mata, sayang\nMas. 🙂\nKetemu. Di tasmu, Pak"),
 S(0,"07:12","Mas\nKostumnya jangan ketinggalan di mobil\nCincinnya udah aku lem ulang, jangan didudukin 🙏\n>Siap sayang\n>Udah di tangan anaknya\nItu lebih bahaya"),
 S(0,"12:20",">[foto bekal]\n>Laporan makan siang\n>Sayang, kok nasiku bentuk beruang\n...\nMas itu bekal Saka\n>Pantesan sosisnya gurita\nTerus anakku makan sambel teri kamu??\n>Udah aku telepon Bu Sinta. Aman, bekalnya belum dibuka"),
 S(0,"13:05",">Marlo nanya apa aku lagi diet lucu\nWkwkwkwk\nHabisin ya, Ayah. Gurita nggak boleh disia-siain"),
 S(0,"23:41",">Sayang, balik ke kamar kapan\nBentar. Aku masih mandangin Saka, tidurnya masih pake cincin\n>Lepas nanti penyok\nNggak tega\n>Yaudah aku ke situ, aku yang lepas"),
 S(1,"19:00","Balon 20 cukup nggak\n>Cukup\nKamu udah niup berapa\n>Tiga\nDalam satu jam??\n>Dua diambil anaknya\nKado udah diumpetin?\n>Di bagasi\nMobil yang kamu panasin setengah jam itu?\n>Kadonya jadi hangat\nMas sumpah wkwk"),
 S(2,"19:00","Lima tahun, Mas\nKemarin dia masih segede guling kecil\n>Sekarang udah bisa nawar jam tidur\nNurun kamu\n>Ngeyelnya nurun Papa 😌"),
 S(3,"19:00","Sisa kue Saturnus tinggal cincinnya\n>Berarti planetnya udah aman di perutku\nAyah macam apa 🙄"),
 S(6,"19:00","Mas, liat tidurnya\nKepala di bantal kamu, kaki di perut aku\n>Aku tidur di mana\nItu urusan orang dewasa 🤍"),
 S(10,"19:00","Mas tadi tidurnya lama banget\n>Jam berapa emang\nNggak tau. Lama aja\nNanti pulang beli telur ya\n>Kemarin kan udah\n~Kemarin yang mana?"),
 S(11,"19:00",">Lampu lorong kamu ganti?\nNggak. Kenapa, Mas?\n>Terang banget\nMerem aja dulu"),
 S(15,"19:00","Seru ya tadi. Saka diem pas lampunya mati\n>Aku fotoin kok nggak ada ya\n~Kamu nggak foto, Mas\n>Foto. Tiga kali\nYaudah, yang penting kamu lihat"),
 S(17,"19:00",">Sayang, kamu ngerasa ada yang aneh nggak\nAneh gimana, Mas?\n>Foto yang di planetarium beneran nggak ada\nKamu capek kayaknya\nMau aku masakin sup?\n>Aku nanya foto\nIya, supnya pake jagung ya"),
 S(21,"19:50",">Sayang kamu di mana\n>Saka udah dijemput?\nDi rumah, Mas\n>Aku di rumah"),
 S(21,"19:58","~Lihat aku dulu. Pelan-pelan aja."),
 S(27,"19:50",">Kalau aku lupa sesuatu yang penting, kamu bakal kasih tau kan\nMas udah beli galon?\n>Oyis\n~Lihat aku dulu. Pelan-pelan aja.")),pin:1 },
{ ...chat("kecil", "Keluarga Kecil",
 S(-20,"19:00","Oyisku 🤍: Yang nyalain AC 16 siapa\n>Saturnus dingin katanya\nOyisku 🤍: Saturnus apa ayahnya Saturnus\nSaka anakku 🤍: Aku tidur sama ayah papa yaaa 🥺🪐\nOyisku 🤍: Kamu udah gede\nSaka anakku 🤍: Blm 5\n>Ada aja kalo ngeles"),
 S(-12,"19:00","Oyisku 🤍: Tagihan listrik udah keluar\nOyisku 🤍: Tersangka utama: AC\n>Tersangka utama: iPad 🕵️\nSaka anakku 🤍: Bukan akuuu 🙈"),
 S(-7,"19:00","Oyisku 🤍: Malam ini mau makan apa\nSaka anakku 🤍: Naget dino 🦖\n>Ikut Saka\nOyisku 🤍: Kalian berdua umurnya sama ya\nOyisku 🤍: Ada sambel dari Nenek\nSaka anakku 🤍: Sambel nya yg ga marahh\nOyisku 🤍: Semua sambel marah, Sayang. Kamu kecap aja ya"),
 S(-3,"19:00","Saka anakku 🤍: Ayah planet paling baik yg manaaa\n>Yang ada Papa\nOyisku 🤍: Gombal di grup keluarga\nSaka anakku 🤍: Pluto aja. Kasian dia"),
 S(-2,"19:00","Saka anakku 🤍: [voice note 0:04: “Pluto jangan dibuang”]\n>Nggak dibuang, Nak\nOyisku 🤍: Siapa yang ngasih iPad di meja makan\n>Bukan saya\nOyisku 🤍: “Saya”. Ketahuan"),
 S(0,"19:00","Saka anakku 🤍: AYAHHHH\nSaka anakku 🤍: [stiker] [stiker] [stiker]\nSaka anakku 🤍: [foto lantai, blur]\nSaka anakku 🤍: Papa liat aku gmbar aaapaaa 😎\nOyisku 🤍: Bagus, Sayang. Tapi janjinya iPad sampai jam berapa?\nSaka anakku 🤍: 5 meniiiit\nOyisku 🤍: Lima menitnya udah dari setengah jam lalu\n>Jagoan, iPad-nya taruh nak\nSaka anakku 🤍: [stiker nangis]\n>Ayah kunci sekarang\nSaka anakku 🤍: Ayah jangannn 😱😢😭"),
 S(5,"19:00","Saka anakku 🤍: [voice note 0:06: “Ayah sepedanya capek, mau bobo di dalem”]\nOyisku 🤍: Sepedanya boleh masuk. Rodanya dilap dulu"),
 S(21,"19:00","Oyisku 🤍: Jangan lupa galon"),
 S(25,"19:00",">Kalian lagi di mana\nSaka anakku 🤍: Ayah liat gambar aku\n>Mana, kak?\n~Saka anakku 🤍: [foto tidak dapat dimuat]\n>Papa mana\n~Saka anakku 🤍: Ayah jangan nanya terus nanti pusing 🪐")),pin:1 },
{ ...chat("adiwangsa", "Keluarga Adiwangsa",
 S(-60,"19:00","Ibu: Mas, helm yang lama itu masih dipakai? Ganti yang bagus, Le\n>Sekarang naik mobil terus, Bu\nIbu: Ya tetap. Ibu kepikiran, lho"),
 S(-18,"19:00","Ibu: Mas, Saka tingginya wis berapa?\n>Sepinggang lebih dikit, Bu\nBapak: [video: tutorial tanam cabai, 11 menit]\nWildan: Pak, nggak ada yang nonton\nBapak: Kowe durung,,\nIbu: Oyis sehat? Bilangi, aja begadang gambar terus\nOyisku 🤍: Sehat, Bu. Ini lagi nggak begadangg\n>Jam 1 kemarin\nOyisku 🤍: Mas 🙂"),
 S(0,"19:00","Ibu: Minggu depan mangan di rumah ya. Ibu masak rawon\nBapak: [video: kucing jatuh dari kulkas]\nWildan: Mas, kado Saka titip di gue aja dulu. Jangan bilang anaknya\nIbu: Saka mau kue apa?\n>Saturnus, Bu\nIbu: Kue kuwi bentuke piye"),
 S(12,"19:00","Wildan: Mas, Ibu dari tadi nanyain lu\n>Gue baru chat Ibu pagi\nWildan: Masa. Nggak masuk"),
 S(19,"19:00",">Bu, waktu aku kecelakaan dulu aku dirawat berapa lama\nIbu: Wis mangan, Mas?\n>Sampun. Berapa lama, Bu\nIbu: Aja tidur kemalaman\n~Ibu: Ibu kangen"),
 S(21,"19:00","Ibu: Mas, wis mangan?\n~Ibu: Ibu di sini")) },
{ ...chat("karsa", "Keluarga Kwon",
 S(-25,"19:00","Mama Yuri: Mama kirim lauk. Dimakan, jangan difoto saja 🙂\nPapa Hendra: Saka, Kakek mau tanya. Pluto itu planet bukan?\nOyisku 🤍: Papa, jangan dipancing\nBang Seymour: Telat. Udah ngetik dia 💅\nBang Seymour: Panggil gue Bang dong sekali-sekali\nOyisku 🤍: Ogah. Kita cuma beda setahun kalii 🙄\nBang Seymour: Setahun tetep setahun\nOyisku 🤍: Waktu kecil aja kita dikira kembar wlee"),
 S(-16,"19:00","Mama Yuri: Minggu depan makan di rumah ya. Mama masak banyak\nBang Seymour: Buat aku aja, Ma\nOyisku 🤍: Katanya diet, Bang\nBang Seymour: AKHIRNYA DIPANGGIL BANG\nOyisku 🤍: Kepencet\nPapa Hendra: Ranu, mobilmu masih dipanaskan lama?\n>Masih sehat, Pa\nOyisku 🤍: Yang sehat mobilnya, tetangganya engap 😮‍💨"),
 S(2,"19:00","Mama Yuri: Saka sudah makan sup? Ulang tahun harus makan\nOyisku 🤍: Udah, Ma. Dua sendok sama nego\n>Sisanya saya habiskan, Ma\nMama Yuri: Pintar, jadi nggak ada yang mubazir 😄\nMama Yuri: Nanti Mama pisahkan semangkuk buat Ranu sendiri ya. Jangan cuma dapat sisa")) },
{ ...chat("tk", "TK B Matahari",
 S(-1,"19:00","Bu Sinta TK: Ayah Bunda, besok Hari Luar Angkasa. Kostum dipakai dari rumah ya\nMama Alya: Bu, kalau jadi bulan boleh pakai piyama?\nBu Sinta TK: Boleh sekali\nBu Sinta TK: Iuran kegiatan ditunggu sampai Jumat 🙏")),mute:1 },
{ ...chat("sinta", "Bu Sinta TK",
 S(0,"14:00","Pak, tadi Saka cerita panjang. Katanya cincin Saturnus itu sama seperti cincin Ayah dan Papanya\nTeman-temannya jadi periksa cincin orang tua masing-masing 😄\n>Maaf kelasnya jadi heboh, Bu"),
 S(21,"19:00","Pak Ranu, hari ini Saka menunggu lama"),
 S(23,"19:00",">Bu, Saka masuk hari ini?\n~Kostumnya lucu sekali, Pak\n>Itu sudah tiga minggu lalu, Bu\n~Iuran kegiatan ditunggu sampai Jumat 🙏")) },
{ ...chat("wisesa", "Wisesa",
 S(-45,"19:00","Bro, komisi mak comblang gue mana nih? Masih gue tungguin 💸\n>Udah dibayar pake katering nikahan\nItu 6 tahun lalu, woi. Udah basi\nPadahal dulu pas minta nomor dia, muka lu kayak mau minjem duit wkwkwk 💀\n>Gue cuma mau bilang makasih\nMakasih kok sampe punya anak. Niat banget lu"),
 S(-30,"19:00","Ran, anak lu manggil gue “Om Berisik”\n>Akurat\nSiapa yang ngajarin\n>Sepupu lu"),
 S(4,"19:00","Kado gue udah dibuka belum? Yang bunyinya paling nyaring\n>Udah dibuang baterainya\nJahat lu 😭"),
 S(10,"19:00","~Ran, lu denger gue ngga sih\n>Denger apa\n~Hah? Gue ngga chat apa-apa"),
 S(20,"19:00",">Ses, pertama kali gue ketemu Oyis itu gimana\nLah, kan lu yang ngalamin wkwk 🤨\n>Gue nggak inget urutannya\nEh, bola semalem lu nonton kaga?\n>Jawab dulu\n~Gue di sini, Ran\nLanjut besok ya, bro")) },
{ ...chat("tim", "Tim Proyek",
 S(-8,"19:00","Marlo Kantor: Ranu, blok C lagi. I’m begging\nJendral: Dia lagi motret bekal"),
 S(0,"13:00","Pak Jaya: Revisi denah masuk hari ini\nPak Jaya: Siapa yang pegang file denah terbaru?\nJusa: Ranu\nMarlo Kantor: Ranu. He’s busy eating an octopus\n>Sudah dikirim, Pak\nMarlo Kantor: On it. Ranu, is that a bear in your lunch?\nJendral: Saksi mata, itu beruang\nJusa: Rapat diundur jam 4\nPak Jaya: Fokus, Team!! 👍🏼🙌🏻"),
 S(13,"19:00","Jusa: Ran, lu kok bengong dari tadi"),
 S(18,"19:00","Pak Jaya: Mas Ranu, istirahat dulu saja")),mute:1 },
{ ...chat("yani", "Bu Yani Katering",
 S(0,"09:00","Pak, menunya jadi nasi kuning atau mie ulang tahun?\nSisa pembayarannya bisa sebelum hari H ya"),
 S(1,"19:00",">Dua-duanya, Bu. Sudah saya transfer")) },
{ ...chat("shawn", "Bang Seymour",
 S(-35,"19:00","Ran, adek gue ulang tahunnya masih lama tapi gue ingetin dari sekarang\n>Siap, Bang\nTahun lalu lu beli mug. Mug. 🙄\n>Mug penghangat\nKopinya tetep dingin kan\n>Lupa dicolok"),
 S(22,"19:00",">Bang, Oyis belakangan aneh nggak\nAneh dari lahir 🙄\n>Serius, Bang\nDia nitip nanya, lu mau kopi nggak\n>Dia di sebelah aku\n~Oh ya?")) },
{ ...chat("yuri", "Mama Yuri",
 S(-22,"19:00","Ranu, Oyis sudah istirahat?\n>Belum, Ma. Masih gambar\nAduh. Kamu ambil penanya\n>Nanti saya yang dimarahi\nTidak apa-apa. Kamu kuat\n>Siap, Ma")) },
{ ...chat("pojok", "Meja Pojok",
 S(-12,"19:00","Marlo: Guys I made nasi goreng. Kebanyakan sedikit. Jusa, mau? Also I read cats can’t eat nasi goreng so Melody don’t get any, sorry Melody 😭 anyway lunch jam 12?\nJusa: Boleh.\nJendral: Gue juga boleh.\nMarlo: There’s only two 😅\nJendral: Oh. Gitu.\n>Cieee dua porsi\nJusa: Dia salah takar."),
 S(1,"19:00","Marlo: Jusa your shirt today is nice. Warnanya kayak Melody ✨\nJusa: Putih.\nMarlo: Yes. A very nice putih\nJendral: Udah tua, percintaan masih kayak cinta monyet.\nJusa: Siapa?\n>Wkwkwk parah, beneran nggak sadar"),
 S(6,"19:00","Marlo: Weekend ada cat expo. I booked two tickets, just in case ada orang yang suka kucing 👀\nJusa: Oh. Saya suka kucing.\nMarlo: I know!! 😭\nJusa: Nanti saya beli tiket.\nJendral: Tiketnya udah dua, Jus.\nJusa: Buat siapa yang satu?\nJendral: Capek gue.")) },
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
const RAW = `-2484|Foto pertama berdua, miring;-2118|Tangan bercincin di atas berkas;-1824|Tangan kecil. Halo;-1459|Krim kue di hidung;-292|Oris pura-pura baca bon;-132|Gudeg, Saka ketiduran;-40|Kopi dingin, gantungan kuning;-6|Resep sup, roket;0|Saka jadi Saturnus;0|Bekal nasi beruang. Laporan;2|Tiup lilin;10|Meja makan, empat kursi;-2400|Oris tertawa, buram;-2118|Habis akad, dasi miring;-1900|Bayangan di trotoar;-700|Oris ketiduran pegang stylus;-200|Selfie di lift;-60|Oris pakai kaus Ranu;-14|Pap manyun;-1700|Saka tidur di dada Ayah;-1500|Merangkak ke kamera;-1200|Pakai sepatu Ayah;-800|Coretan di tembok;-400|Seragam pertama;-90|Selfie dahi;-30|Menyusun planet;-9|Lutut merah, es krim;-1|Hafalan pakai cincin;2|Sepeda baru;-2000|Meja dua keluarga;-1400|Digendong Kakek;-900|Foto keluarga pakai hanbok;-500|Lebaran;-100|Cabai Bapak;8|Rawon, satu kursi buram;-132|Papan stasiun;-132|Jendela kereta;-132|Saka di kaca;-131|Becak;-131|Malioboro;-131|Menawar kaus;-130|Candi, payung kuning;-130|Es krim meleleh;-129|Koper pulang;-45|Harga kartu Pokémon;-25|Jadwal TK;-10|Cara betulkan tali tas;-3|Rundown Luar Angkasa;13|Jadwal planetarium;-19|Remote AC;-15|Struk, galon lupa;-12|Makan siang kantor;-8|Macet;-4|Nasi padang;-2|Foto jempol;1|Balon;6|Saka tidur melintang;11|Lampu lorong, terang sekali;-1450|Adik kesyill;-1250|Lagi mau pesen mam;-1100|Lagi megang bola basket;-1000|Megang bola lagi;-950|Random difotoin;-850|Rebahan di lantai;-700|Papa gendong Saka;-600|Wle, lagi ngemil;-500|Duduk melongo;-200|Dede gaya;-80|Gaya tengil;-60|Tangan Ayah di paha Papa`;
// gambar sementara; dipakai Foto, Instagram, dan Kamera
const fotoSrc = (id, ket) => FOTO[id] ? encodeURI(`assets/img/${FOTO[id]}.jpg`) : 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="#c9cede"/><text x="200" y="190" font-size="40" text-anchor="middle" fill="#2a2f4a">${id}</text><text x="200" y="240" font-size="22" text-anchor="middle" fill="#2a2f4a">${ket}</text></svg>`);
// album -> daftar ID foto. Video: V01-V03.
const ids = s => s.split(' ').map(x => x.includes('-') ? x.split('-') : [x]).flatMap(([a, b]) => b ? Array.from({ length: b - a + 1 }, (_, i) => +a + i) : [+a]).map(n => 'P' + String(n).padStart(2, '0'));
const ALBUMS = {
  Favorit: ids('1-3 13 14 20'),
  'Ranu & Oris': ids('1 5 7 13-19 70'),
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
 "ranuadiwangsa": {
  "name": "Ranu Adiwangsa",
  "bio": "Ayahnya Saturnus",
  "followers": "1.204",
  "following": "388",
  "highlights": [
   "Saka",
   "Cintaku"
  ]
 },
 "orison.kwon": {
  "name": "Orison Kwon",
  "bio": "Gambar buku anak. Kopi menyusul",
  "followers": "9.870",
  "following": "402",
  "highlights": [
   "👨‍👩‍👦‍👦",
   "❤️"
  ]
 },
 "wisesanugraha": {
  "name": "Wisesa Nugraha",
  "bio": "Entertainment by day, entertainment juga by night",
  "followers": "3.286",
  "following": "1.903",
  "highlights": []
 },
 "seymour.kwon": {
  "name": "Seymour Kwon",
  "bio": "Keramik, teh, dan sabar yang terbatas",
  "followers": "8.140",
  "following": "212",
  "highlights": []
 },
 "wildan.adw": {
  "name": "Wildan",
  "bio": "Composer / producer. Belum tidur",
  "followers": "12.408",
  "following": "311",
  "highlights": []
 },
 "marlobennett": {
  "name": "Marlo Bennett",
  "bio": "Learning Indonesian. Currently: wkwk",
  "followers": "1.033",
  "following": "640",
  "highlights": []
 },
 "jusaatmadja": {
  "name": "Jusa Atmadja",
  "bio": "Staf kantor. Staf Melody juga",
  "followers": "655",
  "following": "131",
  "highlights": []
 },
 "jendralsaputra": {
  "name": "Jendral Saputra",
  "bio": "Sambal Jendral. PO tiap Jumat",
  "followers": "5.902",
  "following": "877",
  "highlights": []
 }
};
// Mulai reset (Day +27) postingan baru hilang, yang lama bertahan
const lama = r => DAY < 27 || r[0] < -1000;
const IG_POSTS = [
    [-2118, "ranuadiwangsa", "P02", "Sah", 0, [["wisesanugraha", "Komisi menyusul ya 💸"], ["jendralsaputra", "Akhirnya."]]],
    [-1824, "ranuadiwangsa", "P03", "Halo, Saka", 0, [["seymour.kwon", "Untung mirip adek gue"], ["marlobennett", "OMG so tiny, can I hold him? Kapan? 😭"]]],
    [-132, "ranuadiwangsa", "Saka tidur di koper", "Jogja, koper jadi kasur", 0, [["orison.kwon", "Kopernya aku yang geret ya Mas 🙂"], ["wildan.adw", "Ganteng, kayak om nya"]]],
    [-40, "ranuadiwangsa", "Gelas kopi", "Kopinya dingin lagi", 0, [["jusaatmadja", "Diminum."]]],
    [-1400, "orison.kwon", "Sketsa Saka tidur", "Model tidak bisa diam, kecuali begini", 0, [["ranuadiwangsa", "Mirip. Ngileran juga"]]],
    [-292, "orison.kwon", "P05", "Anniv. Dia latihan muka nggak kaget", 0, [["wisesanugraha", "KOMISI GUE 🤨"], ["ranuadiwangsa", "Nggak kaget kok, cuma sesak"]]],
    [-11, "orison.kwon", "Kardus roket", "Kamar siapa ini sekarang", 0, [["wildan.adw", "Studio gue kalah gede"]]],
    [2, "orison.kwon", "P11", "Lima tahun jadi Papa 🤍", 0, [["seymour.kwon", "Selamat, masih waras"]]],
    [-600, "wisesanugraha", "ID card baru", "Resmi jadi budak korporat. Yang dihibur bukan gue", 0, []],
    [-90, "wisesanugraha", "Kopi sachet dan HT", "Makan malam jam 1", 0, [["orison.kwon", "Itu bukan makan, Sa 😠"]]],
    [-2, "wisesanugraha", "Drum mini", "Sudah dilarang, jadi dibeli", 0, [["ranuadiwangsa", "Gue taro depan kosan lu"], ["orison.kwon", "Sesaaa 🙄"]]],
    [6, "wisesanugraha", "Konfeti di sepatu", "Acara sukses. Gue belum 💀", 0, []],
    [-900, "seymour.kwon", "Foto keluarga pakai hanbok", "Yang paling rapi di tengah 💅", 0, [["orison.kwon", "Di tengah karena dorong aku"]]],
    [-420, "seymour.kwon", "Mangkuk penyok", "Karya murid. Katanya gaya", 0, [["orison.kwon", "Itu punya aku 🥺"]]],
    [-16, "seymour.kwon", "Screenshot chat", "AKHIRNYA DIPANGGIL BANG", 0, [["orison.kwon", "Kepencet"]]],
    [4, "seymour.kwon", "Cangkir bercincin biru", "Pesanan keponakan. Bayarnya stiker", 0, []],
    [-700, "wildan.adw", "Layar penuh track", "Lagu pertama yang dibayar", 0, []],
    [-260, "wildan.adw", "Mixer, jam 4 pagi", "Kick kurang 1 dB", 0, []],
    [-30, "wildan.adw", "Catatan klien", "Mirip lagu itu tapi jangan mirip", 0, []],
    [5, "wildan.adw", "Waveform pendek", "Sampel baru: bel sepeda", 0, []],
    [-350, "marlobennett", "Nasi goreng gosong", "Attempt one!! The smoke alarm also learned Indonesian today 😭", 0, [["jendralsaputra", "Kurang sambel."]]],
    [-200, "marlobennett", "Nasi padang", "I point, they pile. Perfect system ✨", 0, [["ranuadiwangsa", "Lu bayar lebih itu wkwk"]]],
    [-70, "marlobennett", "Buku kosakata", "Today: “masuk angin”. Which angin? Masuk from where?? Discuss 👇", 0, [["jusaatmadja", "Perut."]]],
    [-25, "marlobennett", "Nasi goreng dua porsi", "Attempt nine. Dua porsi, kebetulan 👀", 0, [["jusaatmadja", "Boros."], ["jendralsaputra", "Kebetulan, katanya."]]],
    [-480, "jusaatmadja", "Kucing Persia putih di laptop", "Melody. Atasan asli saya.", 0, [["marlobennett", "Cantik. The cat too 😊"]]],
    [-180, "jusaatmadja", "Kartu absen", "Gabut, jadi masuk.", 0, [["ranuadiwangsa", "Gajinya buat gue aja"]]],
    [-95, "jusaatmadja", "Kandang dua tingkat", "Renovasi penghuni utama.", 0, [["jendralsaputra", "Lebih gede dari kos gue."]]],
    [-12, "jusaatmadja", "Melody di keranjang cucian", "Punya kasur, pilih ini.", 0, [["marlobennett", "Can I visit her? And you, sedikit 👉👈"], ["jendralsaputra", "Udah tua masih cinta monyet."]]],
    [-400, "jendralsaputra", "Toples berlabel miring", "Brand identity.", 0, [["ranuadiwangsa", "Miringnya niat banget"]]],
    [-250, "jendralsaputra", "Lapangan futsal", "Menang secara moral.", 0, [["jusaatmadja", "2-9."]]],
    [-60, "jendralsaputra", "Gorengan satu nampan", "Tes rasa. Sambelnya, bukan gorengannya.", 0, [["marlobennett", "I tested five. For science 🔬"]]],
    [-20, "jendralsaputra", "Toples berstiker planet", "Edisi anak. Nggak pedes sama sekali.", 0, [["ranuadiwangsa", "Itu saus"]]],
  ].filter(lama);
// story: [hari, akun, ID foto, teks] (tampil 1 hari)
const IG_STORIES = [
    [2, "orison.kwon", "semangkuk sup dan kue Saturnus, cincinnya miring", "Ayahnya yang bawa"],
    [0, "wisesanugraha", "", "Klien minta konsep ‘mewah tapi murah’"],
    [10, "wisesanugraha", "", "Revisi lagi 😭"],
    [2, "seymour.kwon", "", "Kelas libur, ada yang ulang tahun"],
    [15, "seymour.kwon", "", "Jangan sentuh yang masih basah"],
    [0, "wildan.adw", "", "Ada deadline. Kado dititip aman"],
    [15, "marlobennett", "", "Which platform. Help 😭"],
    [10, "jusaatmadja", "Melody tidur", "Saya iri."],
    [21, "jendralsaputra", "wajan", "Kok sepi."],
  ];

// ---- X: [hari, jam, akun, teks, balasan]
const X_USERS = { ranu: 'Ranu', oris: 'Oris', seymour: 'Seymour', wisesa: 'Wisesa', marlo: 'Marlo' };
const X_POSTS = [
    [-210, "12:00", "ranu", "Mobil sehat. Yang bilang tidak, silakan jalan kaki", []],
    [-150, "12:00", "ranu", "Kalah hitung mundur sama anak 4 tahun", [["seymour", "Lu juga kalah sama gue"]]],
    [-100, "12:00", "ranu", "Macet. Saka nanya kenapa mobil nggak terbang", []],
    [-40, "12:00", "ranu", "Rapat jam 4 jadi jam 6", []],
    [-15, "12:00", "ranu", "Galon lupa lagi", []],
    [-11, "12:00", "ranu", "Beli mainan roket. Yang dimainin kardusnya", []],
    [0, "12:00", "ranu", "Siang ini makan bekal paling lucu seumur hidup", [["marlo", "I have photos"]]],
    [2, "12:00", "ranu", "Lima tahun dipanggil Ayah. Masih nengok tiap kali", []],
    [-292, "12:00", "oris", "Lima tahun. Orang yang sama, untungnya", []],
    [-180, "12:00", "oris", "Ada yang manasin mobil sampai aku selesai satu halaman", []],
    [-70, "12:00", "oris", "Kopi ditemukan di microwave. Pelaku bukan aku (pelaku aku)", []],
    [-25, "12:00", "oris", "Lauk Mama sampai. Kulkas resmi bukan milik kami lagi", [["seymour", "Bagi"], ["oris", "Panggil aku yang sopan"], ["seymour", "Gue yang abang di sini"]]],
    [-6, "12:00", "oris", "Anakku tanya Pluto sedih nggak. Aku nggak siap", []],
    [-5, "12:00", "oris", "Bulannya sudah aku kasih alis. Semoga semua pihak puas", []],
    [-4, "12:00", "oris", "Klien: Bisa lebih ceria? Aku: (tidak ceria)", []],
    [10, "18:30", "oris", "Kalau ada yang tidur lama banget, boleh dibangunin kan", [["wisesa", "Romantis amat lu berdua"]]],
    [-16, "12:00", "seymour", "Dipanggil Bang satu kali. Sudah aku screenshot, bingkai, pajang", [["oris", "Kepencet"]]],
    [2, "12:00", "seymour", "Keponakanku lima tahun dan sudah bisa memeras om-nya", []],
    [-2, "12:00", "wisesa", "Beli kado drum untuk anak orang. Doakan pertemanan kami", []],
  ].filter(lama);

const CALLS = [
  { name: "Oyisku 🤍", at: D(-75, '11:20'), direction: 'in', duration: '0:36', transcript: 'T07' },
  { name: "Ibu", at: D(-60, '19:05'), direction: 'in', duration: '0:41', transcript: 'T08' },
  { name: "Mama Yuri", at: D(-25, '17:10'), direction: 'in', duration: '0:33', transcript: 'T09' },
  { name: "Oyisku 🤍", at: D(-9, '16:10'), direction: 'in', duration: '0:31', transcript: 'T04' },
  { name: "Wisesa", at: D(-2, '21:30'), direction: 'in', duration: '0:27', transcript: 'T11' },
  { name: "Oyisku 🤍", at: D(0, '07:40'), direction: 'in', duration: '0:38', transcript: 'T01' },
  { name: "Oyisku 🤍", at: D(1, '17:30'), direction: 'out', duration: '0:22', transcript: 'T05' },
  { name: "Mama Yuri", at: D(2, '06:30'), direction: 'in', duration: '0:45', transcript: 'T12' },
  { name: "Bapak", at: D(6, '08:15'), direction: 'in', duration: '0:30', transcript: 'T13' },
  { name: "Ibu", at: D(10, '18:15'), direction: 'in', duration: '0:29', transcript: 'T02' },
  { name: "Wildan", at: D(12, '20:40'), direction: 'in', duration: '0:24', transcript: 'T14' },
  { name: "Bang Seymour", at: D(18, '13:00'), direction: 'in', duration: '0:26', transcript: 'T10' },
  { name: "Oyisku 🤍", at: D(21, '20:00'), direction: 'in', duration: '0:44', transcript: 'T03' },
  { name: '0812-0000-0114', at: D(23, '15:14'), direction: 'in', duration: '', transcript: 'T06' },
  { name: 'Bu Sinta TK', at: D(0, '13:30'), direction: 'in', duration: '' },
];
const VIDEOS = [
  { title: 'Belajar planet', channel: 'Riwayat tontonan', id: 'PJIjtA2_EQ8', note: 'Riwayat video planet' },
  { title: 'Ms Rachel', channel: 'Riwayat tontonan', id: '1ZQ9MyRgXcA', note: 'Video anak' },
  { title: 'Video Pokémon', channel: 'Riwayat tontonan', id: 'r7sdAmAnXHM', note: 'Video Pokémon' },
];

// ---- Aplikasi lain: [hari, judul, keterangan, isi]
const CALENDAR = [
    [-35, "Ingat: kursi kerja Oris", "Seymour sudah mengingatkan"],
    [-25, "Lauk dari Mama Yuri", "Kosongkan kulkas"],
    [-4, "Deadline ilustrasi Oris", "Jangan diajak ngobrol"],
    [0, "Hari Luar Angkasa TK B", "Bawa cincin"],
    [2, "Ulang tahun ke-5 Saka", "Sup pagi, kue Saturnus"],
    [8, "Makan di rumah Ibu", "Rawon"],
    [15, "Planetarium bertiga", "3 tiket"],
    [21, "Beli galon", ""],
    [73, "Anniversary jadian", ""],
    [117, "Ulang tahun Oris", ""],
    [257, "Ulang tahun Ranu", ""],
  ];
const pick = (...rows) => rows.filter(r => r[0] <= DAY).map(r => r.slice(1));
const memo = DAY >= 2 && DAY < 15;
const APPS = {
  notes: DAY >= 27 ? [] : pick(...[
    [-99, "Belanja minggu ini", "Disematkan", "Telur, galon, susu Saka, lem (buat cincin), kopi Oris. Jangan lupa satu barang lagi (pasti lupa)"],
    [-99, "Jangan dilupakan soal Saka", "Disematkan", "Nggak suka daun bawang. Tidur harus lampu lorong nyala. Kalau nangis, jangan ditanya dulu, dipeluk dulu"],
    [-99, "Random jam 1 pagi", "Personal", "Kenapa orang bisa hafal suara langkah orang lain"],
    [-99, "Ide hadiah Oris", "Family", "Mug penghangat (biar kopinya nggak dingin). Kursi kerja. Gantungan barunya? Jangan, dia sayang yang lama padahal udah pudar"],
    [-99, "Anniversary", "Family", "Tempat balas budi. Pesan meja pojok. Jangan pura-pura kaget"],
    [3, "Hadiah", "Saka", "“Hadiah yang paling disukai: kardusnya”"],
    [14, "Akhir-akhir ini sering lupa habis ngapain", "Personal", "“Akhir-akhir ini sering lupa habis ngapain”"],
    [-99, "Panggilan (biar nggak salah)", "Family", "Mertua: Mama Yuri, Papa Hendra. Seymour dipanggil Bang. Saka manggil Om"],
    [-99, "Pertanyaan aneh", "Saka", "“Saturnus kalau cincinnya lepas, dia masih Saturnus?” “Ayah waktu kecil udah jadi ayah belum?”"],
    [-99, "Tumbuh kembang", "Saka", "Kata pertama: Yah. Papa protes 3 hari. Umur 4: bisa pakai sepatu sendiri, kebalik"],
    [-99, "Rapat", "Work", "Denah blok C, tenggat Jumat, Pak Jaya minta opsi kedua"],
  ])
    .concat(memo ? [['Tanpa judul', '', 'Aku nggak ingat persis pertama kali lihat kamu. Orang bilang harusnya aku cerita itu dengan bangga, tapi yang aku punya cuma suara kamu dan sesuatu warna kuning<br><br>Selebihnya aku ingat semua. Cara kamu ngetik kalau panik. Kopi kamu. Muka kamu waktu dia manggil aku duluan<br><br>Kalau suatu hari aku lupa urutannya, nggak apa-apa. Yang penting aku sempat di sini']] : []),
  calendar: CALENDAR.map(([d, a, n]) => [a, d ? (d > 0 ? '+' + d + ' hari' : 'H' + d) : 'Day 0', n]),
  phone: pick(
    [23, "0812-0000-0114", "", "Oris: Halo? Ini nomornya Ranu?<br>Ranu: Iya. Ini siapa<br>Oris: Aku yang waktu itu. Kamu... baik-baik aja?<br>Ranu: Yang waktu kapan<br>(sambungan terputus)"],
    [-75, "Oyisku 🤍", "0:36", "Oris: 37,8, Mas<br>Ranu: Udah minum obat?<br>Oris: Udah. Kompres udah. Minum udah<br>Ranu: Kamu udah minum belum<br>Oris: ...Belum<br>Ranu: Minum dulu, Sayang"],
    [-60, "Ibu", "0:41", "Ibu: Mas, wis sampai rumah?<br>Ranu: Nggih, sudah, Bu<br>Ibu: Helmnya diganti ya<br>Ranu: Bu, aku naik mobil<br>Ibu: Ya kalau sewaktu-waktu. Ngeyel banget anak iku<br>Ranu: Nggih, Bu"],
    [-25, "Mama Yuri", "0:33", "Mama Yuri: Ranu, lauknya sudah sampai?<br>Ranu: Sudah, Ma. Makasih<br>Mama Yuri: Sudah dimasukkan kulkas?<br>Ranu: ...Sebentar lagi<br>Mama Yuri: Sekarang. Mama tunggu"],
    [-9, "Oyisku 🤍", "0:31", "Oris: Mas, lututnya, Mas, lututnya merah, LUTUTNYA<br>Ranu: Sayang. Berdarah nggak<br>Oris: ...Nggak. Oke. Es batu. Lap. Udah<br>Ranu: Pinter<br>Oris: Aku gemeteran<br>Ranu: Aku pulang"],
    [-2, "Wisesa", "0:27", "Wisesa: Ran, anak lu umur berapa sih, gue mau beli kado<br>Ranu: Lima<br>Wisesa: Drum boleh?<br>Ranu: Jangan<br>Wisesa: Oke, drum"],
    [0, "Oyisku 🤍", "0:38", "Oris: Mas, cincinnya?<br>Ranu: Di anaknya<br>Oris: Didudukin nggak?<br>Ranu: ...Sedikit<br>Oris: Mas Ranu<br>Ranu: Bercanda sayang"],
    [1, "Oyisku 🤍", "0:22", "Ranu: Lilinnya angka lima kan<br>Oris: Iya<br>Ranu: Kalau dapetnya dua sama tiga<br>Oris: Mas balik ke toko"],
    [2, "Mama Yuri", "0:45", "Mama Yuri: Selamat ulang tahun, Saka<br>Saka: Nenek aku udah lima<br>Mama Yuri: Iya. Sudah makan sup?<br>Saka: Wortelnya gede<br>Mama Yuri: Ranu, habiskan kalau dia tidak habis<br>Ranu: Sudah dari tadi"],
    [6, "Bapak", "0:30", "Bapak: Le, cabai Bapak wis merah<br>Ranu: Alhamdulillah, Pak<br>Bapak: Besok Bapak kirim<br>Ranu: Sedikit aja, Pak<br>Bapak: Sekresek"],
    [10, "Ibu", "0:29", "Ibu: Mas, dengar Ibu?<br>Ranu: Dengar, Bu. Kenapa?<br>Ibu: Nggak apa-apa. Ibu cuma mau kamu dengar<br>Ranu: Minggu jadi kok<br>Ibu: Iya. Ibu tunggu"],
    [12, "Wildan", "0:24", "Wildan: Mas, lu di mana<br>Ranu: Di rumah. Kenapa<br>Wildan: Ibu nungguin<br>Ranu: Nungguin apa<br>Wildan: ...Nggak tau. Nungguin aja"],
    [18, "Bang Seymour", "0:26", "Seymour: Ran, lu sehat?<br>Ranu: Sehat, Bang<br>Seymour: Adek gue bilang lu belum makan<br>Ranu: Udah. Tadi bareng dia<br>Seymour: Dia dari pagi sama gue"],
    [21, "Oyisku 🤍", "0:44", "Ranu: Kamu di mana<br>Oris: Di sini<br>Ranu: Aku nggak lihat<br>Oris: Lihat aku dulu. Pelan-pelan aja<br>Ranu: ...Kok kamu ngomongnya gitu<br>Oris: Gitu gimana, Mas? Aku selalu gitu<br>(sambungan terputus)"]),
  mail: pick(...[
    [24, "Daftar hadir minggu ini", "TK B Matahari", "Nama siswa: (kolom kosong)"],
    [16, "Sinkronisasi foto selesai", "Penyimpanan awan", "0 item baru. 0 item dihapus."],
    [15, "E-tiket 3 orang", "Planetarium", "Status: digunakan 1"],
    [9, "Re: Revisi denah", "Kantor", "Pak Jaya: Sudah diterima. Ada satu lembar kosong, apakah sengaja?"],
    [1, "Invoice ulang tahun Saka", "Bu Yani Katering", "Nasi kuning dan mie ulang tahun. Status: lunas."],
    [1, "Foto kegiatan Hari Luar Angkasa", "TK B Matahari", "Terlampir 24 foto. Saturnus muncul di 19 di antaranya."],
    [-2, "Paket diterima: drum mini", "Toko daring", "Pengirim: Wisesa. “Sudah dibilang jangan, jadi saya beli.”"],
    [-3, "Rundown Hari Luar Angkasa", "TK B Matahari", "08.00 parade planet, 09.00 pentas urutan planet, 10.00 bekal bersama."],
    [-5, "Revisi halaman 7", "Klien Oris (diteruskan Oris)", "“Bulannya kurang ramah.” Catatan Oris saat meneruskan: “Mas. Baca. Aku butuh saksi.”"],
    [-8, "Notulen rapat denah blok C", "Kantor", "Tindak lanjut: Ranu (opsi kedua), Marlo (ukuran ulang), Jusa (jadwal), Jendral (konsumsi)."],
    [-11, "Pesanan dikirim: Roket Kardus Jumbo", "Toko mainan", "Perhatian: perlu dirakit orang dewasa. Tinggi 140 cm."],
    [-12, "Tagihan bulan ini tersedia", "Listrik", "Pemakaian naik dibanding bulan lalu."],
    [-40, "Re: Jadwal lapangan blok C", "Kantor, Pak Jaya", "Mas Ranu, survei dimajukan. Mohon siapkan denah cetak. Kopi saya yang traktir."],
    [-132, "E-tiket Jakarta–Yogyakarta, 3 penumpang", "Kereta & hotel", "Penumpang: Ranu Adiwangsa, Orison Kwon, Saka Adiwangsa Kwon. Hotel 3 malam, 1 kasur besar."],
    [-292, "Reservasi Anda dikonfirmasi", "Restoran (meja pojok)", "Meja pojok untuk 2 orang, 19.00. Catatan tamu: “Tolong jangan taruh bon di depan yang satunya.”"],
  ]),
  safari: [['kenapa Saturnus punya cincin', 'Tab', 'Cincinnya dari es dan batu.'], ['sup untuk anak', 'Tab', 'Resep.'], ['harga kartu Pokémon', 'Tab', 'Pencarian.'], ['roket mainan', 'Tab', 'Pencarian.']],
  clock: [['Mas bangun', 'Alarm', 'Aktif'], ['Jemput Saka', 'Alarm', 'Aktif'], ['INI BENERAN', 'Alarm', 'Aktif'], ['19:58', 'Tanpa nama', 'Aktif']],
  weather: [['Jakarta 28°', 'Berawan', 'H:30° L:24°']],
  settings: [['iPhone Ranu', 'Nama perangkat', 'Ranu'], ['Durasi Layar', 'iPad Saka', '1 jam per hari']],
  music: [['Masterpiece', 'LNGSHOT', 'Lagu yang Disukai.'], ['Moya', 'LNGSHOT', 'Lagu yang Disukai.'], ['Moonwalkin\'', 'LNGSHOT', 'Lagu yang Disukai.'], ['Summer Eyes', 'OHYUL of LNGSHOT', 'Lagu yang Disukai.'], ['Trust Myself', 'RYUL of LNGSHOT', 'Lagu yang Disukai.']],
  health: [['Langkah', 'Hari ini', DAY < 21 ? '4.200 langkah. Tidur 6 j.' : '0 langkah. Tidur —']],
  findmy: [['Oris', 'Lokasi', DAY < 21 ? 'Rumah' : 'Lokasi tidak ditemukan'], ['iPad Saka', 'Lokasi', DAY < 21 ? 'Rumah' : 'Lokasi tidak ditemukan']],
};

// ---- Anomali Day 27: nama berubah, chat terbaru hilang setelah chatnya ditutup
const trim = c => { c.msgs = c.msgs.filter(m => Date.parse(m[2]) < Date.parse(D(-100))); };
if (DAY >= 27) {
  CHATS[0].name = 'Oris (sepupu Wisesa)';
  CHATS.forEach(c => { if (STORY.x[c.id]) trim(c); });
}

// pertama kali dibuka: pesan lama dianggap sudah dibaca
try {
  if (!localStorage.getItem('ranu:chat')) localStorage.setItem('ranu:chat', JSON.stringify({ ans: {}, seen: Object.fromEntries(CHATS.map(c => [c.id, Date.parse(D(0, '00:00'))])) }));
} catch (e) {}
