const STORAGE_KEY = "sobremesa-log-v1";

function loadLog() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function saveLog(log) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(log));
}

function dayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  return Math.floor(diff / 86400000);
}

function tonightsRecipe() {
  const override = sessionStorage.getItem("sobremesa-shuffle");
  if (override) {
    const found = RECIPES.find((r) => r.id === override);
    if (found) return found;
  }
  const idx = dayOfYear(new Date()) % RECIPES.length;
  return RECIPES[idx];
}

function shuffleTonight(currentId) {
  const others = RECIPES.filter((r) => r.id !== currentId);
  const pick = others[Math.floor(Math.random() * others.length)];
  sessionStorage.setItem("sobremesa-shuffle", pick.id);
  render();
}

function clearShuffle() {
  sessionStorage.removeItem("sobremesa-shuffle");
  render();
}

function findRecipe(id) {
  return RECIPES.find((r) => r.id === id);
}

function recipeById(id) {
  const r = findRecipe(id);
  if (!r) return null;
  const log = loadLog()[id];
  return { ...r, log };
}

function averageRating(id) {
  const entries = (loadLog()[id] || {}).entries || [];
  if (!entries.length) return null;
  const sum = entries.reduce((a, e) => a + e.rating, 0);
  return sum / entries.length;
}

function starString(rating, max = 5) {
  const full = Math.round(rating || 0);
  return "★".repeat(full) + "☆".repeat(max - full);
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/* ---------- Templates ---------- */

function plateFrame(recipe, size) {
  return `<div class="plate-frame">${plateIllustration(recipe.icon, recipe.accent)}</div>`;
}

function recipeCard(recipe) {
  const avg = averageRating(recipe.id);
  return `
    <a class="recipe-card" href="#/recipe/${recipe.id}">
      ${plateFrame(recipe)}
      <div class="card-meta">${recipe.category}</div>
      <h3>${recipe.name}</h3>
      <div class="card-sub">${recipe.subtitle}</div>
      ${avg ? `<div class="stars-mini">${starString(avg)}</div>` : ""}
    </a>
  `;
}

function renderTonight() {
  const recipe = tonightsRecipe();
  const isShuffled = !!sessionStorage.getItem("sobremesa-shuffle");
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return `
    <div class="view">
      <section class="tonight-hero">
        ${plateFrame(recipe)}
        <div>
          <div class="eyebrow">${isShuffled ? "How about instead" : "Tonight's Table"}</div>
          <div class="tonight-date">${today}</div>
          <h1>${recipe.name}</h1>
          <div class="subtitle">${recipe.subtitle}</div>
          <div class="meta-row">
            <span>${recipe.category}</span>
            <span>${recipe.time}</span>
            <span>${recipe.servings}</span>
          </div>
          <div class="actions-row">
            <a class="btn btn-primary" href="#/recipe/${recipe.id}">Cook This Tonight</a>
            <button class="btn btn-ghost" onclick="shuffleTonight('${recipe.id}')">Something Else</button>
            ${isShuffled ? `<button class="btn btn-ghost" onclick="clearShuffle()">Back to Tonight's Pick</button>` : ""}
          </div>
        </div>
      </section>

      <div class="section-heading">
        <h2>The Book</h2>
        <a class="back-link" href="#/book">See all recipes →</a>
      </div>
      <p class="section-lede">Seven dishes for seven nights — pastas and salads, coastal grills and slow braises, each with a wine worth opening alongside it.</p>
      <div class="recipe-grid">
        ${RECIPES.slice(0, 4).map(recipeCard).join("")}
      </div>
    </div>
  `;
}

function renderBook() {
  return `
    <div class="view">
      <div class="section-heading">
        <h2>The Book</h2>
      </div>
      <p class="section-lede">The full rotation. A new one comes up automatically each night — but browse ahead whenever you like.</p>
      <div class="recipe-grid">
        ${RECIPES.map(recipeCard).join("")}
      </div>
    </div>
  `;
}

function renderRecipe(id) {
  const recipe = recipeById(id);
  if (!recipe) return `<div class="view"><p>Recipe not found. <a href="#/book">Back to the book</a>.</p></div>`;

  const entries = (recipe.log && recipe.log.entries) || [];

  return `
    <div class="view">
      <a class="back-link" href="#/book">← Back to the book</a>
      <div class="recipe-detail-head">
        ${plateFrame(recipe)}
        <div>
          <div class="eyebrow">${recipe.category}</div>
          <h1>${recipe.name}</h1>
          <div class="subtitle">${recipe.subtitle}</div>
          <div class="meta-row">
            <span>${recipe.time}</span>
            <span>${recipe.servings}</span>
            ${entries.length ? `<span>Cooked ${entries.length}× · avg ${starString(averageRating(id))}</span>` : ""}
          </div>
        </div>
      </div>

      <blockquote class="inspiration-quote">${recipe.inspiration}</blockquote>

      <div class="two-col">
        <div class="panel">
          <h3>Ingredients</h3>
          <ul class="ingredients-list">
            ${recipe.ingredients.map((i) => `<li>${i}</li>`).join("")}
          </ul>
        </div>
        <div class="panel">
          <h3>Method</h3>
          <ol class="steps-list">
            ${recipe.steps.map((s) => `<li>${s}</li>`).join("")}
          </ol>
        </div>
      </div>

      <div class="wine-panel">
        <div class="eyebrow">Wine Pairing</div>
        <h4>${recipe.wine.pairing}</h4>
        <p>${recipe.wine.note}</p>
      </div>

      <div class="panel log-panel">
        <h3>Cooking Log</h3>
        <p class="section-lede" style="margin-bottom:16px;">How did it go tonight? Rate it and leave yourself a note for next time.</p>

        <div class="rating-input" id="rating-input" data-value="0">
          ${[1, 2, 3, 4, 5].map((n) => `<span class="star" data-star="${n}">☆</span>`).join("")}
        </div>
        <textarea class="note-input" id="note-input" placeholder="More garlic next time. Less salt on the croutons. Whatever's worth remembering…"></textarea>
        <button class="btn btn-primary" onclick="addLogEntry('${id}')">Save Note</button>

        <div id="log-entries" style="margin-top:28px;">
          ${
            entries.length
              ? entries
                  .slice()
                  .reverse()
                  .map(
                    (e) => `
                    <div class="log-entry">
                      <div class="log-entry-meta">
                        <span>${formatDate(e.date)}</span>
                        <span class="stars">${starString(e.rating)}</span>
                      </div>
                      <div>${e.note ? e.note : "<em>No note left.</em>"}</div>
                    </div>
                  `
                  )
                  .join("")
              : `<div class="empty-log">No entries yet — cook it once, and this is where you'll remember how.</div>`
          }
        </div>
      </div>
    </div>
  `;
}

function renderAbout() {
  return `
    <div class="view about-copy">
      <div class="eyebrow">About</div>
      <h1 style="margin:10px 0 22px;font-size:2rem;">Sobremesa</h1>
      <p>Sobremesa is the time after a meal is finished, when the plates are empty but no one has left the table. That's the feeling this book is after — food worth lingering over.</p>
      <p>The recipes here draw on two traditions: the unhurried, ingredient-first pastas and braises of an Italian Sunday table, and the bright, market-driven cooking of Mexico City — in the spirit of chefs like Elena Reygadas of Rosetta and Gabriela Cámara of Contramar, whose restaurants treat simple, well-sourced ingredients as the whole point. These are original recipes written in that spirit, not reproductions of theirs.</p>
      <p>Each night, the book surfaces one recipe to cook. Cook it, rate it, leave yourself a note — over time this becomes less a recipe box and more a running conversation with your own kitchen.</p>
    </div>
  `;
}

/* ---------- Interactivity: rating + notes ---------- */

let currentRating = 0;

function bindRatingWidget() {
  const widget = document.getElementById("rating-input");
  if (!widget) return;
  const stars = widget.querySelectorAll(".star");
  currentRating = 0;

  function paint(value) {
    stars.forEach((s) => {
      const n = Number(s.dataset.star);
      s.textContent = n <= value ? "★" : "☆";
      s.classList.toggle("filled", n <= value);
    });
  }

  stars.forEach((s) => {
    s.addEventListener("click", () => {
      currentRating = Number(s.dataset.star);
      widget.dataset.value = currentRating;
      paint(currentRating);
    });
    s.addEventListener("mouseenter", () => paint(Number(s.dataset.star)));
  });
  widget.addEventListener("mouseleave", () => paint(currentRating));
}

function addLogEntry(id) {
  const noteInput = document.getElementById("note-input");
  const widget = document.getElementById("rating-input");
  const rating = Number(widget.dataset.value) || 0;
  const note = noteInput.value.trim();

  if (!rating && !note) {
    noteInput.focus();
    return;
  }

  const log = loadLog();
  if (!log[id]) log[id] = { entries: [] };
  log[id].entries.push({
    date: new Date().toISOString(),
    rating: rating || null,
    note,
  });
  saveLog(log);
  render();
}

/* ---------- Router ---------- */

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, "");
  return hash || "";
}

function render() {
  const route = currentRoute();
  const app = document.getElementById("app");
  const navLinks = document.querySelectorAll("nav.main-nav a");

  let html;
  let activeNav = "";

  if (route === "" || route === "tonight") {
    html = renderTonight();
    activeNav = "tonight";
  } else if (route === "book") {
    html = renderBook();
    activeNav = "book";
  } else if (route.startsWith("recipe/")) {
    html = renderRecipe(route.replace("recipe/", ""));
    activeNav = "book";
  } else if (route === "about") {
    html = renderAbout();
    activeNav = "about";
  } else {
    html = renderTonight();
    activeNav = "tonight";
  }

  app.innerHTML = html;
  navLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === activeNav));
  bindRatingWidget();
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", render);
