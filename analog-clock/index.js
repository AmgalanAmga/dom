const markers = document.getElementById("markers");
const numbers = document.getElementById("numbers");

const hourHand = document.getElementById("hour-hand");
const minuteHand = document.getElementById("minute-hand");
const secondHand = document.getElementById("second-hand");

for (let index = 0; index < 60; index++) {
  const marker = document.createElement("div");
  marker.className = "absolute inset-0";
  marker.style.transform = `rotate(${index * 6}deg)`;

  const tick = document.createElement("span");
  const typeType = index % 5 === 0 ? "w-0.5 h-3 rounded-full bg-[#657666]" : "h-1.5 w-px bg-[#c9cec1]";
  tick.className = `absolute left-1/2 top-3 -translate-x-1/2 ${typeType}`;

  marker.appendChild(tick);
  markers.appendChild(marker);
}

for (let hour = 1; hour <= 12; hour++) {
  const number = document.createElement("span");
  const angle = (hour * Math.PI) / 6;
  number.textContent = hour;
  number.className = "absolute -translate-x-1/2 -translate-y-1/2";

  number.style.left = `${50 + 38 * Math.sin(angle)}%`;
  number.style.top = `${50 - 38 * Math.cos(angle)}%`;

  numbers.appendChild(number);
}

const updateClock = () => {
  const now = new Date();
  const ms = now.getMilliseconds();
  const seconds = now.getSeconds() + ms / 1000;
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  hourHand.style.transform = `rotate(${hours * 30}deg)`;
  minuteHand.style.transform = `rotate(${minutes * 6}deg)`;
  secondHand.style.transform = `rotate(${seconds * 6}deg)`;

  requestAnimationFrame(updateClock);
};

updateClock();
