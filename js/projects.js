import { requestJSON } from "./api.js";
import { readJSON, writeJSON } from "./storage.js";

const ALLOWED_CATEGORIES = ["all", "ecommerce", "landing", "application"];
const ALLOWED_TECHNOLOGIES = ["all", "HTML", "CSS", "JS", "React"];
const ALLOWED_SORT = [
  "default",
  "name-asc",
  "name-desc",
  "rating-desc",
  "year-asc",
  "year-desc",
];

const retry = document.querySelector("#retry");
const statusEl = document.querySelector("#content-status");
const showMoreBtn = document.getElementById("show-more");
const projectList = document.querySelector(".projects-list");
const categoryButtons = document.querySelectorAll(".category");
const searchInput = document.getElementById("project-search");
const resetBtn = document.getElementById("reset-search");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const favBtn = document.getElementById("favorites-btn");
const favCount = document.getElementById("favorites-count");
const sessionVisits = document.getElementById("session-visits");

let projects = [];
let loading = false;
let limit = 4;
let category = "all";
let query = "";
let technology = "all";
let sortedBy = "default";
let onlyFavorites = false;
let favorites = readJSON("favorites", []);
if (!Array.isArray(favorites)) favorites = [];

function showState(state, message = "") {
  if (!statusEl || !projectList) return;

  if (state === "loading") {
    statusEl.hidden = false;
    statusEl.textContent = "Загрузка...";
    projectList.hidden = true;
    if (retry) retry.hidden = true;
    return;
  }

  if (state === "error") {
    statusEl.hidden = false;
    statusEl.textContent = message || "Ошибка загрузки";
    projectList.hidden = true;
    if (retry) retry.hidden = false;
    return;
  }

  if (state === "empty") {
    statusEl.hidden = false;
    statusEl.textContent = "Нет проектов";
    projectList.hidden = true;
    projectList.replaceChildren();
    if (retry) retry.hidden = true;
    return;
  }

  statusEl.hidden = true;
  statusEl.textContent = "";
  projectList.hidden = false;
  if (retry) retry.hidden = true;
}

function saveFilters() {
  writeJSON("filters", { category, technology, sortedBy });
}

function restoreFilters() {
  const saved = readJSON("filters", {});
  if (ALLOWED_CATEGORIES.includes(saved.category)) category = saved.category;
  if (ALLOWED_TECHNOLOGIES.includes(saved.technology)) {
    technology = saved.technology;
  }
  if (ALLOWED_SORT.includes(saved.sortedBy)) sortedBy = saved.sortedBy;
}

function syncFiltersUI() {
  categoryButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });
  if (techSelect) techSelect.value = technology;
  if (sortSelect) sortSelect.value = sortedBy;
}

function toggleFavorite(id) {
  favorites = favorites.includes(id)
    ? favorites.filter((item) => item !== id)
    : [...favorites, id];
  writeJSON("favorites", favorites);
  updateProjects();
}

function updateFavCount() {
  if (favCount) favCount.textContent = String(favorites.length);
}

function syncFavoritesUI() {
  if (!favBtn) return;
  favBtn.classList.toggle("active", onlyFavorites);
  favBtn.setAttribute("aria-pressed", String(onlyFavorites));
}

function createProjectCard(project) {
  const card = document.createElement("article");
  card.classList.add("project-card");

  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.title;
  img.classList.add("project-card__image");

  const title = document.createElement("h3");
  title.classList.add("project-card__title");
  title.textContent = project.title;

  const desc = document.createElement("p");
  desc.classList.add("project-card__desc");
  desc.textContent = project.description;

  const rating = document.createElement("p");
  rating.classList.add("project-card__rating");
  rating.textContent = `★ ${project.rating}`;

  const year = document.createElement("p");
  year.classList.add("project-card__year");
  year.textContent = project.year;

  const techList = document.createElement("div");
  techList.classList.add("project-card__techs");
  (project.technologies ?? []).forEach((tech) => {
    const tag = document.createElement("span");
    tag.classList.add("tech-tag");
    tag.textContent = tech;
    techList.appendChild(tag);
  });

  const orderBtn = document.createElement("button");
  orderBtn.classList.add("project-order");
  orderBtn.type = "button";
  orderBtn.textContent = "Заказать";
  orderBtn.dataset.service = "Landing";

  const heart = document.createElement("button");
  heart.type = "button";
  const isFav = favorites.includes(project.id);
  heart.textContent = isFav ? "♥" : "♡";
  heart.setAttribute("aria-pressed", String(isFav));
  heart.setAttribute("aria-label", "Избранное");
  heart.addEventListener("click", () => toggleFavorite(project.id));

  card.append(img, title, desc, rating, year, techList, orderBtn, heart);
  return card;
}

function filteredProjects(items, cat = "all") {
  if (cat === "all") return items;
  return items.filter((project) => project.category === cat);
}

function searchProjects(items, qText = "") {
  const q = qText.trim().toLowerCase();
  if (!q) return items;
  return items.filter((project) => {
    const titleMatch = project.title.toLowerCase().includes(q);
    const descMatch = project.description.toLowerCase().includes(q);
    const techMatch = (project.technologies ?? []).some((tech) =>
      tech.toLowerCase().includes(q),
    );
    return titleMatch || descMatch || techMatch;
  });
}

function filteredByTechnology(items, tech = "all") {
  if (tech === "all") return items;
  return items.filter((project) => (project.technologies ?? []).includes(tech));
}

function sortProjects(items, sortBy = "default") {
  const result = [...items];
  switch (sortBy) {
    case "name-asc":
      result.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "name-desc":
      result.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case "rating-desc":
      result.sort((a, b) => b.rating - a.rating);
      break;
    case "year-asc":
      result.sort((a, b) => a.year - b.year);
      break;
    case "year-desc":
      result.sort((a, b) => b.year - a.year);
      break;
    default:
      break;
  }
  return result;
}

function filterFavorites(items) {
  return onlyFavorites ? items.filter((p) => favorites.includes(p.id)) : items;
}

function renderProjects(items, currentLimit = 4) {
  if (!projectList) return;
  projectList.replaceChildren();
  items.slice(0, currentLimit).forEach((project) => {
    projectList.appendChild(createProjectCard(project));
  });
}

function updateCounter(count) {
  const counter = document.getElementById("count");
  if (!counter) return;
  const visibleCount = Math.min(count, limit);
  counter.textContent = `Показано ${visibleCount} из ${count}`;
}

function updateEmptyState(items) {
  const emptyState = document.getElementById("empty-state");
  const isEmpty = items.length === 0;
  if (emptyState) emptyState.classList.toggle("hidden", !isEmpty);
  if (showMoreBtn)
    showMoreBtn.classList.toggle("hidden", limit >= items.length);
}

export function updateProjects() {
  let result = [...projects];
  result = filteredProjects(result, category);
  result = searchProjects(result, query);
  result = filteredByTechnology(result, technology);
  result = sortProjects(result, sortedBy);
  result = filterFavorites(result);

  renderProjects(result, limit);
  updateCounter(result.length);
  updateEmptyState(result);
  updateFavCount();
}

function debounce(fn, delay = 300) {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function initSessionVisits() {
  if (!sessionVisits) return;
  const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
  sessionStorage.setItem("visits", String(visits));
  sessionVisits.textContent = `Визитов: ${visits}`;
}

export async function loadProjects() {
  if (!projectList || loading) return;
  loading = true;
  if (retry) retry.disabled = true;
  showState("loading");

  try {
    const data = await requestJSON("./data/projects.json");
    projects = Array.isArray(data) ? data : [];
    if (projects.length === 0) {
      showState("empty");
      return;
    }
    updateProjects();
    showState("success");
  } catch (err) {
    console.error(err);
    showState("error", `Ошибка: ${err.message}`);
  } finally {
    loading = false;
    if (retry) retry.disabled = false;
  }
}

export function initProjects() {
  if (!projectList) return;

  restoreFilters();
  syncFiltersUI();
  syncFavoritesUI();
  initSessionVisits();

  if (projectList.dataset.bound !== "true") {
    projectList.dataset.bound = "true";
    projectList.addEventListener("click", (e) => {
      const button = e.target.closest(".project-order");
      if (!button) return;
      document.dispatchEvent(
        new CustomEvent("project:order", {
          detail: { service: button.dataset.service || "" },
        }),
      );
    });
  }

  if (retry && retry.dataset.bound !== "true") {
    retry.dataset.bound = "true";
    retry.addEventListener("click", loadProjects);
  }

  if (showMoreBtn && showMoreBtn.dataset.bound !== "true") {
    showMoreBtn.dataset.bound = "true";
    showMoreBtn.addEventListener("click", () => {
      limit += 4;
      updateProjects();
    });
  }

  categoryButtons.forEach((btn) => {
    if (btn.dataset.bound === "true") return;
    btn.dataset.bound = "true";
    btn.addEventListener("click", () => {
      categoryButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      category = btn.dataset.category || "all";
      limit = 4;
      saveFilters();
      syncFiltersUI();
      updateProjects();
    });
  });

  const delayedUpdate = debounce(updateProjects, 300);
  if (searchInput && searchInput.dataset.bound !== "true") {
    searchInput.dataset.bound = "true";
    searchInput.addEventListener("input", () => {
      query = searchInput.value;
      limit = 4;
      if (!query.trim()) {
        updateProjects();
        return;
      }
      delayedUpdate();
    });
  }

  if (resetBtn && resetBtn.dataset.bound !== "true") {
    resetBtn.dataset.bound = "true";
    resetBtn.addEventListener("click", () => {
      query = "";
      if (searchInput) searchInput.value = "";
      limit = 4;
      updateProjects();
    });
  }

  if (techSelect && techSelect.dataset.bound !== "true") {
    techSelect.dataset.bound = "true";
    techSelect.addEventListener("change", () => {
      technology = techSelect.value;
      limit = 4;
      saveFilters();
      updateProjects();
    });
  }

  if (sortSelect && sortSelect.dataset.bound !== "true") {
    sortSelect.dataset.bound = "true";
    sortSelect.addEventListener("change", () => {
      sortedBy = sortSelect.value;
      limit = 4;
      saveFilters();
      updateProjects();
    });
  }

  if (favBtn && favBtn.dataset.bound !== "true") {
    favBtn.dataset.bound = "true";
    favBtn.addEventListener("click", () => {
      onlyFavorites = !onlyFavorites;
      limit = 4;
      syncFavoritesUI();
      updateProjects();
    });
  }

  loadProjects();
}
