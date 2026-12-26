const form = document.querySelector("#form");
const cityInput = document.querySelector("#city");
const output = document.querySelector("#output");

function codeText(c) {
  if (c === 0) return "Clear";
  if (c <= 3) return "Cloudy";
  if (c === 45 || c === 48) return "Fog";
  if (c >= 51 && c <= 67) return "Rain";
  if (c >= 71 && c <= 77) return "Snow";
  if (c >= 80 && c <= 82) return "Rain";
  if (c >= 85 && c <= 86) return "Snow";
  if (c >= 95) return "Thunderstorm";
  return "Cloudy";
}

async function getWeather(city) {
  const name = city.trim();
  if (!name) {
    output.textContent = "Please enter a city.";
    return;
  }
  output.textContent = "Loading...";
  try {
    const geoRes = await fetch(
      "https://geocoding-api.open-meteo.com/v1/search?name=" +
        encodeURIComponent(name) +
        "&count=1"
    );
    if (!geoRes.ok) throw new Error();
    const geo = await geoRes.json();
    if (!geo.results || geo.results.length === 0) {
      output.textContent = "City not found.";
      return;
    }

    const p = geo.results[0];
    const wxRes = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=" +
        p.latitude +
        "&longitude=" +
        p.longitude +
        "&current=temperature_2m,wind_speed_10m,weather_code" +
        "&daily=temperature_2m_max,temperature_2m_min" +
        "&timezone=auto&forecast_days=5"
    );
    if (!wxRes.ok) throw new Error();
    const wx = await wxRes.json();

    output.innerHTML = "";
    const h = document.createElement("h2");
    h.textContent = p.name + ", " + p.country;

    const info = document.createElement("p");
    info.textContent =
      wx.current.temperature_2m +
      " C, " +
      codeText(wx.current.weather_code) +
      ", wind " +
      wx.current.wind_speed_10m +
      " km/h";

    const days = document.createElement("div");
    days.className = "days";

    wx.daily.time.forEach((dStr, i) => {
      const day = new Date(dStr + "T00:00:00").toLocaleDateString("en-US", {
        weekday: "short"
      });
      const box = document.createElement("div");
      box.className = "day";
      box.textContent =
        day +
        " " +
        wx.daily.temperature_2m_max[i] +
        "/" +
        wx.daily.temperature_2m_min[i];
      days.appendChild(box);
    });

    output.append(h, info, days);
  } catch {
    output.textContent = "No internet connection.";
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  getWeather(cityInput.value);
});
