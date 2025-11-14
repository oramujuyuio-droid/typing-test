// Words With Difficulty
const words = [
  { text: "Hello", level: "Easy" },
  { text: "Programming", level: "Hard" },
  { text: "Code", level: "Easy" },
  { text: "Javascript", level: "Hard" },
  { text: "Town", level: "Easy" },
  { text: "Country", level: "Normal" },
  { text: "Testing", level: "Normal" },
];

// Level Times
const levelSeconds = {
  Easy: 8,
  Normal: 5,
  Hard: 3
};

// Selectors
let lvlSpan = document.querySelector(".lvl");
let secSpan = document.querySelector(".seconds");
let input = document.querySelector(".input");
let theWord = document.querySelector(".the-word");
let upcoming = document.querySelector(".upcoming-words");
let startBtn = document.querySelector(".start");
let levelSelect = document.querySelector(".level-select");

let scoreGot = document.querySelector(".got");
let scoreTotal = document.querySelector(".total");
let timeSpan = document.querySelector(".time span");

let playerXP = document.querySelector(".player-xp");
let playerLevel = document.querySelector(".player-level");
let lastResult = document.querySelector(".last-result");

scoreTotal.innerHTML = words.length;

// Load Last Score
if (localStorage.getItem("typing-score")) {
  lastResult.innerHTML = localStorage.getItem("typing-score");
}

// Mode toggle
document.querySelector(".toggle-mode").onclick = () => {
  document.body.classList.toggle("dark");
};

// Start Game
startBtn.onclick = () => {
  startBtn.remove();
  input.focus();
  genWord();
};

// Generate A Word
function genWord() {
  let obj = words[Math.floor(Math.random() * words.length)];
  words.splice(words.indexOf(obj), 1);

  theWord.classList.add("animate");
  setTimeout(() => theWord.classList.remove("animate"), 400);

  theWord.innerHTML = obj.text;
  lvlSpan.innerHTML = obj.level;
  secSpan.innerHTML = levelSeconds[obj.level];

  upcoming.innerHTML = "";
  words.forEach(w => {
    let d = document.createElement("div");
    d.innerHTML = w.text;
    upcoming.append(d);
  });

  startPlay(obj.level);
}

// Game Logic
function startPlay(levelName) {
  timeSpan.innerHTML = levelSeconds[levelName];

  let timer = setInterval(() => {
    timeSpan.innerHTML--;

    if (timeSpan.innerHTML == "0") {
      clearInterval(timer);

      if (input.value.toLowerCase() === theWord.innerHTML.toLowerCase()) {
        input.value = "";
        scoreGot.innerHTML++;
        addXP(10); // XP System

        if (words.length > 0) genWord();
        else finishGame("good");
      } else finishGame("bad");
    }
  }, 1000);
}

// XP + Level Up
let xp = 0;
let level = 1;

function addXP(amount) {
  xp += amount;
  if (xp >= 50) {
    xp = 0;
    level++;
  }
  playerXP.innerHTML = xp;
  playerLevel.innerHTML = level;
}

// Finish Game
function finishGame(type) {
  let msg = document.querySelector(".finish");

  if (type === "good") {
    msg.innerHTML = `<span class="good">🎉 YOU WIN!</span>`;
  } else {
    msg.innerHTML = `<span class="bad">💀 GAME OVER</span>`;
  }

  localStorage.setItem("typing-score", scoreGot.innerHTML + " / " + scoreTotal.innerHTML);
}
