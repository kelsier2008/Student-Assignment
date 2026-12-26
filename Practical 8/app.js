const form = document.querySelector("#form");
const input = document.querySelector("#input");
const list = document.querySelector("#list");
const filters = document.querySelector("#filters");
const count = document.querySelector("#count");
const clear = document.querySelector("#clear");

let tasks = [
  { id: 1, text: "Study HTML", done: false },
  { id: 2, text: "Practice CSS", done: false },
  { id: 3, text: "Build JavaScript app", done: false }
];
let filter = "all";
let id = 4;

function render() {
  list.innerHTML = "";
  const shown = tasks.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  shown.forEach((t) => {
    const li = document.createElement("li");
    li.dataset.id = t.id;
    if (t.done) li.classList.add("done");

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = t.done;

    const span = document.createElement("span");
    span.textContent = t.text;

    const del = document.createElement("button");
    del.className = "del";
    del.textContent = "X";

    li.append(cb, span, del);
    list.appendChild(li);
  });

  const left = tasks.filter((t) => !t.done).length;
  count.textContent = left + " tasks left";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: id++, text: text, done: false });
  input.value = "";
  render();
});

list.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  const tid = Number(li.dataset.id);

  if (e.target.matches('input[type="checkbox"]')) {
    const t = tasks.find((x) => x.id === tid);
    t.done = !t.done;
    render();
  }
  if (e.target.matches(".del")) {
    tasks = tasks.filter((x) => x.id !== tid);
    render();
  }
});

filters.addEventListener("click", (e) => {
  if (!e.target.matches("button")) return;
  filter = e.target.dataset.f;
  filters.querySelectorAll("button").forEach((b) => {
    b.classList.toggle("active", b === e.target);
  });
  render();
});

clear.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.done);
  render();
});

render();
