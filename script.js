const scoreDisplay = document.querySelector("#score");
const clicker = document.querySelector("#clicker");
const menuScreen = document.querySelector("#menuScreen");
const gameScreen = document.querySelector("#gameScreen");
let score = Number(localStorage.getItem("clickerScore")) || 0;
scoreDisplay.textContent = score;
document.querySelector("#playButton").addEventListener("click", () => {
menuScreen.classList.add("hidden");
gameScreen.classList.remove("hidden");
});
document.querySelector("#backButton").addEventListener("click", () => {
gameScreen.classList.add("hidden");
menuScreen.classList.remove("hidden");
});
document.querySelector("#resetButton").addEventListener("click", () => {
score = 0;
scoreDisplay.textContent = score;
localStorage.setItem("clickerScore", score);
});
clicker.addEventListener("click", () => {
score += 1;
scoreDisplay.textContent = score;
localStorage.setItem("clickerScore", score);
clicker.classList.remove("pop");
void clicker.offsetWidth;
clicker.classList.add("pop");
});
