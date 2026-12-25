// Memasang ikon dari js/icon-library.js ke layar
(() => {
  // nama app di proyek ini -> nama ikon di koleksi (whatsapp, youtube, findmy tetap pakai gambar sendiri)
  const PAKAI = { phone: 'phone', mail: 'mail', camera: 'camera', settings: 'settings', clock: 'clock', notes: 'notes',
    weather: 'weather', health: 'health', music: 'music', photos: 'photos', instagram: 'insta', calendar: 'calendar', x: 'x', safari: 'safari' };
  const pasang = (app) => {
    const icon = SVGLIB.ICONS[PAKAI[app]];
    document.querySelectorAll('.app[data-app="' + app + '"] .icon').forEach(el => el.innerHTML = typeof icon === 'function' ? icon(now()) : icon);
  };
  Object.keys(PAKAI).forEach(pasang);
  // jam dan kalender ikut waktu cerita
  setInterval(() => { pasang('clock'); pasang('calendar'); }, 1000);

  const s = SVGLIB.STATUS;
  document.querySelector('.status-icons').innerHTML = s.signal + s.wifi + s.battery(.75);
})();
