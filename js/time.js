// jam cerita. Untuk tes: ?now=2026-12-25T09:00   hapus progres: ?reset
const SHIFT = (() => {
  const q = new URLSearchParams(location.search);
  if (q.has('reset')) try { localStorage.removeItem('ranu:chat'); } catch (e) {}
  const t = Date.parse(q.get('now') || '');
  return isNaN(t) ? 0 : t - Date.now();
})();
const now = () => new Date(Date.now() + SHIFT);
