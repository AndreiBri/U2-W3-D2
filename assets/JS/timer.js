const KEY = "startTime";
const counterEl = document.getElementById("counter");

function init() {
  let startTime = sessionStorage.getItem(KEY);

  if (!startTime) {
    startTime = Date.now();
    sessionStorage.setItem(KEY, startTime);
  }

  update(startTime);

  setInterval(() => update(startTime), 1000);
}

function update(startTime) {
  const now = Date.now();
  const diffSec = Math.floor((now - startTime) / 1000);
  counterEl.textContent = diffSec;
}

init();
