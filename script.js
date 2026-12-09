const scoreDisplay = document.querySelector("#score");
const previewScore = document.querySelector("#previewScore");
const clicker = document.querySelector("#clicker");
const menuScreen = document.querySelector("#menuScreen");
const gameScreen = document.querySelector("#gameScreen");
const gameNameInput = document.querySelector("#gameName");
const previewTitle = document.querySelector("#previewTitle");
const gameTitle = document.querySelector("#gameTitle");
let score = Number(localStorage.getItem("clickerScore")) || 0;
scoreDisplay.textContent = score;
previewScore.textContent = score;
gameNameInput.addEventListener("input", () => {
const name = gameNameInput.value.trim() || "Кликер";
previewTitle.textContent = name;
gameTitle.textContent = name;
});
document.querySelectorAll(".color-choice").forEach((choice) => {
choice.addEventListener("click", () => {
document.querySelector(".color-choice.selected")?.classList.remove("selected");
choice.classList.add("selected");
document.body.dataset.color = choice.dataset.color;
});
});
document.querySelector("#playButton").addEventListener("click", () => {
gameTitle.textContent = gameNameInput.value.trim() || "Кликер";
menuScreen.classList.add("hidden");
gameScreen.classList.remove("hidden");
window.scrollTo({ top: 0, behavior: "smooth" });
});
document.querySelector("#backButton").addEventListener("click", () => {
gameScreen.classList.add("hidden");
menuScreen.classList.remove("hidden");
window.scrollTo({ top: 0, behavior: "smooth" });
});
document.querySelector("#resetButton").addEventListener("click", () => {
score = 0;
scoreDisplay.textContent = score;
previewScore.textContent = score;
localStorage.setItem("clickerScore", "0");
});
clicker.addEventListener("click", () => {
score += 1;
scoreDisplay.textContent = score;
previewScore.textContent = score;
localStorage.setItem("clickerScore", String(score));
clicker.classList.remove("pop");
void clicker.offsetWidth;
clicker.classList.add("pop");
});
