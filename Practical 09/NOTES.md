# Practical 9: Quiz App, Emoji Picker & Leaderboard

## Aim
To build an event-driven timed Quiz Game with click, keyboard, input, and timer events, screen state switching, a top-5 leaderboard, and a reusable searchable icon/emoji picker.

## Required Note: One Timer Only
If you forget to call `clearInterval(timer)` before starting a new question or restarting the quiz, multiple intervals run simultaneously. On screen, the countdown drops by 2, 3, or more seconds per tick, the progress bar jumps erratically, and questions auto-skip prematurely.

## Viva Questions & Answers

### 1. What can go wrong if two timers are running at once?
**Answer:** Both `setInterval` callbacks decrement `timeLeft` independently on every tick, so the countdown runs twice (or N times) as fast, reaches `0` early, and can trigger `next()` multiple times—skipping questions and corrupting the score. Always call `clearInterval(timer)` before creating a new interval.

### 2. How does your program know which screen to show?
**Answer:** The app has three `<section>` elements (`#start`, `#quiz`, `#result`) and a single helper function `show(sec)`. It adds the `.hidden` class (`display: none`) to all three sections and removes `.hidden` only from the target section, guaranteeing that exactly one screen is visible at any time.

### 3. Why do we use one click listener on the options container instead of one on each button?
**Answer:** Because the four option buttons are cleared (`optionsEl.innerHTML = ""`) and recreated on every question. Attaching one delegated listener to `#options` avoids repeatedly creating and tearing down 4 listeners per question, simplifies the code, and uses `e.target.dataset.i` to identify which option was clicked.
