const scoreDisplay = document.querySelector("#score");
const clicker = document.querySelector("#clicker");
let score = Number(localStorage.getItem("clickerScore")) || 0;
scoreDisplay.textContent = score;
clicker.addEventListener("click", () => {
score += 1;
scoreDisplay.textContent = score;
localStorage.setItem("clickerScore", score);
clicker.classList.remove("pop");
void clicker.offsetWidth;
clicker.classList.add("pop");
});
