(() => {
  const statusTime = document.getElementById("statusTime");
  const lockTime = document.getElementById("lockTime");
  const lockDate = document.getElementById("lockDate");
  const month = document.getElementById("calendarMonth");
  const day = document.getElementById("calendarDay");

  function updateClock() {
    const d = now();
    const time = d.toLocaleTimeString("en-GB", { hour:"2-digit", minute:"2-digit", hour12:false });
    const date = d.toLocaleDateString("en-US", { weekday:"long", month:"long", day:"numeric" });
    if (statusTime) statusTime.textContent = time;
    if (lockTime) lockTime.textContent = time;
    if (lockDate) lockDate.textContent = date;
    if (month) month.textContent = d.toLocaleDateString("en-US", { month:"long" }).toUpperCase();
    if (day) day.textContent = d.getDate();
    const ev = { '-4': 'Deadline ilustrasi Nanda', 0: 'Hari Luar Angkasa TK B', 2: 'Ulang tahun ke-5 Saka', 8: 'Makan di rumah Ibu', 15: 'Planetarium bertiga', 21: 'Beli galon' };
    const we = document.querySelector('.wcal .we');
    if (we) we.textContent = ev[Math.round((Date.parse(d.toDateString()) - Date.parse(new Date(STORY.start).toDateString())) / 864e5)] || 'Tidak ada acara hari ini';
  }
  updateClock();
  setInterval(updateClock, 1000);
})();
