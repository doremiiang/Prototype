(() => {
  const lockScreen = document.getElementById("lockScreen");
  const passcodeScreen = document.getElementById("passcodeScreen");
  const unlockArea = document.getElementById("unlockArea");
  const homeScreen = document.getElementById("homeScreen");
  const dots = [...document.querySelectorAll("#passcodeDots span")];
  const numberButtons = document.querySelectorAll("[data-number]");
  const deleteButton = document.getElementById("deletePasscode");
  const error = document.getElementById("passcodeError");
  const subtitle = document.getElementById("subtitle");
  const correctPasscode = "0670";
  let entered = "";
  let startY = null;

  function updateDots() {
    dots.forEach((dot, index) => dot.classList.toggle("filled", index < entered.length));
  }
  function openPasscode() {
    if (!passcodeScreen || passcodeScreen.classList.contains("active")) return;
    passcodeScreen.classList.add("active");
    subtitle.textContent = "Password: 0670";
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
    subtitle.textContent = "Welcome back, Ranu.";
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
      }, 700);
    }
  }
  function addDigit(digit) {
    if (!passcodeScreen.classList.contains("active") || entered.length >= 4) return;
    entered += digit;
    updateDots();
    if (entered.length === 4) window.setTimeout(checkPasscode, 220);
  }

  unlockArea.addEventListener("touchstart", event => {
    startY = event.touches[0].clientY;
  }, { passive:true });
  unlockArea.addEventListener("touchend", event => {
    if (startY === null) return;
    const distance = startY - event.changedTouches[0].clientY;
    if (distance > 25) openPasscode();
    startY = null;
  }, { passive:true });
  unlockArea.addEventListener("pointerdown", event => { startY = event.clientY; });
  unlockArea.addEventListener("pointerup", event => {
    if (startY === null) return;
    if (startY - event.clientY > 25) openPasscode();
    startY = null;
  });
  numberButtons.forEach(button => button.addEventListener("click", () => addDigit(button.dataset.number)));
  deleteButton.addEventListener("click", () => {
    entered = entered.slice(0, -1);
    error.textContent = "";
    updateDots();
  });
})();
