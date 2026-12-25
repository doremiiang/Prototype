(() => {
  const win = document.getElementById('appWindow');
  const root = win.appendChild(document.createElement('div'));
  root.id = 'photoRoot';
  const tgl = t => new Date(t).toLocaleString('id-ID', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  let items = [], mode = 'library';

  function grid() {
    items = PHOTOS.filter(p => Date.parse(p.at) <= +now()).sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
    const cell = i => `<button data-i="${i}" aria-label="${items[i].ket}"><img src="${items[i].src}" alt="${items[i].ket}" loading="lazy"></button>`;
    const months = {};
    items.forEach((p, i) => (months[new Date(p.at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })] ||= []).push(i));
    const last = items.length - 1;
    const body = mode === 'library'
      ? Object.entries(months).map(([m, ids]) => `<h2>${m}</h2><div class="ph-grid">${ids.map(cell).join('')}</div>`).join('') + `<p>${items.length} foto</p>`
      : items[last] ? `<button class="ph-memory" data-i="${last}"><img src="${items[last].src}" alt=""><b>Memories</b></button>` : '';
    root.innerHTML = `<h1>${mode === 'library' ? 'Library' : 'For You'}</h1><div class="ph-scroll">${body}</div><nav class="ph-tabs">${[['library', 'Library'], ['foryou', 'For You']].map(([k, v]) => `<button data-mode="${k}" class="${mode === k ? 'on' : ''}">${v}</button>`).join('')}</nav>`;
  }
  function view(i) {
    const p = items[i];
    root.innerHTML = `<div class="ph-nav"><button data-back>‹ Library</button><span>${tgl(p.at)}</span></div>
      <figure><img src="${p.src}" alt="${p.ket}"><figcaption>${p.ket}</figcaption></figure>`;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.i) return view(+b.dataset.i);
    if (b.dataset.mode) mode = b.dataset.mode;
    grid();
  });
  document.addEventListener('app:open', () => { if (win.dataset.app === 'photos') { mode = 'library'; grid(); } });
})();
