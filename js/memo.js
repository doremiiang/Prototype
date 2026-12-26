// Memo Suara: rekaman pura-pura (tanpa file audio), transkrip tampil saat diputar
(() => {
  const win = document.getElementById('appWindow');
  // isi rekaman ada di js/transkrip.js
  const esc = s => String(s).replace(/[&<>\"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]));
  const dur = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  let timer = null;
  const stop = () => { clearInterval(timer); timer = null; };

  function open() {
    const list = REKAMAN.filter(r => r[0] <= DAY).reverse();
    const el = document.createElement('div');
    el.className = 'kw win vm';
    el.innerHTML = `<div class="nav"></div><div class="body"><div class="bigtitle">Semua Rekaman</div><div class="list">${list.map(([d, judul, s], i) =>
      `<div class="vmitem"><button class="row" data-i="${i}"><div class="rt"><div class="r1"><b>${judul}</b></div><div class="r1"><span>${new Date(D(d)).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span><span>${dur(s)}</span></div></div></button><div class="vmplay" hidden></div></div>`).join('')}</div></div>`;
    el.querySelectorAll('.row').forEach(b => b.onclick = () => {
      const box = b.nextElementSibling, wasOpen = !box.hidden;
      stop();
      el.querySelectorAll('.vmplay').forEach(x => x.hidden = true);
      if (wasOpen) return;
      const [, , s, teks] = list[b.dataset.i];
      box.hidden = false;
      box.innerHTML = `<div class="vmbar"><i></i></div><div class="vmtime"><span>0:00</span><span>-${dur(s)}</span></div><button class="vmbtn" aria-label="Putar">▶</button><p style="white-space:pre-line">${esc(teks.trim())}</p>`;
      const bar = box.querySelector('i'), [a, z] = box.querySelectorAll('.vmtime span'), btn = box.querySelector('.vmbtn');
      let t = 0;
      const draw = () => { bar.style.width = `${t / s * 100}%`; a.textContent = dur(t); z.textContent = '-' + dur(s - t); };
      const pause = () => { stop(); btn.textContent = '▶'; btn.setAttribute('aria-label', 'Putar'); };
      btn.onclick = () => {
        if (timer) return pause();
        if (t >= s) t = 0;
        btn.textContent = '❚❚'; btn.setAttribute('aria-label', 'Jeda');
        // berhenti sendiri kalau aplikasi ditutup
        timer = setInterval(() => {
          if (!el.isConnected || win.hidden) return pause();
          t = Math.min(s, t + .25); draw();
          if (t >= s) pause();
        }, 250);
      };
    });
    win.appendChild(el);
  }
  document.addEventListener('app:open', () => { stop(); if (win.dataset.app === 'memo') open(); });
})();
