import { loadJSON } from "./api.js";

const serviceList = document.querySelector("#services-list");
const skillsList = document.querySelector("#skills-list");
const skillsCount = document.querySelector("#skills-count");

const devName = document.querySelector("#developer-name");
const devPosition = document.querySelector("#developer-position");
const devCity = document.querySelector("#developer-city");
const devEmail = document.querySelector("#developer-email");
const statProjects = document.querySelector("#stat-projects");
const statMonths = document.querySelector("#stat-experience");
const statSkills = document.querySelector("#stat-skills");
const aboutAvailable = document.querySelector("#developer-availability");

export const developer = {
  name: "Arnel",
  position: "Middle developer",
  profess: "Frontend Developer",
  age: 17,
  projectCount: 7,
  monthsLearning: 6,
  isAvailable: false,
  status: "Учусь и работаю",
  skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
  contacts: {
    email: "jojo@gmail.com",
    city: "Bishkek",
    phone: "+996709817530",
    telegram: "@student_demo",
  },
  services: [],
};

let services = [];

function createSkillTag(skill) {
  const span = document.createElement("span");
  span.classList.add("textStyle");
  span.textContent = skill;
  return span;
}

export function renderSkills(skills = developer.skills) {
  if (!skillsList) return;
  skillsList.replaceChildren();

  skills.forEach((skill) => {
    skillsList.appendChild(createSkillTag(skill));
  });
}

function createServiceCard(service, index) {
  const article = document.createElement("article");
  article.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon ?? "•";

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title ?? "";

  const description = document.createElement("p");
  description.textContent = service.description ?? "";

  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "↗";

  article.append(icon, number, title, description, arrow);
  return article;
}

export function renderServices(items = services) {
  if (!serviceList) return;
  serviceList.replaceChildren();

  items.forEach((service, i) => {
    serviceList.appendChild(createServiceCard(service, i));
  });
}

function renderDeveloperInfo() {
  if (devName) devName.textContent = `${developer.name} 👋`;
  if (devPosition) devPosition.textContent = developer.position;
  if (devCity) devCity.textContent = `Город: ${developer.contacts.city}`;
  if (devEmail) devEmail.textContent = `Email: ${developer.contacts.email}`;

  if (statProjects) statProjects.textContent = String(developer.projectCount);
  if (statMonths) statMonths.textContent = String(developer.monthsLearning);
  if (statSkills) statSkills.textContent = String(developer.skills.length);
  if (skillsCount) skillsCount.textContent = String(developer.skills.length);

  if (aboutAvailable) {
    aboutAvailable.textContent = developer.isAvailable
      ? "Открыт к новым проектам"
      : "Сейчас не принимаю проекты";
  }
}

export function setServices(nextServices) {
  const normalized = Array.isArray(nextServices)
    ? nextServices
    : (nextServices?.services ?? []);

  services = normalized;
  developer.services = services;
  renderServices(services);
}

export async function loadServices() {
  if (!serviceList) return services;
  const data = await loadJSON("services.json");
  setServices(data);
  return services;
}

export function initServices() {
  renderDeveloperInfo();
  renderSkills(developer.skills);
  renderServices(developer.services);
}
