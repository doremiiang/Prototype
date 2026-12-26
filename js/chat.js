(() => {
  const win = document.getElementById('appWindow'), root = document.getElementById('chatRoot');
  const screen = document.querySelector('.phone-screen');
  let save = { seen: {}, ans: {}, sent: {} }, current = null, last = '', tab = 'chats', typingBox = null;
  try { save = Object.assign(save, JSON.parse(localStorage.getItem('ranu:chat'))); } catch (e) {}
  const store = () => { try { localStorage.setItem('ranu:chat', JSON.stringify(save)); } catch (e) {} };
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const hm = t => new Date(t).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  // semua pesan satu chat (naskah + jawaban pemain), termasuk yang belum waktunya
  function timeline(chat) {
    const out = [];
    chat.msgs.forEach(([from, text, at, ask]) => {
      const t = Date.parse(at);
      out.push({ from, text, t, ask });
      const a = ask && save.ans[ask.id];
      if (!a) return;
      const o = ask.opsi[a.i];
      if (!o) return;
      out.push({ from: 'me', text: o.teks, t: a.at });
      o.balasan.forEach((b, n) => out.push({ from: 'them', text: b, t: a.at + (n + 1) * 3500, live: true }));
    });
    return gate(chat, out.sort((x, y) => x.t - y.t));
  }
  // Pesan Ranu di bab ini belum terkirim: pembaca mengetuk kolom pesan, Ranu yang "mengetik".
  // Balasan sesudahnya baru masuk setelah terkirim. show = kapan pesan muncul, t = jam yang tertulis.
  const sinceDay = STORY.ch ? STORY_DAYS[STORY.ch - 1] : -1;
  const from = Date.parse(D(sinceDay, '23:59')), to = Date.parse(D(DAY, '23:59'));
  function gate(chat, list) {
    let release = 0, blocked = false;
    return list.map(m => {
      m.show = m.t;
      if (m.t <= from || m.t > to) return m;
      const key = chat.id + ':' + m.t;
      if (blocked) m.show = Infinity;
      else if (m.from === 'me') {
        if (save.sent[key]) release = m.show = save.sent[key];
        else { m.show = Infinity; m.pending = key; blocked = true; }
      } else if (release) release = m.show = release + Math.min(4000, 1500 + m.text.length * 40);
      else return m;
      if (m.show < Infinity) m.t = Math.min(m.t, m.show);
      return m;
    });
  }
  const visible = c => timeline(c).filter(m => m.from !== 'ghost' && m.show <= +now());
  // fragmen anomali: hanya terlihat 2,5 detik sejak pertama kali tampil di layar, lalu tidak pernah lagi
  const flash = (c, m) => {
    const key = c.id + ':' + m.t;
    save.ghost = save.ghost || {};
    if (!save.ghost[key]) { save.ghost[key] = +now(); store(); }
    return +now() - save.ghost[key] < 2500;
  };
  // pesan Ranu yang sedang menunggu diketik (hanya kalau pesan sebelumnya sudah masuk)
  const pending = c => {
    const all = timeline(c), i = all.findIndex(m => m.pending);
    return i < 0 || all.slice(0, i).some(m => m.show > +now()) ? null : all[i];
  };
  window.chatPending = id => { const c = CHATS.find(x => x.id === id); return !!c && timeline(c).some(m => m.pending); };
  const unread = c => visible(c).filter(m => m.from !== 'me' && m.show > (save.seen[c.id] || 0)).length;

  const av = c => c.foto ? `<img class="av" src="${c.foto}" alt="">` : `<span class="av">${esc(c.name[0])}</span>`;
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const ICON = { chats: 'M4 5h16v11H9l-5 4z', calls: 'M6 3l3 5-2 2c1 3 4 6 7 7l2-2 5 3-2 3C10 22 2 14 3 5z' };
  let query = '';
  const MIC = '<i class="mic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6a3 3 0 016 0v5a3 3 0 01-6 0zM6 11a6 6 0 0012 0M12 17v4"/></svg></i>';
  // centang: biru kalau sesudahnya sudah ada balasan
  const tick2 = read => `<svg class="ck ${read ? 'read' : ''}" viewBox="0 0 18 10" aria-label="${read ? 'Dibaca' : 'Terkirim'}"><path d="M1 5l3 3 6-7M7 7l1 1 7-7"/></svg>`;
  const filter = () => root.querySelectorAll('.wa-row').forEach(r => r.hidden = !r.querySelector('b').textContent.toLowerCase().includes(query.toLowerCase()));
  const tabs = () => `<nav class="wa-tabs">${[['chats', 'Chat'], ['calls', 'Panggilan']].map(([k, v]) => `<button data-tab="${k}" class="${tab === k ? 'on' : ''}">${ic(ICON[k])}${v}</button>`).join('')}</nav>`;
  function calls() {
    const done = CALLS.filter(x => Date.parse(x.at) <= +now());
    return `<div class="wa-head"><h1>Panggilan</h1></div><div class="wa-list">${done.map(x => `<div class="wa-call"><b>${esc(x.name)}</b><time>${hm(x.at)}</time></div>`).join('') || '<p>Belum ada panggilan</p>'}</div>` + tabs();
  }

  function list() {
    const rows = CHATS.map(c => ({ c, m: visible(c).pop(), n: unread(c) })).filter(r => r.m)
      .sort((a, b) => b.m.t - a.m.t);
    return `<div class="wa-head"><h1>Obrolan</h1>${ic('M10 4a6 6 0 100 12 6 6 0 000-12zm4.500 10.500L20 20')}${ic('M4 20l1-4L16 5l3 3L8 19z')}</div><input class="wa-search" type="search" placeholder="Cari" aria-label="Cari chat"><div class="wa-list">` + rows.map(({ c, m, n }) =>
      `<button class="wa-row" data-chat="${c.id}">${av(c)}
       <span class="rt"><span class="r1"><b>${esc(c.name)}</b><time>${hm(m.t)}</time></span>
       <span class="r2"><span>${pending(c) ? `<em>Draf:</em> ${esc(pending(c).text)}` : esc(m.text)}</span>${n ? `<i>${n}</i>` : ''}</span></span></button>`).join('') + `</div>` + tabs();
  }

  function room(c) {
    const all = timeline(c), shown = all.filter(m => m.show <= +now());
    const typing = all.some(m => m.from !== 'me' && m.show < Infinity && m.show > +now() && m.show - now() < 8000);
    const draft = pending(c);
    const q = [...shown].reverse().find(m => m.ask && !save.ans[m.ask.id]);
    let day = '', prev = '';
    const bubbles = shown.filter(m => m.from !== 'ghost' || flash(c, m)).map(m => {
      const d = new Date(m.t).toLocaleDateString('id-ID', { day: 'numeric', month: 'long' });
      const sep = d !== day ? `<div class="wa-day">${day = d}</div>` : '';
      const head = sep || m.from !== prev;
      prev = m.from;
      const them = m.from !== 'me';
      const read = !them && shown.some(x => x.from === 'them' && x.show > m.show);
      return `${sep}<div class="km ${them ? '' : 'me'} ${head ? 'head' : ''}">${them ? (head ? av(c) : '<span class="gap"></span>') : ''}<div class="col">${them && head ? `<span class="who">${esc(c.name)}</span>` : ''}<div class="line"><div class="bub ${them ? '' : 'me'}">${esc(m.text)}</div>${m.from === 'ghost' ? '' : `<time>${them ? '' : tick2(read)}${hm(m.t)}</time>`}</div></div></div>`;
    }).join('');
    return `<div class="wa-nav"><button data-back aria-label="Kembali">‹</button>${av(c)}<h2>${esc(c.name)}<small>${typing ? 'mengetik…' : shown.some(m => m.from === 'them' && now() - m.show < 120000) ? 'online' : ''}</small></h2></div>
      <div class="wa-msgs">${bubbles}${typing ? '<div class="bub typing"><i></i><i></i><i></i></div>' : ''}</div>
      <div class="wa-reply">${q && !typing ? q.ask.opsi.map((o, i) =>
        `<button data-ask="${q.ask.id}" data-i="${i}">${esc(o.teks)}</button>`).join('') : draft ? '<button class="wa-input" data-type>Ketuk untuk membalas</button>' + MIC : '<span>Pesan</span>' + MIC}</div>`;
  }

  function render() {
    if (win.hidden || win.dataset.app !== 'whatsapp') return;
    if (typingBox && typingBox.isConnected) return; // jangan gambar ulang saat keyboard sedang jalan
    const c = CHATS.find(x => x.id === current);
    if (c && unread(c)) { save.seen[c.id] = +now(); store(); }
    const html = c ? room(c) : tab === 'calls' ? calls() : list();
    if (html === last) return;
    const searching = document.activeElement && document.activeElement.className === 'wa-search';
    root.innerHTML = last = html;
    const search = root.querySelector('.wa-search');
    if (search) { search.value = query; filter(); if (searching) search.focus(); }
    const box = root.querySelector('.wa-msgs');
    if (box) box.scrollTop = box.scrollHeight;
  }

  // notifikasi layar kunci, badge ikon, dan toast
  const card = (c, m) => `<article class="notification" data-chat="${c.id}"><div class="notification-header"><span>WHATSAPP</span><span>${hm(m.t)}</span></div><strong>${esc(c.name)}</strong><p>${esc(m.text)}</p></article>`;
  const icon = document.querySelector('[data-app="whatsapp"]');
  const badge = icon.appendChild(document.createElement('b'));
  badge.className = 'badge';
  const toast = screen.appendChild(document.createElement('div'));
  toast.className = 'wa-toast';
  let lockHtml = '', since = +now(), hide;

  function tick() {
    const fresh = CHATS.flatMap(c => visible(c).filter(m => m.from !== 'me' && m.show > (save.seen[c.id] || 0)).map(m => ({ c, m })))
      .sort((a, b) => b.m.t - a.m.t);
    badge.textContent = fresh.length; badge.hidden = !fresh.length;
    const html = fresh.slice(0, 3).map(f => card(f.c, f.m)).join('');
    if (html !== lockHtml) document.querySelector('.notifications').innerHTML = lockHtml = html;
    const unlocked = document.getElementById('lockScreen').classList.contains('unlocked');
    const inc = fresh.find(f => f.m.show > since && !(f.c.id === current && !win.hidden));
    since = +now();
    if (inc && unlocked) {
      toast.innerHTML = card(inc.c, inc.m); toast.classList.add('on');
      clearTimeout(hide); hide = setTimeout(() => toast.classList.remove('on'), 4000);
    }
    render();
  }

  root.addEventListener('input', e => { if (e.target.className === 'wa-search') { query = e.target.value; filter(); } });
  root.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if ('type' in b.dataset) return reply(b);
    typingBox = null; last = '';
    if (b.dataset.chat) current = b.dataset.chat;
    else if (b.dataset.tab) tab = b.dataset.tab;
    else if ('back' in b.dataset) current = null;
    else if (b.dataset.ask) { save.ans[b.dataset.ask] = { i: +b.dataset.i, at: +now() }; store(); }
    tick();
  });
  function reply(button) {
    const c = CHATS.find(x => x.id === current), m = c && pending(c);
    if (!m || (typingBox && typingBox.isConnected)) return;
    typingBox = root.querySelector('.wa-reply');
    typeOut(root, typingBox, m.text, () => { save.sent[m.pending] = +now(); store(); typingBox = null; last = ''; tick(); });
  }
  toast.addEventListener('click', e => {
    const n = e.target.closest('[data-chat]');
    if (!n) return;
    toast.classList.remove('on');
    icon.click();
    current = n.dataset.chat; tick();
  });
  document.addEventListener('app:open', () => { current = null; tab = 'chats'; last = ''; typingBox = null; tick(); });
  tick();
  setInterval(tick, 1000);
})();
