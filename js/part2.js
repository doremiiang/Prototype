// Part 2: HP kuliah. Tahap = H; "Lanjut" memajukan waktu setelah semua balasan Ranu terkirim.
(() => {
  const STAGES = [0, 28, 31, 36, 41, 46, 47, 56, 57, 58, 63, 74, 79, 85, 100];
  const root = document.getElementById('p2');
  let s = { i: 0, sent: {}, open: false };
  try { s = Object.assign(s, JSON.parse(localStorage.getItem('ranu:p2'))); } catch (e) {}
  const save = () => { try { localStorage.setItem('ranu:p2', JSON.stringify(s)); } catch (e) {} };
  const H = () => STAGES[s.i];
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // pesan yang sudah tampil, dan indeks balasan Ranu yang masih menunggu
  const state = c => {
    const out = [];
    for (let n = 0; n < c.msgs.length; n++) {
      const [h, who] = c.msgs[n];
      if (h > H()) break;
      const key = c.name + n;
      // balasan Ranu diketik pembaca hanya pada tahap yang sedang berjalan
      const mine = who === 'Ranu' || who === '*';
      if (mine && h === H() && h > 0 && !s.sent[key]) return { out, wait: key, next: c.msgs[n] };
      out.push(c.msgs[n]);
    }
    return { out };
  };
  const pending = () => P2.chats.some(c => state(c).wait);
  const page = (title, html, back) => {
    root.innerHTML = `<header>${back ? '<button id="back">‹</button>' : ''}<span>${title}</span></header><div class="scroll">${html}</div>`;
    if (back) root.querySelector('#back').onclick = back;
  };
  const card = (a, b, attr = '') => `<button class="card" ${attr}><b>${esc(a)}</b><small>${esc(b)}</small></button>`;
  const each = (sel, fn) => root.querySelectorAll(sel).forEach(e => e.onclick = () => fn(e));

  function chat(c) {
    const { out, next } = state(c);
    const group = /Geng|Keluarga/.test(c.name);
    page(c.name, out.map(([, who, t]) => who === '*' ? '' : `<div class="msg ${who === 'Ranu' ? 'me' : ''}">${group && who !== 'Ranu' ? `<b>${who}</b>` : ''}${/foto meja/.test(t) ? `<div class="photo">${esc(t)}</div>` : esc(t)}</div>`).join(''), whatsapp);
    const box = root.querySelector('.scroll');
    box.scrollTop = box.scrollHeight;
    const end = out.at(-1);
    if (end && end[1] === '*' && /Selesai/.test(end[2])) return box.insertAdjacentHTML('beforeend', '<div class="msg me">•••</div>');
    if (!next) return;
    root.insertAdjacentHTML('beforeend', '<button class="foot">Ketuk untuk mengetik</button>');
    const foot = root.querySelector('.foot');
    foot.onclick = () => {
      foot.disabled = true;
      const [, who, t] = next;
      const typed = who === '*' ? (t.match(/“(.+)”/) || [])[1] : null;
      foot.textContent = typed || 'mengetik…';
      setTimeout(() => { s.sent[state(c).wait] = 1; save(); if (foot.isConnected) chat(c); }, who === '*' ? 2800 : 900);
    };
  }
  function whatsapp() {
    const list = P2.chats.filter(c => state(c).out.length || state(c).wait);
    page('WhatsApp', '<input class="card" placeholder="Cari"><div id="list"></div>', home);
    const draw = q => {
      const found = list.filter(c => (c.name + state(c).out.map(m => m[2]).join(' ')).toLowerCase().includes(q));
      root.querySelector('#list').innerHTML = found.map(c => card(c.name, state(c).wait ? 'Draf' : (state(c).out.filter(m => m[1] !== '*').at(-1) || [])[2] || '', `data-c="${P2.chats.indexOf(c)}"`)).join('') || '<p>Tidak ada hasil</p>';
      each('[data-c]', e => chat(P2.chats[e.dataset.c]));
    };
    draw('');
    root.querySelector('input').oninput = e => draw(e.target.value.toLowerCase());
  }
  const misc = re => P2.misc.filter(r => r[0] <= H() && re.test(r[1]));
  const apps = {
    WhatsApp: whatsapp,
    Instagram: () => page('Instagram', P2.ig.filter(r => r[0] <= H()).reverse().map(([, who, type, text, com]) => `<div class="card"><b>${who}</b><small>${type}</small><div class="photo">${esc(text)}</div><small>${esc(com)}</small></div>`).join(''), home),
    X: () => page('X', P2.x.filter(r => r[0] <= H()).reverse().map(([, who, text, reps]) => card('@' + who, [text, ...reps].join(' · '))).join(''), home),
    Notes: () => page('Catatan', misc(/Notes/).map(r => card(r[2].replace(/[“”]/g, ''), '')).join(''), home),
    Safari: () => page('Safari', misc(/Safari/).map(r => card(r[2].replace(/[“”]/g, ''), 'Riwayat pencarian')).join(''), home),
    Kalender: () => page('Kalender', misc(/Kalender/).map(r => r[2]).map(t => card(t.replace(/[“”]/g, ''), '')).join('') + (H() ? '' : card('Kumpul tugas', '23.59')), home),
    Galeri: () => page('Galeri', misc(/Galeri/).length ? '<div class="photo"><svg width="160" height="100" viewBox="0 0 160 100" fill="none" stroke="#e6b800" stroke-width="5"><circle cx="80" cy="50" r="28"/><ellipse cx="80" cy="50" rx="65" ry="14"/></svg></div>' : '<p>Belum ada foto</p>', home)
  };
  function home() {
    page('iPhone Ranu', `<div class="grid">${Object.keys(apps).map(a => `<button data-a="${a}">${a}</button>`).join('')}</div>`);
    each('[data-a]', e => apps[e.dataset.a]());
    const last = s.i === STAGES.length - 1;
    root.insertAdjacentHTML('beforeend', `<button class="foot">${last ? 'Ulang dari awal' : 'Lanjut'}</button>`);
    const foot = root.querySelector('.foot');
    foot.disabled = pending();
    foot.onclick = () => {
      if (last) return location.href = 'index.html?reset';
      s.i++; save(); home();
    };
  }
  function lock() {
    root.innerHTML = `<div class="lock">${P2.notif.map(([a, b]) => card(a, b)).join('')}<input class="card" type="password" inputmode="numeric" maxlength="4" placeholder="Passcode"></div>`;
    root.querySelector('input').oninput = e => { if (e.target.value === '0670') { s.open = true; save(); home(); } };
  }
  s.open ? home() : lock();
})();
