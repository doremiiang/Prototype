
function updateClock() {
  const now = new Date();

  const time = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit"
  });

  const date = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  });

  document.getElementById("lockTime").textContent = time;
  document.getElementById("statusTime").textContent = time;

  document.getElementById("lockDate").textContent = date;
}

updateClock();
setInterval(updateClock, 1000);
