// Tombol Sleep (maju bab), jejak chat yang sudah dibuka, dan layar reset
(() => {
  const screen = document.querySelector('.phone-screen'), root = document.getElementById('chatRoot');
  if (DAY === 28) {
    const d = new Date().toLocaleDateString('id-ID', { weekday: 'long', month: 'long', day: 'numeric' });
    const jam = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    screen.insertAdjacentHTML('beforeend', `<div class="reset"><h1>Halo</h1><p>${d} · ${jam}</p><p class="note">Nanda. Kuning. Bilang makasih.</p><button class="again" type="button">Ulang dari awal</button></div>`);
    screen.querySelector('.reset .again').onclick = () => location.replace(location.pathname + '?reset');
    return;
  }
  const btn = screen.appendChild(document.createElement('button'));
  btn.className = 'sleep'; btn.textContent = 'Tidur'; btn.hidden = true;
  btn.onclick = () => { STORY.ch++; STORY.ms = 0; saveStory(); location.reload(); };
  let open = null;
  root.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const chatId = b.dataset.chat || b.dataset.openChat;
    if (chatId) { open = chatId; if (open === 'nanda') { STORY.read = STORY.ch; saveStory(); } }
  }, true);
  const leave = () => {
    if (DAY >= 27 && open && !chatPending(open)) { STORY.x[open] = 1; saveStory(); trim(CHATS.find(c => c.id === open)); }
    open = null;
  };
  root.addEventListener('click', e => { if (e.target.closest('[data-back]')) leave(); }, true);
  setInterval(() => {
    const home = document.getElementById('lockScreen').classList.contains('unlocked') && !screen.classList.contains('app-open');
    if (!screen.classList.contains('app-open') && open) leave();
    btn.hidden = !(home && STORY.read === STORY.ch && !chatPending('nanda'));
  }, 500);
})();
