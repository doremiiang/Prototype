(() => {
  const win = document.getElementById('appWindow'), root = document.getElementById('chatRoot');
  const screen = document.querySelector('.phone-screen');
  let save = { seen: {}, ans: {} }, current = null, last = '', tab = 'chats';
  try { save = Object.assign(save, JSON.parse(localStorage.getItem('ranu:chat'))); } catch (e) {}
  const store = () => { try { localStorage.setItem('ranu:chat', JSON.stringify(save)); } catch (e) {} };
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const hm = t => new Date(t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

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
    return out.sort((x, y) => x.t - y.t);
  }
  const visible = c => timeline(c).filter(m => m.t <= +now());
  const unread = c => visible(c).filter(m => m.from !== 'me' && m.t > (save.seen[c.id] || 0)).length;

  const av = c => c.foto ? `<img class="av" src="${c.foto}" alt="">` : `<span class="av">${esc(c.name[0])}</span>`;
  const tabs = () => `<nav class="wa-tabs">${[['chats', 'Chats'], ['calls', 'Calls']].map(([k, v]) => `<button data-tab="${k}" class="${tab === k ? 'on' : ''}">${v}</button>`).join('')}</nav>`;
  function calls() {
    const done = CALLS.filter(x => Date.parse(x.at) <= +now());
    return `<div class="wa-head"><h1>Calls</h1></div><div class="wa-list">${done.map(x => `<div class="wa-call"><b>${esc(x.name)}</b><time>${hm(x.at)}</time></div>`).join('') || '<p>No calls yet</p>'}</div>` + tabs();
  }

  function list() {
    const rows = CHATS.map(c => ({ c, m: visible(c).pop(), n: unread(c) })).filter(r => r.m)
      .sort((a, b) => b.m.t - a.m.t);
    return `<div class="wa-head"><h1>Chats</h1></div><div class="wa-list">` + rows.map(({ c, m, n }) =>
      `<button class="wa-row" data-chat="${c.id}">${av(c)}
       <span class="rt"><span class="r1"><b>${esc(c.name)}</b><time>${hm(m.t)}</time></span>
       <span class="r2"><span>${esc(m.text)}</span>${n ? `<i>${n}</i>` : ''}</span></span></button>`).join('') + `</div>` + tabs();
  }

  function room(c) {
    const all = timeline(c), shown = all.filter(m => m.t <= +now());
    const typing = all.some(m => m.from !== 'me' && m.t > +now() && m.t - now() < (m.live ? 3500 : 8000));
    const q = [...shown].reverse().find(m => m.ask && !save.ans[m.ask.id]);
    let day = '';
    const bubbles = shown.map(m => {
      const d = new Date(m.t).toLocaleDateString('id-ID', { day: 'numeric', month: 'long' });
      const sep = d !== day ? `<div class="wa-day">${day = d}</div>` : '';
      return `${sep}<div class="bub ${m.from === 'me' ? 'me' : ''}">${esc(m.text)}<time>${hm(m.t)}</time></div>`;
    }).join('');
    return `<div class="wa-nav"><button data-back aria-label="Kembali">‹</button>${av(c)}<h2>${esc(c.name)}</h2></div>
      <div class="wa-msgs">${bubbles}${typing ? '<div class="bub typing"><i></i><i></i><i></i></div>' : ''}</div>
      <div class="wa-reply">${q && !typing ? q.ask.opsi.map((o, i) =>
        `<button data-ask="${q.ask.id}" data-i="${i}">${esc(o.teks)}</button>`).join('') : '<span>Pesan</span>'}</div>`;
  }

  function render() {
    if (win.hidden || win.dataset.app !== 'whatsapp') return;
    const c = CHATS.find(x => x.id === current);
    if (c && unread(c)) { save.seen[c.id] = +now(); store(); }
    const html = c ? room(c) : tab === 'calls' ? calls() : list();
    if (html === last) return;
    root.innerHTML = last = html;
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
    const fresh = CHATS.flatMap(c => visible(c).filter(m => m.from !== 'me' && m.t > (save.seen[c.id] || 0)).map(m => ({ c, m })))
      .sort((a, b) => b.m.t - a.m.t);
    badge.textContent = fresh.length; badge.hidden = !fresh.length;
    const html = fresh.slice(0, 3).map(f => card(f.c, f.m)).join('');
    if (html !== lockHtml) document.querySelector('.notifications').innerHTML = lockHtml = html;
    const unlocked = document.getElementById('lockScreen').classList.contains('unlocked');
    const inc = fresh.find(f => f.m.t > since && !(f.c.id === current && !win.hidden));
    since = +now();
    if (inc && unlocked) {
      toast.innerHTML = card(inc.c, inc.m); toast.classList.add('on');
      clearTimeout(hide); hide = setTimeout(() => toast.classList.remove('on'), 4000);
    }
    render();
  }

  root.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.chat) current = b.dataset.chat;
    else if (b.dataset.tab) tab = b.dataset.tab;
    else if ('back' in b.dataset) current = null;
    else if (b.dataset.ask) { save.ans[b.dataset.ask] = { i: +b.dataset.i, at: +now() }; store(); }
    tick();
  });
  toast.addEventListener('click', e => {
    const n = e.target.closest('[data-chat]');
    if (!n) return;
    toast.classList.remove('on');
    icon.click();
    current = n.dataset.chat; tick();
  });
  document.addEventListener('app:open', () => { current = null; tab = 'chats'; last = ''; tick(); });
  tick();
  setInterval(tick, 1000);
})();
