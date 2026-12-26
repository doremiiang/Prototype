// Memasang ikon dari js/icon-library.js ke layar
(() => {
  // nama app di proyek ini -> nama ikon di koleksi (findmy tetap pakai gambar sendiri; whatsapp dan youtube dipasang di bawah)
  const PAKAI = { phone: 'phone', mail: 'mail', camera: 'camera', settings: 'settings', clock: 'clock', notes: 'notes',
    weather: 'weather', memo: 'memo', health: 'health', music: 'music', photos: 'photos', instagram: 'insta', calendar: 'calendar', x: 'x', safari: 'safari' };
  const pasang = (app) => {
    const icon = SVGLIB.ICONS[PAKAI[app]];
    document.querySelectorAll('.app[data-app="' + app + '"] .icon').forEach(el => el.innerHTML = typeof icon === 'function' ? icon(now()) : icon);
  };
  Object.keys(PAKAI).forEach(pasang);

  // ikon WhatsApp dari file Digital_Glyph (digambar putih di kotak hijau)
  const WA = '<svg viewBox="0 0 62 62" aria-hidden="true"><rect width="62" height="62" fill="#25d366"/>' +
    '<g transform="translate(10 10) scale(0.058333)" fill="#fff">' +
    '<path d="M360,0C161.18,0,0,161.18,0,360c0,65.41,17.45,126.75,47.94,179.61L0,720l187.02-44.21c51.34,28.18,110.28,44.21,172.98,44.21,198.82,0,360-161.18,360-360S558.82,0,360,0ZM360,655.52c-60.17,0-116.13-17.98-162.82-48.87l-110.49,28.14,30.99-105.61c-33.53-47.93-53.2-106.26-53.2-169.19,0-163.21,132.31-295.52,295.52-295.52s295.52,132.31,295.52,295.52-132.31,295.52-295.52,295.52Z"/>' +
    '<path d="M444.35,407.52l87.1,41.06c4,1.88,6.56,5.94,6.2,10.34-.94,11.46-5.54,34.43-26.13,55.02-58.12,58.12-162.49-7.64-166.74-10.18-25.67-13.79-50.06-32.24-73.19-55.36-23.12-23.12-41.58-47.52-55.37-73.19-2.55-4.24-68.31-108.61-10.18-166.74,20.59-20.59,43.56-25.19,55.02-26.13,4.41-.36,8.46,2.2,10.34,6.2l41.07,87.1c1.94,4.12,1.09,9.02-2.13,12.24l-30.61,30.61c-6.62,6.62-8.56,16.93-4,25.11,11.17,20.03,26.19,39.32,43.59,57.07,17.75,17.4,37.04,32.43,57.07,43.59,8.18,4.56,18.48,2.62,25.11-4l30.61-30.61c3.22-3.22,8.12-4.08,12.24-2.13Z"/>' +
    '</g></svg>';
  document.querySelectorAll('.app[data-app="whatsapp"] .icon').forEach(el => el.innerHTML = WA);

  // ikon YouTube dari file yt_icon_red_digital (kotak putih, tombol play merah)
  const YT = '<svg viewBox="0 0 62 62" aria-hidden="true"><rect width="62" height="62" fill="#fff"/>' +
    '<g transform="translate(31 31) scale(0.10606) translate(-300.69 -257.87)">' +
    '<path fill="#ff0033" d="M 261.203125 317.3125 L 363.890625 257.722656 L 261.203125 198.425781 Z M 146.078125 388.179688 C 129.011719 383.550781 115.707031 369.957031 110.789062 353.179688 C 102.6875 322.226562 102.6875 257.722656 102.6875 257.722656 C 102.6875 257.722656 102.6875 193.21875 110.789062 162.558594 C 115.707031 145.492188 129.011719 132.183594 146.078125 127.554688 C 176.738281 119.167969 300.542969 119.167969 300.542969 119.167969 C 300.542969 119.167969 424.636719 119.167969 455.296875 127.554688 C 472.652344 132.183594 485.667969 145.492188 490.296875 162.558594 C 498.6875 193.21875 498.6875 257.722656 498.6875 257.722656 C 498.6875 257.722656 498.6875 322.226562 490.296875 353.179688 C 485.667969 369.957031 472.652344 383.550781 455.296875 388.179688 C 424.636719 396.570312 300.542969 396.570312 300.542969 396.570312 C 300.542969 396.570312 176.738281 396.570312 146.078125 388.179688"/>' +
    '<path fill="#fff" d="M 261.203125 317.3125 L 363.890625 257.722656 L 261.203125 198.425781 Z M 261.203125 317.3125"/>' +
    '</g></svg>';
  document.querySelectorAll('.app[data-app="youtube"] .icon').forEach(el => el.innerHTML = YT);
  // jam dan kalender ikut waktu cerita
  setInterval(() => { pasang('clock'); pasang('calendar'); }, 1000);

  const s = SVGLIB.STATUS;
  document.querySelector('.status-icons').innerHTML = s.signal + s.wifi + s.battery(.75);
})();
