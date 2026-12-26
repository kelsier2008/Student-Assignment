const load = (k) => {
  try {
    return JSON.parse(localStorage.getItem(k) || "[]");
  } catch {
    return [];
  }
};
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

// Tasks
let todos = load("capstone:todos:v1");
if (todos.length === 0) {
  todos = ["Complete practical", "Review deployment"];
}
const todoList = document.getElementById("todo-list");

function renderTodos() {
  todoList.innerHTML = "";
  todos.forEach((t) =>
    todoList.appendChild(
      Object.assign(document.createElement("li"), { textContent: t })
    )
  );
  save("capstone:todos:v1", todos);
}

document.getElementById("todo-form").onsubmit = (e) => {
  e.preventDefault();
  const inp = document.getElementById("todo-in");
  if (!inp.value.trim()) return;
  todos.push(inp.value.trim());
  inp.value = "";
  renderTodos();
};
renderTodos();

// AI Chat Widget
const chat = document.getElementById("chat");
const msgs = document.getElementById("msgs");
const chatIn = document.getElementById("chat-in");
const sendBtn = document.getElementById("send");
let history = load("capstone:chat:v1");
let waiting = false;

function renderChat() {
  msgs.innerHTML = "";
  history.forEach((m) =>
    msgs.appendChild(
      Object.assign(document.createElement("div"), {
        className: `msg ${m.role}`,
        textContent: m.text
      })
    )
  );
  msgs.scrollTop = msgs.scrollHeight;
  save("capstone:chat:v1", history);
}

document.getElementById("chat-btn").onclick = () => chat.classList.toggle("hide");
document.getElementById("clear-chat").onclick = () => {
  history = [];
  renderChat();
};

document.getElementById("chat-form").onsubmit = async (e) => {
  e.preventDefault();
  const message = chatIn.value.trim();
  if (!message || waiting) return;
  waiting = true;
  history.push({ role: "user", text: message });
  chatIn.value = "";
  renderChat();
  sendBtn.disabled = chatIn.disabled = true;
  msgs.appendChild(
    Object.assign(document.createElement("div"), {
      className: "msg bot",
      textContent: "typing..."
    })
  );
  msgs.scrollTop = msgs.scrollHeight;

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });
    const data = await res.json();
    history.push({
      role: "bot",
      text: res.ok ? data.reply || "No reply." : data.error || "Error."
    });
  } catch {
    history.push({ role: "bot", text: "Network error." });
  } finally {
    waiting = false;
    sendBtn.disabled = chatIn.disabled = false;
    renderChat();
  }
};

renderChat();
