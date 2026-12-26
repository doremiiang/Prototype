(() => {
  const stage = document.getElementById("stage");
  const group = document.getElementById("deviceGroup");
  const phone = document.getElementById("phone");

  // di layar HP asli pemain boleh memilih mode penuh (tanpa frame)
  const canFull = () => Math.min(innerWidth, innerHeight) < 600;
  const wantsFull = () => { try { return localStorage.getItem("ranu:full") === "1"; } catch (e) { return false; } };

  function fitPhone() {
    if (!stage || !group || !phone) return;
    const w = stage.clientWidth, h = stage.clientHeight;
    const full = canFull() && wantsFull();
    const root = document.documentElement;
    root.classList.toggle("full", full);
    let scale;
    if (full) {
      // minimal 371 x 820 titik desain supaya Home Screen tidak bertumpuk
      scale = Math.min(w / 371, h / 820);
      root.style.setProperty("--full-w", `${w / scale}px`);
      root.style.setProperty("--full-h", `${h / scale}px`);
    } else {
      const m = innerWidth < 500 ? 16 : 24;
      scale = Math.max(0.1, Math.min(1.15, (h - m) / 876, (w - m) / 417));
    }
    group.style.setProperty("--device-scale", scale);
  }

  fitPhone();
  window.addEventListener("resize", fitPhone, { passive: true });

  // sakelar di Pengaturan
  document.addEventListener("app:open", () => setTimeout(() => {
    const win = document.getElementById("appWindow");
    const body = win.dataset.app === "settings" && canFull() && win.querySelector(".kw .body");
    if (!body || body.querySelector("[data-full]")) return;
    body.insertAdjacentHTML("beforeend", `<div class="list"><button class="row" data-full role="switch" aria-checked="${wantsFull()}"><span class="rt">Layar Penuh</span><i class="sw ${wantsFull() ? "on" : ""}"></i></button></div>`);
    body.querySelector("[data-full]").onclick = e => {
      const on = !wantsFull();
      try { localStorage.setItem("ranu:full", on ? "1" : "0"); } catch (err) {}
      e.currentTarget.setAttribute("aria-checked", on);
      e.currentTarget.querySelector(".sw").classList.toggle("on", on);
      fitPhone();
    };
  }));

  const home = document.getElementById("homeScreen");
  if (home) home.hidden = true;
})();
