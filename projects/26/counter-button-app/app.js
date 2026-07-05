const STORAGE_KEY = "simple-counter-value";

const countEl = document.querySelector("#count");
const tapButton = document.querySelector("#tapButton");
const resetButton = document.querySelector("#resetButton");

function readCount() {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  const parsed = Number.parseInt(saved ?? "0", 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

function writeCount(value) {
  window.localStorage.setItem(STORAGE_KEY, String(value));
  countEl.value = String(value);
  countEl.textContent = String(value);
}

tapButton.addEventListener("click", () => {
  writeCount(readCount() + 1);
});

resetButton.addEventListener("click", () => {
  writeCount(0);
});

writeCount(readCount());

if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // The app works without offline caching, so registration failure is non-fatal.
    });
  });
}
