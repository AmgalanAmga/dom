const counter = document.getElementById("counter");
const loadingBar = document.getElementById("loading-bar");
const loadingStatus = document.getElementById("loading-status");

const LOADING_DURATION_MS = 5000;
const statusMessages = ["Preparing your space", "Bringing everything together", "Adding the finishing touches", "All set. Welcome in!"];
let startTime = null;
let previousStage = -1;

const renderProgress = (percentage) => {
  const roundedPercentage = Math.floor(percentage);
  const currentStage = percentage >= 100 ? 3 : percentage >= 80 ? 2 : percentage >= 35 ? 1 : 0;
  counter.textContent = roundedPercentage;
  loadingBar.style.width = `${percentage}%`;

  if (currentStage !== previousStage) {
    loadingStatus.textContent = statusMessages[currentStage];

    previousStage = currentStage;
  }
};

const updateProgress = (timestamp) => {
  if (startTime === null) startTime = timestamp;

  const percentage = Math.min(((timestamp - startTime) / LOADING_DURATION_MS) * 100, 100);
  renderProgress(percentage);

  if (percentage < 100) {
    requestAnimationFrame(updateProgress);
  }
};

requestAnimationFrame(updateProgress);
