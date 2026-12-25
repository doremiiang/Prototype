(() => {
  const stage = document.getElementById("stage");
  const group = document.getElementById("deviceGroup");
  const phone = document.getElementById("phone");
  const subtitle = document.getElementById("subtitle");

  function fitPhone() {
    if (!stage || !group || !phone || !subtitle) return;
    const viewport = window.visualViewport;
    const width = viewport ? viewport.width : window.innerWidth;
    const height = viewport ? viewport.height : window.innerHeight;
    const safeMargin = width < 500 ? 18 : 28;
    const subtitleHeight = 18;
    const gap = 12;
    const totalDesignHeight = 876 + gap + subtitleHeight;
    const scale = Math.max(0.1, Math.min(
      1.15,
      (height - safeMargin * 2) / totalDesignHeight,
      (width - safeMargin * 2) / 417
    ));
    group.style.setProperty("--device-scale", scale);
  }

  fitPhone();
  window.addEventListener("resize", fitPhone, { passive: true });
  window.addEventListener("orientationchange", () => setTimeout(fitPhone, 100), { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", fitPhone, { passive: true });
    window.visualViewport.addEventListener("scroll", fitPhone, { passive: true });
  }

  const home = document.getElementById("homeScreen");
  if (home) home.hidden = true;
})();
