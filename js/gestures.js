// Gerakan sentuh tambahan
(() => {
  const win = document.getElementById('appWindow'), bar = document.getElementById('homeBar');
  // app mengecil mengikuti jari saat garis bawah ditarik
  let y0 = null;
  bar.addEventListener('pointerdown', e => { y0 = e.clientY; });
  bar.addEventListener('pointermove', e => {
    if (y0 === null) return;
    const k = Math.min(1, Math.max(0, y0 - e.clientY) / 300);
    win.style.transition = 'none';
    win.style.transform = `translateY(${-k * 80}px) scale(${1 - k * .35})`;
  });
  const release = () => { y0 = null; win.style.transition = win.style.transform = ''; };
  bar.addEventListener('pointerup', release);
  bar.addEventListener('pointercancel', release);

  // geser notifikasi ke samping untuk menghapus
  const list = document.querySelector('.notifications');
  let card = null, x0 = 0;
  list.addEventListener('pointerdown', e => { card = e.target.closest('.notification'); x0 = e.clientX; });
  addEventListener('pointermove', e => { if (card) card.style.transform = `translateX(${e.clientX - x0}px)`; });
  const drop = e => {
    if (!card) return;
    const c = card, d = e.clientX - x0; card = null;
    c.style.transition = 'transform .2s, opacity .2s';
    if (e.type === 'pointerup' && Math.abs(d) > 90) { c.style.transform = `translateX(${Math.sign(d) * 400}px)`; c.style.opacity = 0; setTimeout(() => c.remove(), 200); }
    else { c.style.transform = ''; setTimeout(() => c.style.transition = '', 200); }
  };
  addEventListener('pointerup', drop);
  addEventListener('pointercancel', drop);

  // titik passcode bergetar kalau salah
  const err = document.getElementById('passcodeError'), dots = document.getElementById('passcodeDots');
  new MutationObserver(() => {
    if (!err.textContent) return;
    dots.animate([0, -12, 12, -8, 8, 0].map(x => ({ transform: `translateX(${x}px)` })), 400);
    navigator.vibrate?.(200);
  }).observe(err, { childList: true });
})();
