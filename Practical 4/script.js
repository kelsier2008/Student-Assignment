const buttons = [
  "7", "8", "9", "/",
  "4", "5", "6", "*",
  "1", "2", "3", "-",
  "0", ".", "=", "+", "%"
];

const display = document.getElementById("display");
const container = document.getElementById("buttons");
const clearBtn = document.getElementById("clearBtn");
const delBtn = document.getElementById("delBtn");

// Dynamically create calculator buttons from the array
for (let i = 0; i < buttons.length; i++) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = buttons[i];
  btn.addEventListener("click", function () {
    if (buttons[i] === "=") {
      calculate();
    } else {
      addValue(buttons[i]);
    }
  });
  container.appendChild(btn);
}

function addValue(value) {
  const operators = ["/", "*", "-", "+", "%"];

  if (display.value === "Error") {
    display.value = operators.includes(value)
      ? "0" + value
      : (value === "." ? "0." : value);
  } else if (display.value === "0") {
    if (value === "." || operators.includes(value)) {
      display.value += value;
    } else {
      display.value = value;
    }
  } else {
    display.value += value;
  }
}

function calculate() {
  try {
    const result = Function('"use strict"; return (' + display.value + ')')();
    if (result === undefined || Number.isNaN(result) || !Number.isFinite(result)) {
      display.value = "Error";
    } else {
      display.value = String(result);
    }
  } catch {
    display.value = "Error";
  }
}

function clearDisplay() {
  display.value = "0";
}

function deleteNumber() {
  if (display.value === "Error") {
    display.value = "0";
    return;
  }
  display.value = display.value.slice(0, -1) || "0";
}

clearBtn.addEventListener("click", clearDisplay);
delBtn.addEventListener("click", deleteNumber);
