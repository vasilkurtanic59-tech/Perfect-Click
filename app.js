let score = localStorage.getItem("score") || 0;
score = parseInt(score);

const scoreEl = document.getElementById("score");
const btn = document.getElementById("clickBtn");

scoreEl.textContent = score;

btn.onclick = () => {
  score++;
  scoreEl.textContent = score;
  localStorage.setItem("score", score);
};

// PWA
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}