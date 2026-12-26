// Telepon layar penuh: T03 (Day +21) dan T06 (nomor tak dikenal)
(() => {
  const screen = document.querySelector('.phone-screen');
  const cfg = DAY === 21 ? { key: 't3', find: 'Lihat aku dulu', wait: 8 } : DAY === 27 ? { key: 't6', find: 'Aku yang waktu itu', wait: 40 } : null;
  if (!cfg || STORY[cfg.key]) return;
  const row = APPS.phone.find(r => r[2].includes(cfg.find));
  if (!row) return;
  let idle = 0;
  const ring = () => {
    const el = document.createElement('div');
    el.className = 'incoming';
    el.innerHTML = `<small>Panggilan masuk</small><h2>${row[0]}</h2><div class="lines"></div><div class="btns"><button class="no">Tolak</button><button class="yes">Terima</button></div>`;
    screen.appendChild(el);
    const buzz = setInterval(() => navigator.vibrate?.([400, 200, 400]), 1800);
    el.querySelector('.no').onclick = () => { clearInterval(buzz); el.remove(); idle = 0; };
    el.querySelector('.yes').onclick = () => {
      clearInterval(buzz);
      el.querySelector('small').textContent = 'Tersambung';
      el.querySelector('.btns').remove();
      const lines = row[2].split('<br>');
      let i = 0;
      const next = () => {
        if (i === lines.length) { STORY[cfg.key] = 1; saveStory(); setTimeout(() => el.remove(), 2500); return; }
        el.querySelector('.lines').insertAdjacentHTML('beforeend', `<p>${lines[i++]}</p>`);
        setTimeout(next, 2200);
      };
      next();
    };
  };
  setInterval(() => {
    const home = document.getElementById('lockScreen').classList.contains('unlocked') && !screen.classList.contains('app-open');
    const ready = home && (DAY !== 21 || STORY.read === STORY.ch) && !STORY[cfg.key] && !screen.querySelector('.incoming');
    idle = ready ? idle + 1 : 0;
    if (idle >= cfg.wait) { idle = 0; ring(); }
  }, 1000);
})();
