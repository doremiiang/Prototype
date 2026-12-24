
const PASSCODE = "1201";

const phone = document.getElementById("phone");
const screen = document.getElementById("screen");
const wallpaper = document.getElementById("wallpaper");

const lockscreen = document.getElementById("lockscreen");
const passcodeScreen = document.getElementById("passcode");
const homescreen = document.getElementById("homescreen");
const appView = document.getElementById("app-view");

const statusTime = document.getElementById("status-time");
const lockTime = document.getElementById("lock-time");
const lockDate = document.getElementById("lock-date");
const homeDate = document.getElementById("home-date");
const homeGreeting = document.getElementById("home-greeting");

const passDots = document.querySelectorAll("#pass-dots span");
const passError = document.getElementById("pass-error");

const homebar = document.getElementById("homebar");

let enteredCode = "";
let currentScreen = "lock";
let previousScreen = "home";

/* --------------------------------
   DEVICE SCALING
-------------------------------- */

function fitDevice() {
  const isMobile = window.innerWidth <= 600;

  if (isMobile) {
    phone.style.transform = "none";
    return;
  }

  const availableWidth = window.innerWidth - 24;
  const availableHeight = window.innerHeight - 24;

  const scale = Math.min(
    1.15,
    availableWidth / 417,
    availableHeight / 876
  );

  phone.style.transform =
    `translate(-50%, -50%) scale(${scale})`;
}

window.addEventListener("resize", fitDevice);

if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", fitDevice);
}

fitDevice();

/* --------------------------------
   REAL-TIME CLOCK
-------------------------------- */

function updateClock() {
  const now = new Date();

  const time = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });

  const date = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  });

  statusTime.textContent = time;
  lockTime.textContent = time;
  lockDate.textContent = date;
  homeDate.textContent = date;

  const hour = now.getHours();

  if (hour >= 5 && hour < 12) {
    homeGreeting.textContent = "Good morning";
  } else if (hour >= 12 && hour < 18) {
    homeGreeting.textContent = "Good afternoon";
  } else {
    homeGreeting.textContent = "Good evening";
  }
}

updateClock();
setInterval(updateClock, 1000);

/* --------------------------------
   SCREEN NAVIGATION
-------------------------------- */

function showScreen(name) {
  lockscreen.classList.add("hidden");
  passcodeScreen.classList.add("hidden");
  homescreen.classList.add("hidden");
  appView.classList.add("hidden");

  if (name === "lock") {
    lockscreen.classList.remove("hidden");
    wallpaper.classList.remove("home-wallpaper");
    currentScreen = "lock";
  }

  if (name === "passcode") {
    passcodeScreen.classList.remove("hidden");
    currentScreen = "passcode";
  }

  if (name === "home") {
    homescreen.classList.remove("hidden");
    wallpaper.classList.add("home-wallpaper");
    currentScreen = "home";
  }

  if (name === "app") {
    appView.classList.remove("hidden");
    currentScreen = "app";
  }

  updateHomebar();
}

function updateHomebar() {
  if (currentScreen === "app") {
    homebar.classList.add("dark");
  } else {
    homebar.classList.remove("dark");
  }
}

/* --------------------------------
   LOCKSCREEN
-------------------------------- */

document
  .getElementById("unlock-button")
  .addEventListener("click", () => {
    enteredCode = "";
    updatePassDots();
    passError.textContent = "";
    showScreen("passcode");
  });

/* --------------------------------
   PASSCODE
-------------------------------- */

function updatePassDots() {
  passDots.forEach((dot, index) => {
    dot.classList.toggle("filled", index < enteredCode.length);
  });
}

function enterNumber(number) {
  if (enteredCode.length >= 4) return;

  enteredCode += number;
  updatePassDots();

  if (enteredCode.length === 4) {
    setTimeout(checkPasscode, 180);
  }
}

function deleteNumber() {
  enteredCode = enteredCode.slice(0, -1);
  updatePassDots();
  passError.textContent = "";
}

function checkPasscode() {
  if (enteredCode === PASSCODE) {
    passError.textContent = "";
    showScreen("home");

    try {
      localStorage.setItem("virtual-phone-unlocked", "true");
    } catch (error) {
      console.warn("Local storage unavailable.");
    }
  } else {
    passError.textContent = "Incorrect passcode. Try again.";
    enteredCode = "";

    setTimeout(updatePassDots, 250);
  }
}

document.querySelectorAll("[data-number]").forEach(button => {
  button.addEventListener("click", () => {
    enterNumber(button.dataset.number);
  });
});

document
  .getElementById("delete-number")
  .addEventListener("click", deleteNumber);

document
  .getElementById("pass-back")
  .addEventListener("click", () => {
    enteredCode = "";
    updatePassDots();
    passError.textContent = "";
    showScreen("lock");
  });

/* --------------------------------
   APP OPENING
-------------------------------- */

const appNames = {
  messages: "Messages",
  photos: "Photos",
  camera: "Camera",
  notes: "Notes",
  instagram: "Instagram",
  x: "X",
  music: "Music",
  settings: "Settings",
  phone: "Phone",
  mail: "Mail",
  browser: "Safari"
};

const appDescriptions = {
  messages: "Your conversations will appear here.",
  photos: "Your photo library will appear here.",
  camera: "Camera interface will be added in a later milestone.",
  notes: "Your notes will appear here.",
  instagram: "Instagram interface will be added in a later milestone.",
  x: "Your timeline will appear here.",
  music: "Your music library will appear here.",
  settings: "Device settings will appear here.",
  phone: "Your recent calls will appear here.",
  mail: "Your inbox will appear here.",
  browser: "Your browser will appear here."
};

function openApp(app) {
  previousScreen = "home";

  document.getElementById("app-title").textContent =
    appNames[app] || "App";

  document.getElementById("app-message").textContent =
    appDescriptions[app] || "This app is under construction.";

  showScreen("app");
}

document.querySelectorAll("[data-app]").forEach(button => {
  button.addEventListener("click", () => {
    openApp(button.dataset.app);
  });
});

/* --------------------------------
   HOME BUTTON / BACK
-------------------------------- */

function goHome() {
  if (currentScreen === "app") {
    showScreen("home");
  } else if (currentScreen === "passcode") {
    showScreen("lock");
  }
}

homebar.addEventListener("click", goHome);

document
  .getElementById("app-back")
  .addEventListener("click", goHome);

/* --------------------------------
   SHORTCUTS
-------------------------------- */

document
  .getElementById("flashlight")
  .addEventListener("click", () => {
    // Placeholder untuk fitur flashlight.
  });

document
  .getElementById("camera")
  .addEventListener("click", () => {
    openApp("camera");
  });

/* --------------------------------
   INITIAL STATE
-------------------------------- */

showScreen("lock");
