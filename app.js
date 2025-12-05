// Sozlamalar

// DOM elementlari
const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
// const status = document.getElementById("status");

// Holat
let idx = 1; // joriy index
let intervalId = null; // setInterval id

function renderNumber() {
  display.textContent = idx;
}

function start() {
  if (intervalId !== null) return; // allaqachon ishlayotgan bo'lsa, hech narsa qilma
  renderNumber(); // darhol birinchi raqamni ko'rsatish
//   status.textContent = "Holat: ishlayapti";
  intervalId = setInterval(() => {
    idx = (idx + 1)
    renderNumber();
  }, 1000);
}

function pause() {
  if (intervalId === null) return; // allaqachon to'xtagan
  clearInterval(intervalId);
  intervalId = null;
  status.textContent = "Holat: toʻxtagan";
}

// Tugmalar bilan bog'lash
startBtn.addEventListener("click", start);
pauseBtn.addEventListener("click", pause);

