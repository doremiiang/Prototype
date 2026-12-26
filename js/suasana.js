// Bunyi dan getar untuk pesan masuk. Aktif setelah layar disentuh sekali (aturan browser).
(() => {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  let ac;
  addEventListener('pointerdown', () => { if (!Ctx) return; ac = ac || new Ctx(); if (ac.state !== 'running') ac.resume(); });
  function ting() {
    if (navigator.vibrate) navigator.vibrate([70, 50, 70]);
    if (!ac || ac.state !== 'running') return;
    [[880, 0], [1320, .11]].forEach(([f, d]) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + d;
      o.frequency.value = f; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .25);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .26);
    });
  }
  const toast = document.querySelector('.wa-toast');
  let pesan = '';
  if (toast) new MutationObserver(() => {
    if (toast.classList.contains('on') && toast.innerHTML !== pesan) ting();
    pesan = toast.classList.contains('on') ? toast.innerHTML : '';
  }).observe(toast, { attributes: true, childList: true });
})();
