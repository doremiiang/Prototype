
const lockScreen = document.getElementById("lockScreen");
const passcodeScreen = document.getElementById("passcodeScreen");
const unlockArea = document.getElementById("unlockArea");

const passcodeDots = document.querySelectorAll("#passcodeDots span");
const keypadButtons = document.querySelectorAll("[data-number]");
const deleteButton = document.getElementById("deletePasscode");
const passcodeError = document.getElementById("passcodeError");
const subtitle = document.getElementById("subtitle");

const correctPasscode = "0670";

let enteredPasscode = "";
let startY = 0;
let isDragging = false;

/* =========================
   OPEN PASSCODE
========================= */

function openPasscode() {
  if (passcodeScreen.classList.contains("active")) return;

  passcodeScreen.classList.add("active");
  subtitle.textContent = "Password: 0670";

  enteredPasscode = "";
  updateDots();
}

/* =========================
   SWIPE UP
========================= */

unlockArea.addEventListener("touchstart", (event) => {
  startY = event.touches[0].clientY;
  isDragging = true;
}, { passive: true });

unlockArea.addEventListener("touchend", (event) => {
  if (!isDragging) return;

  const endY = event.changedTouches[0].clientY;
  const distance = startY - endY;

  if (distance > 35) {
    openPasscode();
  }

  isDragging = false;
});

/* Mouse support for desktop */

unlockArea.addEventListener("mousedown", (event) => {
  startY = event.clientY;
  isDragging = true;
});

unlockArea.addEventListener("mouseup", (event) => {
  if (!isDragging) return;

  const distance = startY - event.clientY;

  if (distance > 35) {
    openPasscode();
  }

  isDragging = false;
});

/* =========================
   PASSCODE DOTS
========================= */

function updateDots() {
  passcodeDots.forEach((dot, index) => {
    dot.classList.toggle(
      "filled",
      index < enteredPasscode.length
    );
  });
}

/* =========================
   NUMBER INPUT
========================= */

function enterNumber(number) {
  if (!passcodeScreen.classList.contains("active")) return;
  if (enteredPasscode.length >= 4) return;

  enteredPasscode += number;
  updateDots();

  if (enteredPasscode.length === 4) {
    setTimeout(checkPasscode, 250);
  }
}

keypadButtons.forEach((button) => {
  button.addEventListener("click", () => {
    enterNumber(button.dataset.number);
  });
});

/* =========================
   DELETE INPUT
========================= */

deleteButton.addEventListener("click", () => {
  enteredPasscode = enteredPasscode.slice(0, -1);

  passcodeError.textContent = "";
  updateDots();
});

/* =========================
   CHECK PASSCODE
========================= */

function checkPasscode() {
  if (enteredPasscode === correctPasscode) {
    unlockPhone();
    return;
  }

  passcodeError.textContent = "Incorrect Passcode";

  setTimeout(() => {
    enteredPasscode = "";
    updateDots();
    passcodeError.textContent = "";
  }, 700);
}

/* =========================
   UNLOCK PHONE
========================= */


function unlockPhone() {
  const homeScreen = document.getElementById("homeScreen");

  if (!homeScreen) {
    console.error("Home Screen element not found.");
    return;
  }

  // Tampilkan Home Screen
  homeScreen.hidden = false;
  homeScreen.style.display = "block";

  requestAnimationFrame(() => {
    homeScreen.classList.add("visible");
  });

  // Hilangkan Passcode dan Lock Screen
  passcodeScreen.classList.remove("active");
  lockScreen.classList.add("unlocked");

  subtitle.textContent = "Welcome back, Ranu.";

  setTimeout(() => {
    lockScreen.style.display = "none";
    passcodeScreen.style.display = "none";
  }, 600);
}
