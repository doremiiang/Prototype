
document.addEventListener("DOMContentLoaded", () => {
  const phone = document.getElementById("phone");
  const stage = document.getElementById("stage");

  if (!phone || !stage) {
    console.error("Phone stage not found.");
    return;
  }

  /* =========================
     RESPONSIVE PHONE SCALING
  ========================= */

  function fitPhone() {
    const margin = window.innerWidth < 500 ? 16 : 24;

    const scale = Math.min(
      1.15,
      (stage.clientHeight - margin) / 876,
      (stage.clientWidth - margin) / 417
    );

    phone.style.transform =
      `translate(-50%, -50%) scale(${scale})`;
  }

  fitPhone();

  window.addEventListener("resize", fitPhone);

  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", fitPhone);
  }

  /* =========================
     INITIAL PHONE STATE
  ========================= */

  const lockScreen = document.getElementById("lockScreen");
  const passcodeScreen = document.getElementById("passcodeScreen");

  if (lockScreen) {
    lockScreen.style.display = "block";
  }

  if (passcodeScreen) {
    passcodeScreen.classList.remove("active");
  }

  console.log("Ranu's virtual phone is ready.");
});
