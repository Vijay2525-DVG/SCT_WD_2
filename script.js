let startTime, updatedTime, difference = 0;
let timerInterval;
let running = false;
const display = document.getElementById("display");
const laps = document.getElementById("laps");

document.getElementById("startStop").addEventListener("click", function () {
  if (!running) {
    startTime = new Date().getTime() - difference;
    timerInterval = setInterval(runTimer, 1000);
    running = true;
    this.textContent = "Pause";
    this.style.background = "#ffaa00";
  } else {
    clearInterval(timerInterval);
    running = false;
    this.textContent = "Start";
    this.style.background = "#00ffcc";
  }
});

document.getElementById("reset").addEventListener("click", function () {
  clearInterval(timerInterval);
  difference = 0;
  running = false;
  display.textContent = "00:00:00";
  document.getElementById("startStop").textContent = "Start";
  laps.innerHTML = "";
  document.getElementById("startStop").style.background = "#00ffcc";
});

document.getElementById("lap").addEventListener("click", function () {
  if (running) {
    const li = document.createElement("li");
    li.textContent = display.textContent;
    laps.appendChild(li);
  }
});

function runTimer() {
  updatedTime = new Date().getTime() - startTime;
  difference = updatedTime;

  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  display.textContent =
    (hours < 10 ? "0" + hours : hours) + ":" +
    (minutes < 10 ? "0" + minutes : minutes) + ":" +
    (seconds < 10 ? "0" + seconds : seconds);
}
