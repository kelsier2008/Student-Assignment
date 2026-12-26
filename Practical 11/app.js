const TODO_KEY = "todo-app:v1";
const BOARD_KEY = "quiz:leaderboard:v1";
const PLAYER_KEY = "quiz:last-player:v1";
const SAVED_KEY = "weather:saved:v1";

function load(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    console.warn("Load failed", key, e);
    return fallback;
  }
}

function save(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn("Save failed", key, e);
  }
}

// Theme
document.documentElement.dataset.theme = localStorage.getItem("theme") || "light";
document.getElementById("theme-btn").onclick = () => {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("theme", next);
};

// Tasks
let tasks = load(TODO_KEY, []);
let filter = "all";
const todoList = document.getElementById("todo-list");
const leftEl = document.getElementById("left");

function renderTodos() {
  todoList.innerHTML = "";
  tasks
    .filter((t) => (filter === "active" ? !t.done : filter === "done" ? t.done : true))
    .forEach((t) => {
      const li = document.createElement("li");
      if (t.done) li.className = "done";
      li.dataset.id = t.id;
      const chk = Object.assign(document.createElement("input"), {
        type: "checkbox",
        checked: t.done,
        className: "chk"
      });
      const span = Object.assign(document.createElement("span"), {
        textContent: t.text
      });
      const del = Object.assign(document.createElement("button"), {
        textContent: "Delete",
        className: "del"
      });
      li.append(chk, span, del);
      todoList.appendChild(li);
    });
  leftEl.textContent = `${tasks.filter((t) => !t.done).length} tasks left`;
  save(TODO_KEY, tasks);
}

document.getElementById("todo-form").onsubmit = (e) => {
  e.preventDefault();
  const inp = document.getElementById("todo-in");
  if (!inp.value.trim()) return;
  tasks.push({ id: Date.now(), text: inp.value.trim(), done: false });
  inp.value = "";
  renderTodos();
};

todoList.onclick = (e) => {
  const id = Number(e.target.closest("li")?.dataset.id);
  if (e.target.matches(".chk")) {
    tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  } else if (e.target.matches(".del")) {
    tasks = tasks.filter((t) => t.id !== id);
  } else {
    return;
  }
  renderTodos();
};

document.querySelectorAll(".filters button").forEach((btn) => {
  btn.onclick = () => {
    document.querySelector(".filters .active").classList.remove("active");
    btn.classList.add("active");
    filter = btn.dataset.f;
    renderTodos();
  };
});

document.getElementById("clear-done").onclick = () => {
  tasks = tasks.filter((t) => !t.done);
  renderTodos();
};

window.onstorage = (e) => {
  if (e.key === TODO_KEY) {
    tasks = load(TODO_KEY, []);
    renderTodos();
  }
};

renderTodos();

// Quiz Leaderboard
let board = load(BOARD_KEY, []);
const pName = document.getElementById("p-name");
const pScore = document.getElementById("p-score");
pName.value = localStorage.getItem(PLAYER_KEY) || "";

function renderBoard() {
  const list = document.getElementById("board");
  list.innerHTML = "";
  [...board]
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .forEach((x) => {
      const li = document.createElement("li");
      li.textContent = `${x.name} - ${x.score}`;
      list.appendChild(li);
    });
}

document.getElementById("score-form").onsubmit = (e) => {
  e.preventDefault();
  board.push({ name: pName.value.trim(), score: Number(pScore.value) });
  save(BOARD_KEY, board);
  localStorage.setItem(PLAYER_KEY, pName.value.trim());
  pScore.value = "";
  renderBoard();
};

document.getElementById("reset-board").onclick = () => {
  if (confirm("Reset leaderboard?")) {
    board = [];
    localStorage.removeItem(BOARD_KEY);
    renderBoard();
  }
};

renderBoard();

// Weather Cache (10 min)
const wxOut = document.getElementById("wx-out");
const savedEl = document.getElementById("saved-req");
let savedCount = Number(localStorage.getItem(SAVED_KEY)) || 0;
savedEl.textContent = `Requests saved: ${savedCount}`;

document.getElementById("wx-form").onsubmit = async (e) => {
  e.preventDefault();
  const city = document.getElementById("city-in").value.trim().toLowerCase();
  if (!city) return;

  const cached = load("weather:" + city, null);
  if (cached && Date.now() - cached.time < 600000) {
    localStorage.setItem(SAVED_KEY, ++savedCount);
    savedEl.textContent = `Requests saved: ${savedCount}`;
    wxOut.textContent = `${cached.name}: ${cached.temp} C, wind ${cached.wind} km/h (cached)`;
    return;
  }

  try {
    const geo = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    ).then((r) => r.json());
    if (!geo.results) {
      wxOut.textContent = "City not found.";
      return;
    }
    const { latitude, longitude, name } = geo.results[0];
    const wx = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`
    ).then((r) => r.json());
    const data = {
      name,
      temp: wx.current.temperature_2m,
      wind: wx.current.wind_speed_10m,
      time: Date.now()
    };
    save("weather:" + city, data);
    wxOut.textContent = `${data.name}: ${data.temp} C, wind ${data.wind} km/h (live)`;
  } catch {
    wxOut.textContent = "Failed to fetch weather data.";
  }
};
