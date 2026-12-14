const projects = [
  {
    id: 1,
    title: "Shop",
    description: "Интернет-магазин с корзиной и оплатой.",
    category: "ecommerce",
    technologies: ["HTML", "CSS", "JS"],
    rating: 4.8,
    year: 2025,
    image: "assets/shop.jpg",
  },
  {
    id: 2,
    title: "Landing",
    description: "Лендинг для продвижения продукта.",
    category: "landing",
    technologies: ["JS", "CSS"],
    rating: 5.0,
    year: 2024,
    image: "assets/landing.jpg",
  },
  {
    id: 3,
    title: "Portfolio",
    description: "Персональный сайт-портфолио разработчика.",
    category: "portfolio",
    technologies: ["HTML", "CSS", "JS"],
    rating: 4.9,
    year: 2025,
    image: "assets/portfolio.jpg",
  },
  {
    id: 4,
    title: "Blog",
    description: "Блог с публикациями и комментариями.",
    category: "blog",
    technologies: ["HTML", "CSS", "JS"],
    rating: 4.7,
    year: 2024,
    image: "assets/blog.jpg",
  },
  {
    id: 5,
    title: "Weather App",
    description: "Приложение для просмотра погоды.",
    category: "application",
    technologies: ["JS", "API", "CSS"],
    rating: 4.6,
    year: 2025,
    image: "assets/weather.jpg",
  },
  {
    id: 6,
    title: "Task Manager",
    description: "Менеджер задач для планирования работы.",
    category: "productivity",
    technologies: ["HTML", "CSS", "JS"],
    rating: 4.9,
    year: 2025,
    image: "assets/tasks.jpg",
  },
  {
    id: 7,
    title: "Chat App",
    description: "Веб-приложение для обмена сообщениями.",
    category: "communication",
    technologies: ["JS", "React", "Firebase"],
    rating: 4.8,
    year: 2026,
    image: "assets/chat.jpg",
  },
  {
    id: 8,
    title: "Music Player",
    description: "Музыкальный плеер с управлением треками.",
    category: "media",
    technologies: ["HTML", "CSS", "JS"],
    rating: 4.5,
    year: 2024,
    image: "assets/music.jpg",
  },
  {
    id: 9,
    title: "Calculator",
    description: "Калькулятор для выполнения математических операций.",
    category: "utility",
    technologies: ["HTML", "CSS", "JS"],
    rating: 4.7,
    year: 2025,
    image: "assets/calculator.jpg",
  },
  {
    id: 10,
    title: "Education Platform",
    description: "Платформа для онлайн-обучения студентов.",
    category: "education",
    technologies: ["React", "CSS", "Firebase"],
    rating: 5.0,
    year: 2026,
    image: "assets/education.jpg",
  },
  {
    id: 11,
    title: "Fitness Tracker",
    description: "Приложение для отслеживания тренировок.",
    category: "fitness",
    technologies: ["JS", "React", "CSS"],
    rating: 4.8,
    year: 2025,
    image: "assets/fitness.jpg",
  },
  {
    id: 12,
    title: "Travel Guide",
    description: "Сервис для поиска интересных туристических мест.",
    category: "travel",
    technologies: ["HTML", "CSS", "JS", "API"],
    rating: 4.9,
    year: 2026,
    image: "assets/travel.jpg",
  },
];

const themeBtn = document.querySelector(".theme-toggle");
console.log(themeBtn);

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

function updateThemeButton() {
  const isDark = document.body.classList.contains("dark");

  themeBtn.textContent = isDark ? "☀" : "☾";
  themeBtn.setAttribute("aria-pressed", String(isDark));
  themeBtn.setAttribute("aria-label", isDark ? "Светлая тема" : "Темная тема");
}

updateThemeButton();

themeBtn.addEventListener("click", (event) => {
  console.log("Тип кнопки: ", event.type);
  console.log("Target кнопки: ", event.target);

  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");

  updateThemeButton();
});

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
  project.technologies.forEach((tech) => {
    const tag = document.createElement("span");
    tag.classList.add("tech-tag");
    tag.textContent = tech;
    techList.appendChild(tag);
  });

  card.appendChild(img);
  card.appendChild(title);
  card.appendChild(desc);
  card.appendChild(rating);
  card.appendChild(year);
  card.appendChild(techList);

  return card;
}

const mappedProjects = projects.map((proj) => proj.title);
console.log(mappedProjects);

const findProjects = projects.find((proj) => proj.id === 5);
console.log(findProjects);
const isExistPorject = projects.find((proj) => proj.id === 50);
console.log(isExistPorject);

const someProjects = projects.some((proj) =>
  proj.technologies.includes("React"),
);
const isSomeProjects = projects.some((proj) =>
  proj.technologies.includes("PHP"),
);
console.log(isSomeProjects);

let limit = 4;
let filtProjects = projects;
let category = "all";
let query = "";
let technology = "all";
let sortedBy = "default";

const showMoreBtn = document.getElementById("show-more");

function renderProjects(projects, limit = 4) {
  const projectList = document.querySelector(".projects-list");

  projectList.textContent = "";

  const visibleProjects = projects.slice(0, limit);

  visibleProjects.forEach((project) => {
    const card = createProjectCard(project);
    projectList.appendChild(card);
  });
}

function showMore() {
  limit += 4;
  updateProjects();
}

showMoreBtn.addEventListener("click", showMore);

function filteredProjects(projects, category = "all") {
  if (category == "all") {
    return projects;
  }

  return projects.filter((project) => project.category === category);
}

const categoryButtons = document.querySelectorAll(".category");
categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => {
      b.classList.remove("active");
    });
    btn.classList.add("active");

    category = btn.dataset.category;
    limit = 4;
    // const filtered = filteredProjects(projects, category);
    // renderProjects(filtered, limit);
    updateProjects();
  });
});

function searchProjects(projects, query = "") {
  const q = query.trim().toLowerCase();

  if (!q) return projects;

  return projects.filter((project) => {
    const titleMatch = project.title.toLowerCase().includes(q);
    const descMatch = project.description.toLowerCase().includes(q);
    return titleMatch || descMatch;
  });
}

const searchInput = document.getElementById("search");
searchInput.addEventListener("input", () => {
  query = searchInput.value;
  //   const result = searchProjects(projects, query);
  //   renderProjects(result);
  limit = 4;
  updateProjects();
});

function filteredByTechnology(projects, technology = "all") {
  if (technology === "all") {
    return projects;
  }

  return projects.filter((project) =>
    project.technologies.includes(technology),
  );
}

const techSelect = document.getElementById("tech");
techSelect.addEventListener("change", () => {
  technology = techSelect.value;
  //   const result = filteredByTechnology(projects, tech);

  //   renderProjects(result);
  limit = 4;
  updateProjects();
});

function sortProjects(projects, sortBy = "default") {
  const result = [...projects];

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

const sortSelect = document.getElementById("sort");
sortSelect.addEventListener("change", () => {
  sortedBy = sortSelect.value;
  //   const sorted = sortProjects(projects, value);
  //   renderProjects(sorted);
  limit = 4;
  updateProjects();
});

function updateCounter(count) {
  const counter = document.getElementById("count");

  const visibleCount = Math.min(count, limit);

  counter.textContent = `Показано ${visibleCount} из ${count}`;
}

function updateEmptyState(projects) {
  const emptyState = document.getElementById("empty-state");
  const showMoreBtn = document.getElementById("show-more");

  const isEmpty = projects.length === 0;

  emptyState.classList.toggle("hidden", !isEmpty);

  showMoreBtn.classList.toggle("hidden", limit >= projects.length);
}

function updateProjects() {
  let result = [...projects];

  result = filteredProjects(result, category);
  result = searchProjects(result, query);
  result = filteredByTechnology(result, technology);
  result = sortProjects(result, sortedBy);

  filtProjects = result;

  renderProjects(result, limit);
  updateCounter(result.length);
  updateEmptyState(result);
}

updateProjects();
