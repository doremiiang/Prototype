// ===== Cerita: edit di sini (isinya masih CONTOH) =====
// Pesan: [dari, teks, 'YYYY-MM-DDTHH:MM', pilihan?]   dari: 'me' = Ranu, 'them' = lawan chat
// pilihan = { id:'unik', opsi:[ { teks, balasan:['...', '...'] } ] }
const CHATS = [
  { id: 'nanda', name: 'Nanda', msgs: [
    ['them', 'Ran, udah tidur?', '2026-12-24T22:10'],
    ['me', 'belum. kenapa?', '2026-12-24T22:12'],
    ['them', 'Jangan lupa sarapan besok, ya.', '2026-12-24T22:13'],
    ['them', 'Nanti malam jadi ikut makan bareng keluarga?', '2026-12-25T09:00', { id: 'makan', opsi: [
      { teks: 'jadi dong', balasan: ['yeay', 'aku jemput jam 7 ya'] },
      { teks: 'kayaknya nggak bisa', balasan: ['lho, kenapa?', 'ya udah. kabarin kalau berubah pikiran'] },
    ] }],
  ] },
  { id: 'ibu', name: 'Ibu', msgs: [
    ['them', 'Nak, pulang jam berapa?', '2026-12-25T08:15'],
  ] },
];
