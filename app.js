const DEFAULT_BACKGROUND = "#202027";

const backgroundInput = document.getElementById("backgroundColor");
const colorValue = document.getElementById("colorValue");
const resetBackgroundButton = document.getElementById("resetBackground");
const modeNote = document.getElementById("modeNote");

// BACKGROUND CUSTOMIZATION

function setStageBackground(color) {
  document.documentElement.style.setProperty(
    "--stage-background",
    color
  );

  backgroundInput.value = color;
  colorValue.textContent = color.toUpperCase();
}

// RESPONSIVE DISPLAY LABEL

function updateDisplayLabel() {
  const isMobile = window.matchMedia(
    "(max-width: 767px)"
  ).matches;

  modeNote.textContent = isMobile
    ? "Mobile · full page"
    : "Desktop · framed device";
}

// REAL-TIME CLOCK

function updateClock() {
  const now = new Date();

  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(now);

  const date = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  }).format(now);

  document.getElementById("statusTime").textContent = time;
  document.getElementById("lockTime").textContent = time;
  document.getElementById("lockDate").textContent = date;
}

// EVENT LISTENERS

backgroundInput.addEventListener("input", (event) => {
  setStageBackground(event.target.value);
});

resetBackgroundButton.addEventListener("click", () => {
  setStageBackground(DEFAULT_BACKGROUND);
});

window.addEventListener("resize", updateDisplayLabel);

// INITIALIZATION

setStageBackground(DEFAULT_BACKGROUND);
updateDisplayLabel();
updateClock();

window.setInterval(updateClock, 1000);
