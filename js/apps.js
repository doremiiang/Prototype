// Buka dan tutup aplikasi
(() => {
  const screen = document.querySelector(".phone-screen");
  const home = document.getElementById("homeScreen");
  const win = document.getElementById("appWindow");
  const title = document.getElementById("appTitle");
  const bar = document.getElementById("homeBar");
  let startY = null;
  let timer = null;

  function openApp(button) {
    clearTimeout(timer);
    // animasi muncul dari posisi ikon yang ditekan
    const s = screen.getBoundingClientRect();
    const b = button.getBoundingClientRect();
    const x = ((b.left + b.width / 2 - s.left) / s.width) * 100;
    const y = ((b.top + b.height / 2 - s.top) / s.height) * 100;
    win.style.transformOrigin = x + "% " + y + "%";
    title.textContent = button.dataset.name;
    win.classList.remove("closing");
    win.hidden = false;
    win.dataset.app = button.dataset.app;
    document.dispatchEvent(new Event("app:open"));
    screen.classList.add("app-open");
  }

  function closeApp() {
    if (win.hidden || win.classList.contains("closing")) return;
    win.classList.add("closing");
    screen.classList.remove("app-open");
    timer = setTimeout(() => {
      win.hidden = true;
      win.classList.remove("closing");
    }, 220);
  }

  home.querySelectorAll("[data-app]").forEach(button => {
    button.addEventListener("click", () => openApp(button));
  });

  // tutup: ketuk atau geser garis bawah ke atas
  bar.addEventListener("click", closeApp);
  bar.addEventListener("pointerdown", event => {
    startY = event.clientY;
    bar.setPointerCapture(event.pointerId);
  });
  bar.addEventListener("pointerup", event => {
    if (startY !== null && startY - event.clientY > 20) closeApp();
    startY = null;
  });

  // ikon Calendar mengikuti tanggal hari ini
  const today = now();
  document.getElementById("iconDay").textContent = today.getDate();
  document.getElementById("iconWeekday").textContent =
    today.toLocaleDateString("id-ID", { weekday: "short" }).toUpperCase();
})();
