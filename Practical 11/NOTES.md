# Practical 11: Save App Data with localStorage

## Aim
To persist application state (To-Do tasks, Quiz Leaderboard, Light/Dark theme, and 10-minute Weather API cache) in the browser using `localStorage` with safe JSON serialization, error handling, and cross-tab syncing.

## Required Notes
- **Warm-up Observation:** Storing a number (`42`) or an object (`{ a: 1 }`) directly with `localStorage.setItem()` converts both to strings (`"42"` and `"[object Object]"`). Calling `getItem()` always returns a `string` (or `null`), which is why objects lose their properties unless converted with `JSON.stringify()`.
- **Why the originating tab does not receive the `storage` event:** The tab that called `setItem()` already knows it updated the data and re-rendered its own UI. Firing the `storage` event only in *other* open tabs of the same origin prevents redundant re-renders and infinite update loops.

## Discussion Table

| Question | Answer |
| :--- | :--- |
| About how much can one site store? | Typically around **5 MB** per origin (varies slightly by browser). |
| What type of data can be stored directly? | Only **strings** (UTF-16 text). Numbers, booleans, arrays, and objects must be serialized (e.g., via `JSON.stringify`). |
| How long does the data last? | **Indefinitely** across reloads and browser restarts until cleared by the user or by JavaScript (`removeItem`/`clear`). |
| Is it synchronous or asynchronous, and why does that matter? | **Synchronous**—it blocks the main thread while reading/writing, so storing very large payloads can briefly freeze the UI. |
| Is it safe for passwords or login tokens? Why or why not? | **No.** Any JavaScript running on the page (including malicious third-party scripts or XSS payloads) can read `localStorage` directly. |
| How is `sessionStorage` different? | `sessionStorage` is scoped to a single browser tab and is automatically cleared as soon as that tab is closed. |

## Viva Questions & Answers

### 1. Why do you need `JSON.stringify` before saving an array?
**Answer:** `localStorage` can only store plain strings. If you pass an array or object directly to `setItem()`, JavaScript converts it with `.toString()` (producing `"[object Object]"` or a comma-separated string), destroying its structure. `JSON.stringify()` converts the array into a valid JSON string that `JSON.parse()` can later reconstruct accurately.

### 2. Why is `try/catch` around `JSON.parse` important?
**Answer:** If the saved data in `localStorage` is manually edited, corrupted, or truncated, `JSON.parse()` throws a `SyntaxError`. Without `try/catch`, that uncaught exception would crash the entire script on startup. Catching it allows the app to fall back safely to an empty array `[]`.

### 3. Why is `localStorage` not suitable for a login token?
**Answer:** Any JavaScript executing on the page has unrestricted read access to `localStorage`. If an attacker exploits an XSS vulnerability or compromises a third-party script, they can steal the token immediately. Authentication tokens should instead be stored in `HttpOnly`, `Secure`, `SameSite` cookies that JavaScript cannot read.
