(() => {
  const statusTime = document.getElementById("statusTime");
  const lockTime = document.getElementById("lockTime");
  const lockDate = document.getElementById("lockDate");
  const month = document.getElementById("calendarMonth");
  const day = document.getElementById("calendarDay");

  function updateClock() {
    const now = new Date();
    const time = now.toLocaleTimeString("en-GB", { hour:"2-digit", minute:"2-digit", hour12:false });
    const date = now.toLocaleDateString("en-US", { weekday:"long", month:"long", day:"numeric" });
    if (statusTime) statusTime.textContent = time;
    if (lockTime) lockTime.textContent = time;
    if (lockDate) lockDate.textContent = date;
    if (month) month.textContent = now.toLocaleDateString("en-US", { month:"long" }).toUpperCase();
    if (day) day.textContent = now.getDate();
  }
  updateClock();
  setInterval(updateClock, 1000);
})();
