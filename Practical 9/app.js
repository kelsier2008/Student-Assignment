const questions = [
  { q: "Tag for a link?", opts: ["link", "a", "href", "url"], ans: 1 },
  { q: "CSS text color?", opts: ["fg", "font", "color", "ink"], ans: 2 },
  { q: "Space inside border?", opts: ["margin", "padding", "gap", "top"], ans: 1 },
  { q: "Select first match?", opts: ["find", "querySelector", "get", "pick"], ans: 1 },
  { q: "Required img attr?", opts: ["title", "name", "src", "href"], ans: 2 },
  { q: "JS constant?", opts: ["var", "let", "const", "def"], ans: 2 },
  { q: "Flexbox display?", opts: ["block", "inline", "flex", "grid"], ans: 2 },
  { q: "Stop interval?", opts: ["stop", "clearInterval", "end", "halt"], ans: 1 }
];

const iconGroups = {
  Faces: [
    { ch: ":)", name: "smile" },
    { ch: ":D", name: "grin" },
    { ch: "B)", name: "cool" }
  ],
  Animals: [
    { ch: "[dog]", name: "dog" },
    { ch: "[cat]", name: "cat" }
  ],
  Food: [
    { ch: "[pie]", name: "pie" },
    { ch: "[tea]", name: "tea" }
  ]
};

const ranks = ["1st", "2nd", "3rd"];
const startSec = document.querySelector("#start");
const quizSec = document.querySelector("#quiz");
const resultSec = document.querySelector("#result");
const progress = document.querySelector("#progress");
const timeEl = document.querySelector("#time");
const bar = document.querySelector("#bar");
const questionEl = document.querySelector("#question");
const optionsEl = document.querySelector("#options");
const scoreEl = document.querySelector("#score");
const finalEl = document.querySelector("#final");
const boardEl = document.querySelector("#board");
const saveForm = document.querySelector("#save");
const nameInput = document.querySelector("#name");
const picker = document.querySelector("#picker");
const toggleBtn = document.querySelector("#toggle");
const tabsEl = document.querySelector("#tabs");
const searchEl = document.querySelector("#search");
const iconsEl = document.querySelector("#icons");

let index = 0;
let score = 0;
let timeLeft = 15;
let timer = null;
let locked = false;
let myId = null;
let cat = "Faces";
let scores = [];

function show(sec) {
  startSec.classList.add("hidden");
  quizSec.classList.add("hidden");
  resultSec.classList.add("hidden");
  sec.classList.remove("hidden");
}

function updateTime() {
  timeEl.textContent = "Time left: " + timeLeft + " s";
  bar.style.width = (timeLeft / 15) * 100 + "%";
}

function startTimer() {
  clearInterval(timer);
  timeLeft = 15;
  updateTime();
  timer = setInterval(() => {
    timeLeft--;
    updateTime();
    if (timeLeft <= 0) {
      clearInterval(timer);
      locked = true;
      optionsEl.children[questions[index].ans].classList.add("correct");
      setTimeout(next, 1000);
    }
  }, 1000);
}

function showQ() {
  const item = questions[index];
  locked = false;
  progress.textContent = "Q" + (index + 1) + "/" + questions.length;
  questionEl.textContent = item.q;
  scoreEl.textContent = "Score: " + score;
  optionsEl.innerHTML = "";
  item.opts.forEach((opt, i) => {
    const b = document.createElement("button");
    b.dataset.i = i;
    b.textContent = (i + 1) + ". " + opt;
    optionsEl.appendChild(b);
  });
  startTimer();
}

function next() {
  index++;
  if (index < questions.length) {
    showQ();
  } else {
    clearInterval(timer);
    finalEl.textContent = "Final score: " + score;
    renderBoard();
    show(resultSec);
  }
}

function answer(c) {
  if (locked) return;
  locked = true;
  clearInterval(timer);
  const right = questions[index].ans;
  if (c === right) {
    score += 10 + timeLeft;
    optionsEl.children[c].classList.add("correct");
  } else {
    optionsEl.children[c].classList.add("wrong");
    optionsEl.children[right].classList.add("correct");
  }
  scoreEl.textContent = "Score: " + score;
  setTimeout(next, 1000);
}

function start() {
  index = 0;
  score = 0;
  myId = null;
  nameInput.value = "";
  picker.classList.add("hidden");
  show(quizSec);
  showQ();
}

function renderBoard() {
  boardEl.innerHTML = "";
  const top5 = [...scores].sort((a, b) => b.score - a.score).slice(0, 5);
  top5.forEach((r, i) => {
    const li = document.createElement("li");
    if (r.id === myId) li.classList.add("me");
    const pre = ranks[i] ? ranks[i] + " - " : "";
    li.textContent = pre + r.name + ": " + r.score;
    boardEl.appendChild(li);
  });
}

function renderPicker() {
  tabsEl.innerHTML = "";
  Object.keys(iconGroups).forEach((k) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = k;
    if (k === cat) b.classList.add("active");
    b.addEventListener("click", () => {
      cat = k;
      renderPicker();
    });
    tabsEl.appendChild(b);
  });

  iconsEl.innerHTML = "";
  const q = searchEl.value.trim().toLowerCase();
  iconGroups[cat]
    .filter((x) => x.name.includes(q))
    .forEach((x) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = x.ch;
      b.addEventListener("click", () => {
        nameInput.value += " " + x.ch;
      });
      iconsEl.appendChild(b);
    });
}

document.querySelector("#start-btn").addEventListener("click", start);
document.querySelector("#again").addEventListener("click", start);

optionsEl.addEventListener("click", (e) => {
  if (!e.target.matches("button")) return;
  answer(Number(e.target.dataset.i));
});

document.addEventListener("keydown", (e) => {
  if (!quizSec.classList.contains("hidden")) {
    const n = Number(e.key);
    if (n >= 1 && n <= 4) answer(n - 1);
  }
  if (e.key === "Escape") picker.classList.add("hidden");
});

saveForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  if (!name) return;
  myId = Date.now();
  scores.push({ id: myId, name: name, score: score });
  renderBoard();
  picker.classList.add("hidden");
});

toggleBtn.addEventListener("click", () => {
  picker.classList.toggle("hidden");
  renderPicker();
});

searchEl.addEventListener("input", renderPicker);

document.addEventListener("click", (e) => {
  if (!picker.contains(e.target) && e.target !== toggleBtn) {
    picker.classList.add("hidden");
  }
});
