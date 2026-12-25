
const lockScreen = document.getElementById("lockScreen");
const passcodeScreen = document.getElementById("passcodeScreen");
const unlockArea = document.getElementById("unlockArea");
const subtitle = document.getElementById("subtitle");

const dots = document.querySelectorAll("#passcodeDots span");
const numberButtons = document.querySelectorAll("[data-number]");
const deleteButton = document.getElementById("deletePasscode");
const errorText = document.getElementById("passcodeError");

let passcode = "";
const correctPasscode = "0670";

let startY = 0;

function openPasscode() {
  lockScreen.classList.add("unlocked");
  passcodeScreen.classList.add("active");

  subtitle.textContent = "Password: 0670";
}

function updateDots() {
  dots.forEach((dot, index) => {
    dot.classList.toggle("filled", index < passcode.length);
  });
}

function resetPasscode() {
  passcode = "";
  updateDots();
}

function enterNumber(number) {
  if (passcode.length >= 6) return;

  passcode += number;
  updateDots();

  if (passcode.length === 4) {
    if (passcode === correctPasscode) {
      setTimeout(() => {
        subtitle.textContent = "Welcome back, Ranu.";

        // Home Screen akan ditambahkan pada tahap berikutnya.
        errorText.textContent = "Passcode correct.";
      }, 300);
    } else {
      errorText.textContent = "Incorrect passcode";

      setTimeout(() => {
        resetPasscode();
        errorText.textContent = "";
      }, 700);
    }
  }
}

unlockArea.addEventListener("touchstart", (event) => {
  startY = event.touches[0].clientY;
}, { passive: true });

unlockArea.addEventListener("touchend", (event) => {
  const endY = event.changedTouches[0].clientY;

  if (startY - endY > 35) {
    openPasscode();
  }
}, { passive: true });

unlockArea.addEventListener("mousedown", (event) => {
  startY = event.clientY;
});

unlockArea.addEventListener("mouseup", (event) => {
  if (startY - event.clientY > 35) {
    openPasscode();
  }
});

numberButtons.forEach((button) => {
  button.addEventListener("click", () => {
    enterNumber(button.dataset.number);
  });
});

deleteButton.addEventListener("click", () => {
  passcode = passcode.slice(0, -1);
  updateDots();
  errorText.textContent = "";
});
