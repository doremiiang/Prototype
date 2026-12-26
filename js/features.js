// Stacked layers, YouTube, Phone, calls, sound, notifications
(() => {
  const screen = document.querySelector('.phone-screen');
  const el = (cls, html) => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; return d; };
  const stack = [];
  function push(html) {
    // layer ada di dalam jendela app supaya ikut membesar dan mengecil
    const layer = document.getElementById('appWindow').appendChild(el('layer', html));
    layer.style.zIndex = 9;
    if (!stack.length) layer.style.animation = 'none';
    stack.push(layer);
    return layer;
  }
  const pop = () => stack.pop()?.remove();
  const clear = () => { while (stack.length) pop(); };
  // home bar closes the app: drop its layers too
  // tunggu animasi tutup selesai, baru isinya dihapus
  const closed = () => { if (!screen.classList.contains('app-open')) clear(); };
  new MutationObserver(() => { if (!screen.classList.contains('app-open')) setTimeout(closed, 220); })
    .observe(screen, { attributes: true, attributeFilter: ['class'] });
  // swipe from the left edge = back
  let x = null;
  screen.addEventListener('pointerdown', e => { const r = screen.getBoundingClientRect(); x = e.clientX - r.left < 30 ? e.clientX : null; });
  screen.addEventListener('pointerup', e => {
    if (x !== null && e.clientX - x > 60) {
      // tekan tombol kembali paling atas yang sedang tampil
      [...screen.querySelectorAll('.layer .back, .kw.sub .nav .back, #chatRoot [data-back], #photoRoot [data-back], #photoRoot [data-close]')]
        .filter(b => b.getClientRects().length).pop()?.click();
    }
    x = null;
  });

  // sound (made in code, no audio files)
  let ctx, ringing;
  addEventListener('pointerdown', () => { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); });
  function beep(freq, at = 0, len = .15) {
    if (!ctx) return;
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
    o.frequency.value = freq; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len);
  }
  const ding = () => { beep(880); beep(1320, .12); };
  const ring = () => { [0, .2, .4].forEach(t => beep(740, t, .18)); navigator.vibrate?.(400); };

  // notifications (shown while the app is open or in the background)
  async function notify(title, body) {
    if (!document.hidden || window.Notification?.permission !== 'granted') return;
    (await navigator.serviceWorker.ready).showNotification(title, { body, icon: 'assets/icons/app-192.png' });
  }
  document.querySelector('[data-app="whatsapp"]').addEventListener('click', () => {
    if (window.Notification?.permission === 'default') Notification.requestPermission();
  });
  const toast = document.querySelector('.wa-toast');
  let seen = '';
  new MutationObserver(() => {
    const text = toast.innerText;
    if (!toast.classList.contains('on') || text === seen) return;
    seen = text; ding();
    notify(toast.querySelector('strong').textContent, toast.querySelector('p').textContent);
  }).observe(toast, { attributes: true, childList: true });

  // calls
  function call(name, incoming) {
    const c = screen.appendChild(el('call', `<h2></h2><p>${incoming ? 'Panggilan masuk' : 'Memanggil…'}</p>
      <div>${incoming ? '<button class="yes">Terima</button>' : ''}<button class="no">${incoming ? 'Tolak' : 'Akhiri'}</button></div>`));
    c.querySelector('h2').textContent = name;
    let timer;
    if (incoming) { ring(); ringing = setInterval(ring, 2000); notify(name, 'Panggilan masuk'); }
    c.addEventListener('click', e => {
      if (e.target.className === 'yes') {
        clearInterval(ringing); e.target.remove(); c.querySelector('.no').textContent = 'Akhiri';
        let s = 0;
        timer = setInterval(() => c.querySelector('p').textContent = new Date(++s * 1000).toISOString().slice(14, 19), 1000);
      } else if (e.target.className === 'no') { clearInterval(ringing); clearInterval(timer); c.remove(); }
    });
  }
  let last = +now();
  setInterval(() => { CALLS.forEach(c => { const t = Date.parse(c.at); if (t > last && t <= +now() && !c.transcript) call(c.name, true); }); last = +now(); }, 1000);
  const test = new URLSearchParams(location.search).get('call');
  if (test) setTimeout(() => call(test, true), 3000);

  // apps
  const rows = (list, label) => list.map((v, i) => `<button class="row" data-i="${i}">${label(v)}</button>`).join('');
  document.addEventListener('app:open', () => {
    clear();
    const app = document.getElementById('appWindow').dataset.app;
    if (app === 'youtube') {
      const history = push(`<div class="yt-app"><div class="yt-top"><div class="yt-logo"><i>▶</i><b>YouTube</b></div><div class="yt-top-icons"><span>⌕</span><span>⋮</span></div></div><div class="yt-search-wrap"><span>⌕</span><input class="yt-search" placeholder="Telusuri riwayat tontonan" aria-label="Cari riwayat tontonan"></div><div class="yt-history-title"><h2>Riwayat tontonan</h2><span class="yt-manage-label">Kelola</span></div><p class="yt-date-label">Di perangkat ini</p><div class="yt-history-list">${VIDEOS.map((v,i)=>`<button class="yt-history-row" data-video="${i}"><span class="yt-thumb yt-thumb-${i}" style="background:url(https://i.ytimg.com/vi/${v.id}/mqdefault.jpg) center/cover"><i>▶</i></span><span class="yt-info"><b>${v.title}</b><small>${v.channel}</small><small>${v.note}</small></span><span class="yt-more">⋮</span></button>`).join('')}</div><div class="yt-bottom"><span class="active">⌂<small>Beranda</small></span><span>▶<small>Shorts</small></span><span class="yt-create">＋</span><span>▣<small>Subscription</small></span><span>◉<small>Anda</small></span></div></div>`);
      const search = history.querySelector('.yt-search');
      search.addEventListener('input', () => history.querySelectorAll('.yt-history-row').forEach(row => row.hidden = !row.innerText.toLowerCase().includes(search.value.toLowerCase())));
      history.addEventListener('click', e => {
        const row = e.target.closest('[data-video]');
        if (!row) return;
        const v = VIDEOS[Number(row.dataset.video)];
        if (!v) return;
        const detail = push(`<div class="yt-detail"><button class="back">‹ Kembali ke riwayat</button><iframe class="yt-player-placeholder" style="border:0" src="https://www.youtube.com/embed/${v.id}?playsinline=1" title="${v.title}" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe><h2>${v.title}</h2><p class="yt-channel">${v.channel}</p><div class="yt-detail-actions"><span>♡<small>Suka</small></span><span>↗<small>Bagikan</small></span><span>▤<small>Simpan</small></span></div><section class="yt-description"><b>Riwayat tontonan</b><p>Video ini tercatat di riwayat tontonan iPhone Ranu.</p></section></div>`);
        detail.querySelector('.back').onclick = pop;
      });
    }
    if (app === 'phone') push(`<h1>Kontak</h1>${rows(CHATS, c => `<b>${c.name}</b><small>Telepon</small>`)}`).onclick = e => {
      const c = CHATS[e.target.closest('.row')?.dataset.i];
      if (c) call(c.name, false);
    };
  });
  document.addEventListener('app:open', () => {
    const win = document.getElementById('appWindow'), list = APPS[win.dataset.app];
    if (!list) return;
    push(`<h1>${document.getElementById('appTitle').textContent}</h1>${rows(list, i => `<b>${i[0]}</b><small>${i[1]}</small>`)}`).onclick = e => {
      const item = list[e.target.closest('.row')?.dataset.i];
      if (!item) return;
      const p = push(`<button class="back">‹ Kembali</button><h2>${item[0]}</h2><small>${item[1]}</small><p>${item[2]}</p>`);
      p.querySelector('.back').onclick = pop;
    };
  });
  // swipe up from the bottom edge = home
  let y = null;
  screen.addEventListener('pointerdown', e => { y = screen.getBoundingClientRect().bottom - e.clientY < 30 ? e.clientY : null; });
  screen.addEventListener('pointerup', e => { if (y !== null && y - e.clientY > 60) document.getElementById('homeBar').click(); y = null; });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
})();
