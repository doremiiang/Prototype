(() => {
  const lockScreen = document.getElementById("lockScreen");
  const passcodeScreen = document.getElementById("passcodeScreen");
  const homeScreen = document.getElementById("homeScreen");
  const dots = [...document.querySelectorAll("#passcodeDots span")];
  const numberButtons = document.querySelectorAll("[data-number]");
  const deleteButton = document.getElementById("deletePasscode");
  const error = document.getElementById("passcodeError");
  const correctPasscode = "0670";
  let entered = "";
  let startY = null;

  function updateDots() {
    dots.forEach((dot, index) => dot.classList.toggle("filled", index < entered.length));
  }
  function openPasscode() {
    if (!passcodeScreen || passcodeScreen.classList.contains("active")) return;
    passcodeScreen.classList.add("active");
    entered = "";
    error.textContent = "";
    updateDots();
  }
  function unlockPhone() {
    if (!homeScreen) {
      console.error("Home Screen element not found.");
      return;
    }
    homeScreen.hidden = false;
    homeScreen.style.display = "block";
    passcodeScreen.classList.remove("active");
    lockScreen.classList.add("unlocked");
    window.setTimeout(() => {
      lockScreen.style.display = "none";
      passcodeScreen.style.display = "none";
    }, 560);
  }
  function checkPasscode() {
    if (entered === correctPasscode) {
      unlockPhone();
    } else {
      error.textContent = "Incorrect Passcode";
      window.setTimeout(() => {
        entered = "";
        updateDots();
        error.textContent = "";
      }, 450);
    }
  }
  function addDigit(digit) {
    if (!passcodeScreen.classList.contains("active") || entered.length >= 4) return;
    entered += digit;
    updateDots();
    if (entered.length === 4) window.setTimeout(checkPasscode, 120);
  }

  // swipe ke atas bisa dari mana saja di Lock Screen
  lockScreen.addEventListener("pointerdown", event => { startY = event.clientY; });
  lockScreen.addEventListener("pointerup", event => {
    const d = startY - event.clientY;
    lockScreen.style.transform = "";
    if (startY !== null && (d > 30 || (Math.abs(d) < 8 && !event.target.closest("button, .notification")))) openPasscode();
    startY = null;
  });
  lockScreen.addEventListener("pointercancel", () => { startY = null; });

  // layar mengikuti jari
  lockScreen.addEventListener("pointermove", event => {
    if (startY !== null) lockScreen.style.transform = `translateY(${Math.min(0, event.clientY - startY) / 2}px)`;
  });
  document.getElementById("cancelPasscode").onclick = () => passcodeScreen.classList.remove("active");
  document.querySelector('[aria-label="Flashlight"]').onclick = e => e.currentTarget.classList.toggle("on");

  // tombol langsung merespons saat disentuh, tidak menunggu "click"
  function bindKey(button, action) {
    const release = () => button.classList.remove("pressed");
    button.addEventListener("pointerdown", event => {
      event.preventDefault();
      button.classList.add("pressed");
      action();
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach(type => button.addEventListener(type, release));
    // untuk keyboard (Enter / spasi)
    button.addEventListener("click", event => { if (event.detail === 0) action(); });
  }
  numberButtons.forEach(button => bindKey(button, () => addDigit(button.dataset.number)));
  bindKey(deleteButton, () => {
    if (entered.length >= 4) return;
    entered = entered.slice(0, -1);
    error.textContent = "";
    updateDots();
  });
})();
