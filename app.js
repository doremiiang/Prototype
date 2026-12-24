const stage = document.getElementById("deviceStage");
const modeButtons = document.querySelectorAll(".mode-button");
const backgroundInput = document.getElementById("backgroundColor");
const colorValue = document.getElementById("colorValue");
const resetBackgroundButton = document.getElementById("resetBackground");

const DEFAULT_BACKGROUND = "#202027";

function setDisplayMode(mode) {
  const isFullscreen = mode === "fullscreen";

  stage.classList.toggle("is-fullscreen", isFullscreen);

  modeButtons.forEach((button) => {
    const selected = button.dataset.mode === mode;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setDisplayMode(button.dataset.mode);
  });
});

function setStageBackground(color) {
  document.documentElement.style.setProperty("--stage-background", color);
  colorValue.textContent = color.toUpperCase();
  backgroundInput.value = color;
}

backgroundInput.addEventListener("input", (event) => {
  setStageBackground(event.target.value);
});

resetBackgroundButton.addEventListener("click", () => {
  setStageBackground(DEFAULT_BACKGROUND);
});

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

updateClock();
window.setInterval(updateClock, 1000);

setDisplayMode("framed");
setStageBackground(DEFAULT_BACKGROUND);
