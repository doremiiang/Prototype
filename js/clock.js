(() => {
  const statusTime = document.getElementById("statusTime");
  const lockTime = document.getElementById("lockTime");
  const lockDate = document.getElementById("lockDate");
  const month = document.getElementById("calendarMonth");
  const day = document.getElementById("calendarDay");

  function updateClock() {
    const d = now();
    const time = d.toLocaleTimeString("id-ID", { hour:"2-digit", minute:"2-digit", hour12:false });
    const date = d.toLocaleDateString("id-ID", { weekday:"long", month:"long", day:"numeric" });
    if (statusTime) statusTime.textContent = time;
    if (lockTime) lockTime.textContent = time;
    if (lockDate) lockDate.textContent = date;
    if (month) month.textContent = d.toLocaleDateString("id-ID", { month:"long" }).toUpperCase();
    if (day) day.textContent = d.getDate();
    const ev = Object.fromEntries((typeof CALENDAR === "undefined" ? [] : CALENDAR).map(([d, a]) => [d, a]));
    const we = document.querySelector('.wcal .we');
    if (we) we.textContent = ev[Math.round((Date.parse(d.toDateString()) - Date.parse(new Date(STORY.start).toDateString())) / 864e5)] || 'Tidak ada acara hari ini';
  }
  updateClock();
  setInterval(updateClock, 1000);
})();
