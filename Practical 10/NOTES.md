# Practical 10: Fetch Data from a Public REST API (Pokémon Browser & Weather Search)

## Aim
To fetch and render live JSON data from public keyless REST APIs (PokéAPI and Open-Meteo) using `fetch`, `async/await`, `Promise.all`, loading states, and error handling.

## Required Exploration & Timing Notes
- **JSON Fields Used:**
  - **PokéAPI:** `id`, `name`, `types[].type.name`, `sprites.other["official-artwork"].front_default`, `sprites.front_default`, `stats[].stat.name`, `stats[].base_stat`.
  - **Open-Meteo Geocoding:** `results[0].name`, `results[0].country`, `results[0].latitude`, `results[0].longitude`.
  - **Open-Meteo Forecast:** `current.temperature_2m`, `current.wind_speed_10m`, `current.weather_code`, `daily.time`, `daily.temperature_2m_max`, `daily.temperature_2m_min`.
- **Parallel vs. Sequential Timing (`Promise.all`):**
  Fetching 12 Pokémon details sequentially (one `await` after another in a loop) takes roughly **12 × single-request latency** (~1.8–2.5 seconds). Fetching all 12 concurrently with `Promise.all(data.results.map(...))` runs the requests in parallel and finishes in roughly the time of the slowest single request (~250–400 ms).

## Viva Questions & Answers

### 1. What does `await` do, and why must the function be marked `async`?
**Answer:** `await` pauses execution inside the function until a `Promise` settles (resolves with a value or rejects with an error), letting us write asynchronous network code in a clean top-to-bottom style without nested `.then()` callbacks. The function must be marked `async` so JavaScript knows it returns a Promise and can suspend and resume execution at `await` points without blocking the browser's main thread.

### 2. Why do you need to check `response.ok`?
**Answer:** `fetch()` only rejects its Promise on network failures (such as offline mode or DNS errors). HTTP error responses like `404 Not Found` or `500 Internal Server Error` still resolve normally! Checking `response.ok` (which is `true` only for status codes 200–299) or `response.status === 404` lets us detect server errors before attempting to parse the response with `response.json()`.

### 3. What is the Network tab showing you?
**Answer:** The browser DevTools Network tab records every HTTP request the page makes—showing the request URL, HTTP method (`GET`/`POST`), response status code (`200`, `404`, `500`), payload size, timing waterfall (DNS, TLS, waiting, download), request/response headers, and raw JSON response body.
