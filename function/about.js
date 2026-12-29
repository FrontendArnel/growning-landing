let title = document.querySelector("#AboutTitle");
let age = document.querySelector("#AboutAge");
let profession = document.querySelector("#AboutProff");
let student = document.querySelector("#AboutStudentT");
let city = document.querySelector("#AboutCity");

let AboutName = "Arnel";
let AboutAge = 17;
let AboutProfession = "Frontend developer";
let AboutIsStudent = true;
let project = "Growing Landing";
let AboutStudentT = "Студент";
let AboutCity = "Бишкек";

title.textContent = AboutName;
profession.textContent = AboutProfession;
age.textContent = `${AboutAge} лет`;
student.textContent = AboutStudentT;
city.textContent = AboutCity;

console.log(AboutName, AboutAge, AboutProfession, AboutIsStudent);

const completedProjects = 5;
const newProjects = 2;
const months = 5;
const studyMonths = 6;

const totalProjects = completedProjects + newProjects;
const avgPerMonth = totalProjects / months;

document.querySelector("#StatTotalTitle").textContent = "Всего проектов";
document.querySelector("#StatTotalCount").textContent = totalProjects;
document.querySelector("#StatTotalNote").textContent = "(завершено + новые)";

document.querySelector("#StatDoneTitle").textContent = "Завершено проектов";
document.querySelector("#StatDoneCount").textContent = completedProjects;
document.querySelector("#StatDoneNote").textContent =
  `Добавлено новых: ${newProjects}`;

document.querySelector("#StatAvgTitle").textContent = "В среднем в месяц";
document.querySelector("#StatAvgCount").textContent = avgPerMonth;
document.querySelector("#StatAvgNote").textContent = "проектов в месяц";

document.querySelector("#StatMonthsTitle").textContent = "Месяцев обучения";
document.querySelector("#StatMonthsCount").textContent = studyMonths;
document.querySelector("#StatMonthsNote").textContent =
  "месяцев с начала обучения";

console.log("Всего проектов выполнено:", completedProjects);
console.log("Добавлено новых:", newProjects);
console.log("Всего проектов:", totalProjects);

document.querySelector("#PersonName").textContent = AboutName;
document.querySelector("#PersonProff").textContent =
  AboutProfession.toLowerCase();
document.querySelector("#PersonCity").textContent = AboutCity;
document.querySelector("#PersonAge").textContent = `${AboutAge} лет`;
document.querySelector("#PersonStatus").textContent = AboutIsStudent
  ? "Да"
  : "Нет";
document.querySelector("#AboutInfo").textContent =
  `Я изучаю веб разработку и делаю современные сайты. Интересуюсь веб разработкой, дизайнои и изучением новых технологий`;

document.querySelector("#PersonInfo").textContent =
  `Привет! меня зовут ${AboutName}, я ${AboutProfession}. Я изучаю веб разработку и делаю современные сайты`;
let projects = 5;

projects += 2;
console.log("После += 2:", projects);

projects -= 1;
console.log("После -= 1:", projects);

projects++;
console.log("После ++:", projects);

projects--;
console.log("После --:", projects);

console.log("Среднее за 5 месяцев:", avgPerMonth);

const remainder = totalProjects % 2;
console.log("Остаток от деления 7 на 2:", remainder);

const convertedNumber = Number("5") + 2;
console.log("Number('5') + 2:", convertedNumber);

const convertedString = String(totalProjects);
console.log("Число в строку:", convertedString);
console.log("Тип:", typeof convertedString);

const nameLength = AboutName.length;
console.log("Длина имени:", nameLength);

const projectUpper = project.toUpperCase();
console.log("Название проекта:", projectUpper);

const professionLower = AboutProfession.toLowerCase();
console.log("Профессия:", professionLower);

const sentencePlus = "Меня зовут " + AboutName + ".";
console.log("Конкатенация:", sentencePlus);

const sentenceTemplate = `Я ${AboutName}, мне ${AboutAge} лет, изучаю веб-разработку.`;
console.log("Шаблонная строка:", sentenceTemplate);

console.log("typeof имени:", typeof AboutName);
console.log("typeof возраста:", typeof AboutAge);
console.log("typeof статуса:", typeof AboutIsStudent);
console.log("'23' + 17:", "23" + 17);
console.log("Number('5') + 2:", Number("5") + 2);
console.log("Number('Привет'):", Number("Привет"));
console.log("Проверка результата:", Number.isNaN(Number("Привет")));

const themeBtn = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("theme");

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
