// Keyboard buatan ala HP-Kino: tombolnya menyala sendiri, lalu pesan terkirim
const typeOut = (() => {
  const ROWS = ['qwertyuiop', 'asdfghjkl', '⇧zxcvbnm⌫'];
  const key = (k, cls = '') => `<span class="key ${cls}" data-key="${k}">${k}</span>`;
  const html = `<div class="kb">${ROWS.map(r => `<div class="kbr">${[...r].map(k => key(k, k === '⇧' || k === '⌫' ? 'fn' : '')).join('')}</div>`).join('')}
    <div class="kbr"><span class="key fn wide">123</span><span class="key fn">🙂</span><span class="key space" data-key=" ">spasi</span><span class="key fn wide ret">kirim</span></div></div>`;
  let ctx;
  function tok() {
    try {
      ctx ||= new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.frequency.setValueAtTime(1700, t); o.frequency.exponentialRampToValueAtTime(700, t + .02);
      g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .03);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .04);
    } catch (e) {}
  }
  // root: wadah chat, box: kolom balasan. Kalau chat ditutup di tengah jalan, pesan batal terkirim.
  return (root, box, text, done) => {
    box.innerHTML = '<div class="kfield"></div>';
    box.classList.add('typing-now');
    const field = box.firstChild;
    root.insertAdjacentHTML('beforeend', html);
    const kb = root.lastElementChild, list = root.querySelector('.wa-msgs');
    list.scrollTop = list.scrollHeight;
    const alive = () => box.isConnected && !document.getElementById('appWindow').hidden && document.querySelector('.phone-screen').classList.contains('app-open');
    const press = el => { if (!el) return; el.classList.add('down'); setTimeout(() => el.classList.remove('down'), 110); tok(); };
    // label lampiran seperti [foto soto] tidak ikut diketik
    const chars = [...text.replace(/^\[[^\]]*\]\s*/, '')];
    let i = 0;
    const stop = () => { kb.remove(); box.remove(); };
    const step = () => {
      if (!alive()) return stop();
      if (i < chars.length) {
        const c = chars[i++];
        field.textContent += c;
        field.scrollLeft = field.scrollWidth;
        press(kb.querySelector(`[data-key="${CSS.escape(c.toLowerCase())}"]`));
        return setTimeout(step, c === ' ' ? 130 : 55 + Math.random() * 75);
      }
      setTimeout(() => {
        if (!alive()) return stop();
        press(kb.querySelector('.ret'));
        setTimeout(() => { if (!alive()) return stop(); kb.remove(); done(); }, 200);
      }, 350);
    };
    setTimeout(step, 300);
  };
})();
