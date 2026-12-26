const developer = {
  name: "Arnel",
  position: "Middle developer",
  profess: "Frontend Developer",
  age: 17,
  projectCount: 7,
  monthsLearning: 6,
  isAvailable: false,
  status: "Учусь и работаю",
  middleName: "Silvestor",
  tempNote: "Some information",
  skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
  contacts: {
    email: "jojo@gmail.com",
    city: "Bishkek",
    phone: "+996709817530",
    telegram: "@student_demo",
  },
};

console.log(developer);
console.log(developer.name, developer.profess, developer.status);

console.log(
  typeof developer.name,
  typeof developer.age,
  typeof developer.projectCount,
  typeof developer.isAvailable,
);
//В консоли показываются типы данных разных ключей потому что они имеют разный тип данных, к примеру строка это String, число это Number, false or true = boolean

console.log(
  developer.contacts.email,
  developer.contacts.city,
  developer.contacts.phone,
  developer.contacts.telegram,
);

console.log(developer["name"], developer["contacts"]["city"]);
//различие в том что когда пишется с кавычками то тогда он пытается найти ключ name внутри объекта если нету то просто выведет ошибка а просто без кавычек это мы просто пытаемся вывести значение переменной в консоль

let newProfess = (developer.profess = "Javascript Developer");
let newProjectCount = (developer.projectCount += 1);
let newMonths = (developer["monthsLearning"] = 2);

console.log(
  `Измененная профессия:${newProfess}, Количество проектов:${newProjectCount}, :Измененный месяц обучения${newMonths}`,
);

console.log("portfolioUrl" in developer);
console.log("contacts" in developer);
console.log("email" in developer);

developer.middleName = undefined;
developer.contacts.telegram = null;

console.log(developer.middleName === developer.contacts.telegram);

console.log(developer.tempNote);
delete developer.tempNote;
console.log(developer.tempNote, typeof developer.tempNote);

//lab 9
console.log(developer.skills);
console.log(typeof developer.skills);

console.log(developer.skills[0]);
console.log(developer.skills[2]);
console.log(developer.skills[developer.skills.length - 1]);

let oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Было:", oldSkill, "Стало:", developer.skills[2]);
developer.skills[2] = oldSkill;

let newLength = developer.skills.push("React");
console.log("Новая длина:", newLength, "Добавлен:", "React");

let removedSkill = developer.skills.pop();
console.log("Удалён:", removedSkill, "Длина:", developer.skills.length);

for (let i = 0; i < developer.skills.length; i++) {
  console.log(i, developer.skills[i]);
}

let w = 0;
while (w < developer.skills.length) {
  console.log("while:", w, developer.skills[w]);
  w++;
}

for (const skill of developer.skills) {
  console.log("for...of:", skill);
}

developer.services = [
  {
    icon: "◈",
    title: "Лендинги",
    description: "Современные одностраничные сайты с понятной структурой.",
  },
  {
    icon: "▦",
    title: "Адаптивная вёрстка",
    description: "Аккуратные интерфейсы для телефона, планшета и компьютера.",
  },
  {
    icon: "⌘",
    title: "Интерактивность",
    description: "Кнопки, формы и динамические элементы — скоро на JavaScript.",
  },
];
console.log(developer.services[0].title, developer.services.length);

developer.services.push({
  icon: "⚙",
  title: "Веб-приложения",
  description: "Разработка интерактивных веб-приложений.",
});
console.log(developer.services.length);

let devName = document.querySelector("#developer-name");
let devPosition = document.querySelector("#developer-position");
let devCity = document.querySelector("#developer-city");
let devEmail = document.querySelector("#developer-email");

let statProjects = document.querySelector("#stat-projects");
let statMonths = document.querySelector("#stat-experience");
let statSkills = document.querySelector("#stat-skills");
let aboutAvailable = document.querySelector("#developer-availability");

devName.textContent = `${developer.name} 👋`;
devPosition.textContent = `${developer.position}`;
devCity.textContent = `Город: ${developer.contacts.city}`;
devEmail.textContent = `Email: ${developer.contacts.email}`;

statProjects.textContent = `${developer.projectCount}`;
statMonths.textContent = `${developer.monthsLearning}`;
statSkills.textContent = `${developer.skills.length}`;

if (developer.isAvailable === true) {
  aboutAvailable.textContent = "Открыт к новым проектам";
} else {
  aboutAvailable.textContent = `Сейчас не принимаю проекты`;
}

let skillsCount = document.querySelector("#skills-count");
skillsCount.textContent = developer.skills.length;

// let skillsList = document.querySelector("#skills-list");
// for (let i = 0; i < developer.skills.length; i++) {
//   const span = document.createElement("span");
//   span.textContent = developer.skills[i];
//   span.classList.add("skill");
//   skillsList.appendChild(span);
// }

// let servicesList = document.querySelector("#services-list");
// for (let i = 0; i < developer.services.length; i++) {
//   const card = document.createElement("article");
//   card.classList.add("service-card");

//   const icon = document.createElement("span");
//   icon.classList.add("service-icon");
//   icon.textContent = developer.services[i].icon;

//   const number = document.createElement("span");
//   number.classList.add("card-number");
//   number.textContent = String(i + 1).padStart(2, "0");

//   const title = document.createElement("h3");
//   title.textContent = developer.services[i].title;

//   const description = document.createElement("p");
//   description.textContent = developer.services[i].description;

//   const arrow = document.createElement("span");
//   arrow.classList.add("card-arrow");
//   arrow.textContent = "↗";

//   card.appendChild(icon);
//   card.appendChild(number);
//   card.appendChild(title);
//   card.appendChild(description);
//   card.appendChild(arrow);

//   servicesList.appendChild(card);
// }

//lab 10

function sayHello() {
  console.log("Привет, Growning Landing");
}

sayHello();
sayHello();

function greet(name) {
  console.log(name);
}
greet("Aibek");
greet("Alina");

function calculateTotal(price, quantity) {
  return price * quantity;
}

const total = calculateTotal(500, 3);
console.log(total);

function calculateDiscount(price, percent) {
  return price - (price / percent) * 100;
}

const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice); // 850

function printNumber() {
  console.log(10);
}

function returnNumber() {
  return 10;
}
console.log(printNumber());
console.log(returnNumber());

function getDeveloperInfo() {
  const info = developer.name;
  return info;
}
console.log(getDeveloperInfo());

const getProjectCount = function () {
  return developer.projectCount;
};
console.log(getProjectCount());

const getExperience = () => developer.monthsLearning;
console.log(getExperience());

function first() {
  return "Javascript";
}

const second = function () {
  return "Javascript";
};

const third = () => "Javascript";

console.log(first(), second(), third());

function showSkills(skills) {
  for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
  }
}
showSkills(developer.skills);

function createSkillTag(skill) {
  const span = document.createElement("span");
  span.classList.add("textStyle");
  span.textContent = skill;
  return span;
}

function renderSkills(skills) {
  const container = document.querySelector("#skills-list");
  container.replaceChildren();

  for (let i = 0; i < skills.length; i++) {
    const span = createSkillTag(skills[i]);
    container.appendChild(span);
  }
}

renderSkills(developer.skills);

function createServiceCard(service, i) {
  const article = document.createElement("article");
  article.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon;

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(i + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title;

  const description = document.createElement("p");
  description.textContent = service.description;

  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "↗";

  article.appendChild(icon);
  article.appendChild(number);
  article.appendChild(title);
  article.appendChild(description);
  article.appendChild(arrow);

  return article;
}

function renderServices(services) {
  const serviceList = document.querySelector("#services-list");
  serviceList.replaceChildren();

  for (let i = 0; i < services.length; i++) {
    const article = createServiceCard(services[i], i);
    serviceList.appendChild(article);
  }
}

renderServices(developer.services);

developer.services[1].description = "Aktilek";

renderServices(developer.services);

//lab 11
//Theme change
const themeBtn = document.querySelector(".theme-toggle");
console.log(themeBtn);

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

//lav 14 # 3
function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeBtn.textContent = dark ? "☀" : "☾";
  themeBtn.setAttribute("aria-pressed", String(dark));
}

applyTheme(localStorage.getItem("theme") === "dark");
themeBtn.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  applyTheme(dark);
  localStorage.setItem("theme", dark ? "dark" : "light");
});

//FAQ
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const isActive = item.classList.contains("active");
    faqQuestions.forEach((other) => {
      const otherItem = other.closest(".faq-item");
      otherItem.classList.remove("active");
      other.setAttribute("aria-expanded", "false");
      other.querySelector(".icon").textContent = "+";
    });

    if (!isActive) {
      item.classList.add("active");
      btn.setAttribute("aria-expanded", "true");
      btn.querySelector(".icon").textContent = "-";
    }
  });
});

for (const element of faqQuestions) {
  console.log(element);

  element.addEventListener("click", () => {
    console.log("При клике: ", element.textContent.trim());
  });
}

//Slider
const reviews = [
  {
    text: "Отличный курс для обучения веб-разработке. Все понятно и по шагам!",
    author: "Азамат И.",
    rating: 5,
  },
  {
    text: "Нравится практический подход. Сразу применяю знания на проекте Growning Landing",
    author: "Айгерим Т.",
    rating: 5,
  },
  {
    text: "Удобные уроки и реальные примеры. Рекомендую всем начинающим!",
    author: "Эмир Д.",
    rating: 4,
  },
];

let currentIndex = 0;
let timerId = null;
const currentReview = reviews[currentIndex];
const reviewText = document.querySelector(".testimonial-text");
const authorName = document.querySelector(".author-name");
const ratingEl = document.querySelector(".rating");
const counterEl = document.querySelector(".slider-count");
const btnNext = document.querySelector("#next-review");
const btnPrev = document.querySelector("#prev-review");

function renderSlide() {
  const review = reviews[currentIndex];

  reviewText.textContent = review.text;
  authorName.textContent = review.author;

  ratingEl.innerHTML =
    "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

  counterEl.textContent =
    String(currentIndex + 1).padStart(2, "0") +
    `/ ${reviews.length.toString().padStart(2, "0")}`;
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

btnNext.addEventListener("click", () => {
  nextSlide();
});

btnPrev.addEventListener("click", () => {
  prevSlide();
});
//lab 14 #9-#10
const slider = document.getElementById("reviews");
let intervalId = null;
function startSlider() {
  if (intervalId !== null) return;
  intervalId = setInterval(nextSlide, 5000);
}
function stopSlider() {
  clearInterval(intervalId);
  intervalId = null;
}
slider.addEventListener("mouseenter", stopSlider);
slider.addEventListener("mouseleave", startSlider);
startSlider();

renderSlide();
