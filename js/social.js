// Instagram, X, dan Kamera (layout ala HP-Kino). Isinya di js/data.js
(() => {
  const win = document.getElementById('appWindow');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const IG = SVGLIB.IG, XI = SVGLIB.X;
  const shown = at => Date.parse(at) <= +now();
  const ago = t => {
    const m = (now() - t) / 60000;
    return m < 60 ? `${Math.max(1, m | 0)}m` : m < 1440 ? `${m / 60 | 0}j` : new Date(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', ...(m > 525600 && { year: 'numeric' }) });
  };
  const av = (name, cls = '') => `<span class="sav ${cls}">${esc(name[0].toUpperCase())}</span>`;
  const img = id => { const p = PHOTOS.find(x => x.id === id); return fotoSrc(id.startsWith('P') && p ? id : 'IG', p ? p.ket : id.slice(0, 32)); };

  // halaman: root (menu utama) atau sub (ada tombol kembali)
  function page(cls, title, body, { sub, footer = '' } = {}) {
    const el = document.createElement('div');
    el.className = `kw win ${cls}${sub ? ' sub' : ''}`;
    el.innerHTML = `<div class="nav">${sub ? '<button class="back" aria-label="Kembali">‹</button>' : ''}<h2>${title}</h2></div><div class="body">${body}</div>${footer}`;
    if (sub) el.querySelector('.back').onclick = () => el.remove();
    return win.appendChild(el);
  }
  const on = (el, sel, fn) => el.querySelectorAll(sel).forEach(b => b.onclick = () => fn(b));
  const home = () => win.querySelectorAll('.kw.sub').forEach(e => e.remove());

  // ---------- Instagram ----------
  const liked = new Set();
  const igPosts = () => IG_POSTS.map(([d, user, foto, cap, likes, com = []], k) => ({ k, user, foto, cap, likes, com, at: D(d, '12:00') }))
    .filter(p => shown(p.at)).sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  const card = p => `<div class="post"><button class="phd" data-u="${p.user}">${av(p.user, 'ig')}<b>${p.user}</b></button>
    <div class="img"><img src="${img(p.foto)}" alt=""></div>
    <div class="acts"><button class="lk ${liked.has(p.k) ? 'on' : ''}" data-l="${p.k}" data-n="${p.likes}">${liked.has(p.k) ? IG.heartF : IG.heart}</button>${IG.com}${IG.send}<span class="bm">${IG.bm}</span></div>
    <div class="cap"><b class="n">${liked.has(p.k) ? '1 suka' : ''}</b><br><b>${p.user}</b> ${esc(p.cap)}${p.com.map(([u, t]) => `<div><b>${esc(u)}</b> ${esc(t)}</div>`).join('')}</div>
    <div class="tm">${ago(new Date(p.at))}</div></div>`;
  const igBar = tab => `<div class="igbar"><button data-tab="home" class="${tab === 'home' ? 'on' : ''}">${IG.home}</button><button>${IG.search}</button><button>${IG.add}</button><button>${IG.reels}</button><button data-tab="me" class="${tab === 'me' ? 'on' : ''}">${av('r', 'ig xs')}</button></div>`;
  function wireIg(el) {
    on(el, '[data-u]', b => profile(b.dataset.u));
    on(el, '[data-l]', b => {
      const k = +b.dataset.l; liked.has(k) ? liked.delete(k) : liked.add(k);
      b.classList.toggle('on', liked.has(k)); b.innerHTML = liked.has(k) ? IG.heartF : IG.heart;
      b.closest('.post').querySelector('.n').textContent = liked.has(k) ? '1 suka' : '';
    });
    on(el, '[data-tab]', b => { home(); if (b.dataset.tab === 'me') profile('ranuadiwangsa'); });
  }
  function profile(u) {
    const info = IG_USERS[u]; if (!info) return;
    const list = igPosts().filter(p => p.user === u);
    const el = page('insta igprof', u, `<div class="ighd">${av(u, 'ig big')}<div><b>${list.length}</b>postingan</div><div><b>${info.followers}</b>pengikut</div><div><b>${info.following}</b>mengikuti</div></div>
      <div class="igname"><b>${info.name}</b><br>${esc(info.bio)}</div>
      <div class="stories">${info.highlights.map(h => `<div class="story"><div class="ring seen"><div>${av(h.length > 2 ? h : '★', 'big')}</div></div><span>${h}</span></div>`).join('')}</div>
      <div class="igtabs">${[IG.grid, IG.reels].map((s, i) => `<span class="${i ? '' : 'on'}">${s}</span>`).join('')}</div><div class="iggrid">${list.map(p => `<button data-p="${p.k}"><img src="${img(p.foto)}" alt="${esc(p.cap)}"></button>`).join('')}</div>`, { sub: true, footer: igBar(u === 'ranuadiwangsa' ? 'me' : '') });
    wireIg(el);
    on(el, '[data-p]', b => { const v = page('insta', 'Postingan', card(list.find(p => p.k === +b.dataset.p)), { sub: true }); wireIg(v); });
  }
  function instagram() {
    let stories = IG_STORIES.map(([d, user, foto, text]) => ({ user, foto, text, at: D(d, '09:00') })).filter(s => shown(s.at) && now() - new Date(s.at) < 864e5);
    if (DAY >= 26) stories = [...new Set(IG_STORIES.map(s => s[1]))].filter(u => u !== 'ranuadiwangsa').map(user => ({ user, foto: '', text: 'Story ini tidak tersedia', at: D(DAY, '09:00') }));
    const el = page('insta', `<span class="logo">Instagram</span><span class="igact">${IG.heart}${IG.send}</span>`,
      `<div class="stories"><button class="story" data-u="ranuadiwangsa"><div class="ring none"><div>${av('r', 'ig big')}</div></div><span>Cerita Anda</span><i class="plus">+</i></button>${stories.map((s, i) => `<button class="story" data-s="${i}"><div class="ring"><div>${av(s.user, 'ig big')}</div></div><span>${s.user}</span></button>`).join('')}</div>` +
      igPosts().map(card).join(''), { footer: igBar('home') });
    wireIg(el);
    on(el, '[data-s]', b => {
      const s = stories[+b.dataset.s];
      const v = document.createElement('button');
      v.className = 'kw igstory';
      v.innerHTML = `<div class="shd">${av(s.user, 'ig')}<b>${s.user}</b><small>${ago(new Date(s.at))}</small></div><img src="${img(s.foto)}" alt=""><p>${esc(s.text)}</p>`;
      v.onclick = () => v.remove();
      win.appendChild(v);
    });
  }

  // ---------- X ----------
  const xLiked = new Set();
  const xPosts = () => X_POSTS.map(([d, hm, user, text, reps = []], k) => ({ k, user, text, reps, at: D(d, hm) }))
    .filter(p => shown(p.at)).sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  const xCard = (p, big) => `<div class="xpost ${big ? 'big' : ''}" data-x="${p.k}">${av(X_USERS[p.user], 'x')}<div class="xb">
    <div class="xh"><b>${X_USERS[p.user]}</b><span>@${p.user}${p.at ? ' · ' + ago(new Date(p.at)) : ''}</span></div>
    <div class="xt">${esc(p.text)}</div>
    ${p.k === undefined ? '' : `<div class="xa"><span>${XI.rep}${p.reps.length || ''}</span><span>${XI.rt}</span><button class="xl ${xLiked.has(p.k) ? 'on' : ''}" data-l="${p.k}">${XI.like}</button><span>${XI.view}</span></div>`}</div></div>`;
  function wireX(el, list) {
    on(el, '[data-l]', b => { const k = +b.dataset.l; xLiked.has(k) ? xLiked.delete(k) : xLiked.add(k); b.classList.toggle('on'); });
    el.querySelectorAll('.xl').forEach(b => b.addEventListener('click', e => e.stopPropagation()));
    on(el, '.xpost[data-x]:not(.big)', c => {
      const p = list.find(x => x.k === +c.dataset.x);
      wireX(page('xapp', 'Postingan', xCard(p, true) + p.reps.map(([u, t]) => xCard({ user: u, text: t, reps: [] })).join(''), { sub: true }), list);
    });
  }
  function x() {
    const list = xPosts();
    const el = page('xapp', `<span class="xme">${av('Ranu', 'xs')}</span><svg class="xlogo" viewBox="0 0 24 24"><path d="M17.7 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.1 21H2l7.3-8.3L1.6 3H8l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg>`, `<div class="xtabs"><span>Untuk Anda</span><span class="on">Mengikuti</span></div>${list.map(p => xCard(p)).join('') || '<div class="xempty">Belum ada postingan</div>'}`, { footer: `<div class="xbar">${['M3 11l9-8 9 8v10h-6v-6H9v6H3z', 'M11 4a7 7 0 100 14 7 7 0 000-14zm5 12l5 5', 'M6 17V10a6 6 0 0112 0v7l2 2H4zm4 3h4', 'M3 6h18v12H3zm0 0l9 7 9-7'].map((d, i) => `<span class="${i ? '' : 'on'}"><svg viewBox="0 0 24 24"><path d="${d}"/></svg></span>`).join('')}</div>` });
    wireX(el, list);
  }

  // ---------- Kamera: viewfinder menampilkan foto acak dari album ----------
  function camera() {
    const list = PHOTOS.filter(p => !p.video && shown(p.at));
    const random = () => list[Math.random() * list.length | 0];
    let cur = random(), last = list.slice().sort((a, b) => Date.parse(b.at) - Date.parse(a.at))[0];
    const el = document.createElement('div');
    el.className = 'kw cam';
    el.innerHTML = `<div class="cam-top"></div><div class="cam-view"><img alt=""><div class="cam-flash"></div></div>
      <div class="cam-modes"><span>VIDEO</span><span class="on">FOTO</span><span>POTRET</span></div>
      <div class="cam-bot"><button class="cam-thumb" aria-label="Foto terakhir"><img alt=""></button><button class="cam-shut" aria-label="Jepret"><i></i></button><button class="cam-flip" aria-label="Balik kamera">⟲</button></div>`;
    const view = el.querySelector('.cam-view img'), thumb = el.querySelector('.cam-thumb img');
    const draw = () => { if (cur) view.src = cur.src; if (last) thumb.src = last.src; };
    el.querySelector('.cam-flip').onclick = () => { cur = random(); draw(); };
    el.querySelector('.cam-shut').onclick = () => {
      el.querySelector('.cam-flash').animate([{ opacity: 1 }, { opacity: 0 }], 250);
      last = cur; cur = random(); draw();
    };
    el.querySelector('.cam-thumb').onclick = () => {
      if (!last) return;
      const v = document.createElement('button');
      v.className = 'cam-full'; v.innerHTML = `<img src="${last.src}" alt="">`; v.onclick = () => v.remove();
      el.appendChild(v);
    };
    draw();
    win.appendChild(el);
  }

  const apps = { instagram, x, camera };
  document.addEventListener('app:open', () => apps[win.dataset.app]?.());
})();
