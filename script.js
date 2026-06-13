let targetColor = "";
let score = 0;
let time = 60;
let timer;
let gridSpeed = 3000;
let gridTimer;
let highScore = localStorage.getItem("highScore") || 0;

let colors = [
    "red",
    "orange",
    "blue",
    "green",
    "black",
    "grey",
    "hotpink",
    "purple",
    "white",
    "yellow",
    "lightgreen",
    "maroon",
    "khaki",
    "brown",
    "navy",
    "indigo"
];

const grid = document.getElementById("grid");
const targetColorDisplay = document.getElementById("target-color");
const timeDisplay = document.getElementById("time");
const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("high-score");

highScoreDisplay.textContent = highScore;
const targetBox = document.getElementById("target-box");

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    return arr;
}

function createGrid() {
    grid.innerHTML = "";

    let shuffledColors = shuffleArray([...colors]);

    targetColor =
        shuffledColors[Math.floor(Math.random() * shuffledColors.length)];

    targetColorDisplay.textContent = targetColor;
    targetBox.style.backgroundColor = targetColor;

    shuffledColors.forEach((color) => {
        const box = document.createElement("div");

        box.className = "color-box";
        box.style.backgroundColor = color;

        box.addEventListener("click", () => {
            handleClick(color);
        });

        grid.appendChild(box);
    });
}

function handleClick(clickedColor) {
    if (clickedColor === targetColor) {
        score++;
        scoreDisplay.textContent = score;
        updateLevel();
         scoreDisplay.classList.add("score-pop");

    setTimeout(() => {
        scoreDisplay.classList.remove("score-pop");
    }, 300);
 if (score > highScore) {
        highScore = score;
        highScoreDisplay.textContent = highScore;

        localStorage.setItem("highScore", highScore);
    }
        createGrid();
    }
}

function startGame() {
    score = 0;
    time = 60;
    gridSpeed = 4000;

timeDisplay.classList.remove("warning");
    scoreDisplay.textContent = score;
    timeDisplay.textContent = time;

    createGrid();
clearInterval(gridTimer);

gridTimer = setInterval(() => {
    createGrid();
}, gridSpeed);
    clearInterval(timer);

    timer = setInterval(() => {
        time--;

        timeDisplay.textContent = time;
        if(time <= 10){
    timeDisplay.classList.add("warning");
}

        if (time <= 0) {
            clearInterval(timer);
clearInterval(gridTimer);
            alert("TIME KHATAM HO GAYA ! Your Final Score: " + score);

            grid.innerHTML = "";
        }
    }, 2000);
}

let darkButton = document.getElementById("dark");
let lightButton = document.getElementById("light");

lightButton.addEventListener("click", lightMode);
darkButton.addEventListener("click", darkMode);

function lightMode() {
    document.body.style.backgroundColor = "#f0f0f0";

    let gc = document.querySelector(".game-container");

    gc.style.backgroundColor = "white";
    gc.style.color = "black";

    document.getElementById("mode").style.boxShadow =
        "5px 5px 5px black";
}

function darkMode() {
    document.body.style.backgroundColor = "#333333";

    let gc = document.querySelector(".game-container");

    gc.style.backgroundColor = "black";
    gc.style.color = "white";

    document.getElementById("mode").style.boxShadow =
        "5px 5px 5px white";
}

function resetGame(){

    clearInterval(timer);

    score = 0;
    time = 60;

    scoreDisplay.textContent = score;
    timeDisplay.textContent = time;

    timeDisplay.classList.remove("warning");

    createGrid();

    timer = setInterval(() => {

        time--;
        timeDisplay.textContent = time;

        if(time <= 10){
            timeDisplay.classList.add("warning");
        }

        if(time <= 0){

            clearInterval(timer);

            gameOverSound.play();

            alert("Time Over! Your Final Score: " + score);

            grid.innerHTML = "";
        }

    },1000);
}
function updateLevel(){

    if(score >= 10){

        gridSpeed = 2500;

    }else{

        gridSpeed = 4000;
    }

    clearInterval(gridTimer);

    gridTimer = setInterval(() => {
        createGrid();
    }, gridSpeed);
}
