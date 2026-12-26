# Practical 8: To-Do List and Sticky Notes

## Aim
To build a state-driven To-Do List app using event delegation and safe DOM rendering, plus an interactive draggable Sticky Notes board.

## Security Check (XSS Test)
When testing `<img src=x onerror=alert(1)>` as a task:
- **Problem:** Inserting raw user text into `innerHTML` causes the browser to parse it as HTML and execute the malicious `onerror` JavaScript (Cross-Site Scripting / XSS).
- **Fix:** Creating elements with `document.createElement("span")` and assigning `span.textContent = t.text` renders the input strictly as plain text, so no script can execute.

## Viva Questions & Answers

### 1. What is event delegation and why do you need it here?
**Answer:** Event delegation attaches a single event listener to a parent element (such as `<ul id="list">`) instead of individual listeners on every child element. Because events bubble up from the clicked child to the parent, we can inspect `e.target` (`matches()` / `closest()`). We need it here because tasks are dynamically created and destroyed every time `render()` runs—one listener on `#list` automatically handles all future checkboxes and delete buttons without re-binding listeners or leaking memory.

### 2. Why is the task data kept in an array instead of reading it back from the page?
**Answer:** Keeping tasks in a JavaScript array gives the app a **single source of truth**. Filtering (All / Active / Done), counting remaining tasks, clearing completed items, and saving to `localStorage` become simple array operations (`filter`, `find`, `map`), and `render()` always redraws the DOM cleanly from that state. Reading data back from DOM nodes is fragile and mixes UI markup with application data.

### 3. Why is putting user text into `innerHTML` dangerous?
**Answer:** `innerHTML` parses the string as live HTML. If a user enters `<img src=x onerror=alert(1)>` or `<script>` payloads, the browser executes attacker-controlled JavaScript in the user's session (Cross-Site Scripting / XSS), which can steal cookies, read `localStorage`, or hijack the page. Using `textContent` treats all input strictly as harmless text.
