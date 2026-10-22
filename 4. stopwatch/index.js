const timer = document.querySelector("#timer");
const hoursDisplay = document.querySelector("#hours");
const minutesDisplay = document.querySelector("#minutes");
const secondsDisplay = document.querySelector("#seconds");
const stopButton = document.querySelector("#stop");
const statusEl = document.querySelector("#status");
const startButton = document.querySelector("#start");
const resetButton = document.querySelector("#reset");

let elapsed = 0;
let startedAt = 0;
let running = false;
let frameId;

const formatTime = (milliseconds) => {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600)
    .toString()
    .padStart(2, "0");
  const minutes = Math.floor((totalSeconds % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");

  return `${hours}:${minutes}:${seconds}`;
};

const renderTime = (milliseconds) => {
  const [hours, minutes, seconds] = formatTime(milliseconds).split(":");
  hoursDisplay.textContent = hours;
  minutesDisplay.textContent = minutes;
  secondsDisplay.textContent = seconds;
  timer.setAttribute("aria-label", `${Number(hours)} hours, ${Number(minutes)} minutes, ${Number(seconds)} seconds`);
};

const tick = () => {
  if (!running) return;
  renderTime(elapsed + performance.now() - startedAt);
  frameId = requestAnimationFrame(tick);
};

const startTimer = () => {
  if (running) return;
  startedAt = performance.now();
  running = true;
  startButton.disabled = true;
  stopButton.disabled = false;
  resetButton.disabled = false;
  statusEl.textContent = "Running";
  tick();
};

const stopTimer = () => {
  if (!running) return;
  elapsed += performance.now() - startedAt;
  running = false;
  cancelAnimationFrame(frameId);
  renderTime(elapsed);
  stopButton.disabled = true;
  startButton.disabled = false;
  startButton.textContent = "Resume";
  statusEl.textContent = "Paused";
  startButton.focus();
};

const resetTimer = () => {
  running = false;
  cancelAnimationFrame(frameId);
  elapsed = 0;
  renderTime(0);
  stopButton.disabled = true;
  resetButton.disabled = true;
  startButton.disabled = false;
  startButton.textContent = "Start";
  statusEl.textContent = "Ready";
  startButton.focus();
};

startButton.addEventListener("click", startTimer);
stopButton.addEventListener("click", stopTimer);
resetButton.addEventListener("click", resetTimer);
