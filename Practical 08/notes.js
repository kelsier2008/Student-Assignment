const board = document.querySelector("#board");
const addBtn = document.querySelector("#add");
const colors = ["#fff3b0", "#d8f3dc", "#d0ebff", "#ffd6e0"];

let z = 1;
let drag = null;
let dx = 0;
let dy = 0;

function createNote(initialText = "", left = "20px", top = "20px") {
  const note = document.createElement("div");
  note.className = "note";
  note.style.background = colors[Math.floor(Math.random() * colors.length)];
  const deg = (Math.random() * 6 - 3).toFixed(1);
  note.style.transform = "rotate(" + deg + "deg)";
  note.style.left = left;
  note.style.top = top;
  note.style.zIndex = ++z;

  const del = document.createElement("button");
  del.className = "del";
  del.textContent = "X";
  del.addEventListener("click", () => note.remove());

  const text = document.createElement("div");
  text.className = "text";
  text.contentEditable = "true";
  text.textContent = initialText;

  note.append(del, text);
  note.addEventListener("mousedown", (e) => {
    note.style.zIndex = ++z;
    if (e.target === del || e.target === text) return;
    drag = note;
    dx = e.clientX - note.offsetLeft;
    dy = e.clientY - note.offsetTop;
  });

  board.appendChild(note);
}

addBtn.addEventListener("click", () => createNote("New note"));

document.addEventListener("mousemove", (e) => {
  if (!drag) return;
  drag.style.left = e.clientX - dx + "px";
  drag.style.top = e.clientY - dy + "px";
});

document.addEventListener("mouseup", () => {
  drag = null;
});

// Sample notes on initial load
createNote("Buy milk", "20px", "20px");
createNote("Read chapter 5", "220px", "20px");
createNote("Call friend", "420px", "20px");
