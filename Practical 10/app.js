const form = document.querySelector("#form");
const input = document.querySelector("#input");
const statusEl = document.querySelector("#status");
const cardEl = document.querySelector("#card");
const gridEl = document.querySelector("#grid");
const prevBtn = document.querySelector("#prev");
const nextBtn = document.querySelector("#next");

const API = "https://pokeapi.co/api/v2/pokemon";
const colors = {
  electric: "#fef08a",
  fire: "#fed7aa",
  water: "#bfdbfe",
  grass: "#bbf7d0"
};

let page = 1;

function showSpinner(el) {
  el.innerHTML = '<div class="spinner"></div>';
}

function renderCard(p) {
  cardEl.innerHTML = "";
  const div = document.createElement("div");
  div.className = "poke";
  div.style.background = colors[p.types[0].type.name] || "#fff";

  const img = document.createElement("img");
  img.src = p.sprites.other["official-artwork"].front_default;
  img.alt = p.name;
  img.width = 96;

  const h = document.createElement("h3");
  h.textContent = p.name + " #" + p.id;

  const types = document.createElement("p");
  types.textContent = p.types.map((t) => t.type.name).join(", ");
  div.append(img, h, types);

  p.stats.forEach((s) => {
    const row = document.createElement("div");
    row.className = "stat";

    const name = document.createElement("span");
    name.textContent = s.stat.name;

    const track = document.createElement("div");
    track.className = "track";

    const fill = document.createElement("div");
    fill.className = "fill";
    fill.style.width = (s.base_stat / 255) * 100 + "%";
    track.appendChild(fill);

    const val = document.createElement("span");
    val.textContent = s.base_stat;

    row.append(name, track, val);
    div.appendChild(row);
  });

  cardEl.appendChild(div);
}

async function search(name) {
  const clean = name.trim().toLowerCase();
  if (!clean) return;
  cardEl.innerHTML = "";
  showSpinner(statusEl);
  try {
    const res = await fetch(API + "/" + encodeURIComponent(clean));
    if (res.status === 404) {
      statusEl.textContent = "Pokemon not found.";
      return;
    }
    if (!res.ok) {
      statusEl.textContent = "Something went wrong.";
      return;
    }
    const data = await res.json();
    statusEl.textContent = "";
    renderCard(data);
  } catch {
    statusEl.textContent = "Something went wrong.";
  }
}

async function loadPage() {
  prevBtn.disabled = page === 1;
  showSpinner(gridEl);
  try {
    const offset = (page - 1) * 12;
    const res = await fetch(API + "?limit=12&offset=" + offset);
    if (!res.ok) throw new Error();
    const data = await res.json();
    const list = await Promise.all(
      data.results.map(async (item) => {
        const r = await fetch(item.url);
        if (!r.ok) throw new Error();
        return r.json();
      })
    );
    gridEl.innerHTML = "";
    list.forEach((p) => {
      const d = document.createElement("div");
      d.className = "mini";
      const img = document.createElement("img");
      img.src = p.sprites.front_default;
      img.alt = p.name;
      const t = document.createElement("p");
      t.textContent = "#" + p.id + " " + p.name;
      d.append(img, t);
      gridEl.appendChild(d);
    });
  } catch {
    gridEl.textContent = "Something went wrong.";
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  search(input.value);
});

prevBtn.addEventListener("click", () => {
  if (page > 1) {
    page--;
    loadPage();
  }
});

nextBtn.addEventListener("click", () => {
  page++;
  loadPage();
});

loadPage();
