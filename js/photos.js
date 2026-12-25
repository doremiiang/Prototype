(() => {
  const win = document.getElementById('appWindow');
  const root = win.appendChild(document.createElement('div'));
  root.id = 'photoRoot';
  const tgl = t => new Date(t).toLocaleString('id-ID', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  let items = [];

  function grid() {
    items = PHOTOS.filter(p => Date.parse(p.at) <= +now()).sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
    root.innerHTML = `<h1>Library</h1><div class="ph-scroll"><div class="ph-grid">` +
      items.map((p, i) => `<button data-i="${i}" aria-label="${p.ket}"><img src="${p.src}" alt="${p.ket}" loading="lazy"></button>`).join('') +
      `</div><p>${items.length} foto</p></div>`;
  }
  function view(i) {
    const p = items[i];
    root.innerHTML = `<div class="ph-nav"><button data-back>‹ Library</button><span>${tgl(p.at)}</span></div>
      <figure><img src="${p.src}" alt="${p.ket}"><figcaption>${p.ket}</figcaption></figure>`;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.i) view(+b.dataset.i); else grid();
  });
  document.addEventListener('app:open', () => { if (win.dataset.app === 'photos') grid(); });
})();
