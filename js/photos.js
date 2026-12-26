// Foto: Library, Albums, For You. Album diatur di ALBUMS (js/data.js)
(() => {
  const win = document.getElementById('appWindow');
  const root = win.appendChild(document.createElement('div'));
  root.id = 'photoRoot';
  const tgl = t => new Date(t).toLocaleString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  let all = [], items = [], mode = 'library', album = null;

  const inAlbum = name => name === 'Terbaru' ? all : name === 'Baru Dihapus' ? [] : all.filter(p => ALBUMS[name].includes(p.id));
  const cell = (p, i) => `<button data-i="${i}" aria-label="${p.ket}" class="${p.video ? 'vid' : ''}"><img src="${p.src}" alt="${p.ket}" loading="lazy"></button>`;
  const tabs = () => `<nav class="ph-tabs">${[['library', 'Pustaka'], ['albums', 'Album'], ['foryou', 'Untuk Anda']].map(([k, v]) => `<button data-mode="${k}" class="${mode === k ? 'on' : ''}">${v}</button>`).join('')}</nav>`;

  function draw() {
    all = PHOTOS.filter(p => Date.parse(p.at) <= +now()).sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
    let title = 'Pustaka', body = '';
    items = all;
    if (album) {
      items = inAlbum(album); title = album;
      body = `<div class="ph-grid">${items.map(cell).join('')}</div><p>${items.length} item</p>`;
    } else if (mode === 'library') {
      const months = {};
      all.forEach((p, i) => (months[new Date(p.at).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })] ||= []).push(i));
      body = Object.entries(months).map(([m, ids]) => `<h2>${m}</h2><div class="ph-grid">${ids.map(i => cell(all[i], i)).join('')}</div>`).join('');
    } else if (mode === 'albums') {
      title = 'Album';
      body = `<div class="ph-albums">${['Terbaru', ...Object.keys(ALBUMS), 'Baru Dihapus'].map(n => { const l = inAlbum(n), top = l[l.length - 1]; return `<button data-album="${n}">${top ? `<img src="${top.src}" alt="">` : '<i></i>'}<b>${n}</b><small>${l.length}</small></button>`; }).join('')}</div>`;
    } else {
      title = 'Untuk Anda';
      const last = all.length - 1;
      body = all[last] ? `<button class="ph-memory" data-i="${last}"><img src="${all[last].src}" alt=""><b>Kenangan</b></button>` : '';
    }
    root.innerHTML = `${album ? '<div class="ph-nav"><button data-back>‹ Album</button></div>' : ''}<h1>${title}</h1>${!album && mode === 'library' ? `<div class="ph-cnt">${all.length} Foto</div>` : ''}<div class="ph-scroll">${body}</div>${tabs()}`;
    // Library mulai dari foto terbaru (paling bawah)
    if (!album && mode === 'library') { const s = root.querySelector('.ph-scroll'); s.scrollTop = s.scrollHeight; }
  }
  function view(i) {
    const p = items[i];
    root.innerHTML = `<div class="ph-nav"><button data-close>‹ Kembali</button><span>${tgl(p.at)}</span></div>
      <figure><img src="${p.src}" alt="${p.ket}"><figcaption>${p.video ? '▶ ' : ''}${p.ket}</figcaption></figure>`;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.i) return view(+b.dataset.i);
    if (b.dataset.album) album = b.dataset.album;
    else if (b.dataset.mode) { mode = b.dataset.mode; album = null; }
    else if ('back' in b.dataset) album = null;
    draw();
  });
  document.addEventListener('app:open', () => { if (win.dataset.app === 'photos') { mode = 'library'; album = null; draw(); } });
})();
