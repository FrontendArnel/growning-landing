const projectCount = 3;
const age = 19;
const experience = 4;
const title = "Arnel";
const job = "веб разработчик";
const userRole = "student";
const isRegistered = true;
const basePrice = 10000;
const projectType = "web";

const error = document.querySelector("#PersonError");

const AboutTitle = document.querySelector("#PersonTitle");
const AboutJob = document.querySelector("#PersonStatus2");
const AboutDesc = document.querySelector("#PersonDesc");
const AboutProject = document.querySelector("#PersonProject");
const AboutExperience = document.querySelector("#PersonExperience");
const AboutYears = document.querySelector("#PersonYears");
const AboutLevel2 = document.querySelector("#PersonLevel2");
const AboutPersonJunior = document.querySelector("#PersonJunior");
const AboutPersonJuniorText = document.querySelector("#PersonJuniorText");

AboutTitle.textContent = title;
AboutJob.textContent = job;
AboutDesc.textContent = `Привет! Я начинающий веб разработчик. Здесь вы можете узнать больше обо мне, моих навыках и проектах`;
AboutProject.textContent = projectCount;
AboutExperience.textContent = experience;
AboutYears.textContent = age;

if (projectCount < 0) {
  error.textContent = "Некорректное количество проектов";
} else if (projectCount === 0) {
  AboutLevel2.textContent = "Нет проектов";
  AboutLevel2.style.color = "gray";
} else if (projectCount >= 11) {
  AboutLevel2.textContent = "Опытный разработчик";
  AboutLevel2.style.color = "green";
} else if (projectCount >= 6) {
  AboutLevel2.textContent = "Продвинутый разработчик";
  AboutLevel2.style.color = "green";
} else if (projectCount >= 3) {
  AboutLevel2.textContent = "Начинающий разработчик";
  AboutLevel2.style.color = "green";
} else {
  AboutLevel2.textContent = "Новичок";
  AboutLevel2.style.color = "green";
}

if (age >= 18 && experience >= 0.5 && projectCount >= 3) {
  AboutPersonJunior.textContent = "✓ Можно получить Junior";
  AboutPersonJuniorText.textContent =
    "возраст ≥ 18, опыт ≥ 6 мес., проектов ≥ 3";
} else {
  AboutPersonJunior.textContent = "Пока нельзя получить Junior";
  AboutPersonJuniorText.textContent = `${title}, вы можете стать Junior разработчиком.`;
}

const UserRoleInput = document.querySelector("#UserRoleInput");
const IsRegisteredInput = document.querySelector("#IsRegisteredInput");
const AgeInput = document.querySelector("#AgeInput");
const BasePriceInput = document.querySelector("#BasePriceInput");
const AccessStatus = document.querySelector("#AccessStatus");
const AccessNote = document.querySelector("#AccessNote");
const DiscountPercent = document.querySelector("#DiscountPercent");
const DiscountSum = document.querySelector("#DiscountSum");
const FinalPrice = document.querySelector("#FinalPrice");
const PriceError = document.querySelector("#PriceError");

UserRoleInput.value = userRole;
IsRegisteredInput.value = isRegistered;
AgeInput.value = age;
BasePriceInput.value = basePrice;

let accessStatus = "";
let accessNote = "";

if (!isRegistered) {
  accessStatus = "Доступ запрещён";
  accessNote = "Сначала зарегистрируйтесь!";
  AccessStatus.style.color = "red";
} else if (age < 18) {
  accessStatus = "Доступ запрещён";
  accessNote = "Только с 18 лет!";
  AccessStatus.style.color = "red";
} else if (userRole === "student" || userRole === "teacher") {
  accessStatus = "Доступ разрешён";
  accessNote = "Совершеннолетний пользователь";
  AccessStatus.style.color = "green";
} else {
  accessStatus = "Доступ запрещён";
  accessNote = "Статус guest";
  AccessStatus.style.color = "red";
}

AccessStatus.textContent = accessStatus;
AccessNote.textContent = accessNote;

let discountPercent = 0;

if (userRole === "student") {
  discountPercent = 30;
} else if (userRole === "teacher") {
  discountPercent = 20;
} else {
  discountPercent = 0;
}

let percentText = "—";
let sumText = "—";
let finalText = "—";
let discountFull = "—";

if (basePrice <= 0) {
  PriceError.textContent = "Некорректная стоимость!";
} else {
  const discountSum = (basePrice * discountPercent) / 100;
  const finalPrice = basePrice - discountSum;
  percentText = `Скидка: ${discountPercent}%`;
  sumText = `Сумма скидки: ${discountSum} сом`;
  finalText = `Итоговая стоимость: ${finalPrice} сом`;
  discountFull = `${discountPercent}% (${discountSum} сом)`;
}

DiscountPercent.textContent = percentText;
DiscountSum.textContent = sumText;
FinalPrice.textContent = finalText;

const ProjectSelect = document.querySelector("#ProjectSelect");
const CategoryName = document.querySelector("#CategoryName");
const CategoryDesc = document.querySelector("#CategoryDesc");
const CategoryExample = document.querySelector("#CategoryExample");

ProjectSelect.value = projectType;
const selectedType = ProjectSelect.value;

let categoryName = "";
let categoryDesc = "";
let categoryExample = "";

switch (selectedType) {
  case "web":
    categoryName = "Веб-сайт";
    categoryDesc = "Создание сайтов и веб-приложений";
    categoryExample = "Интернет-магазин";
    break;
  case "mobile":
    categoryName = "Мобильное приложение";
    categoryDesc = "Приложения для смартфонов";
    categoryExample = "Приложение доставки";
    break;
  case "game":
    categoryName = "Игра";
    categoryDesc = "Разработка компьютерных игр";
    categoryExample = "2D-платформер";
    break;
  case "design":
    categoryName = "UX/UI дизайн";
    categoryDesc = "Дизайн интерфейсов для бизнеса";
    categoryExample = "Макет в Figma";
    break;
  case "other":
    categoryName = "Другое";
    categoryDesc = "Другие цифровые проекты";
    categoryExample = "Собственный проект";
    break;
  default:
    categoryName = "Категория не найдена";
    categoryDesc = "—";
    categoryExample = "—";
}

CategoryName.textContent = categoryName;
CategoryDesc.textContent = categoryDesc;
CategoryExample.textContent = `Пример: ${categoryExample}`;

const FinName = document.querySelector("#FinName");
const FinAge = document.querySelector("#FinAge");
const FinProjects = document.querySelector("#FinProjects");
const FinExperience = document.querySelector("#FinExperience");
const FinLevel = document.querySelector("#FinLevel");
const FinJunior = document.querySelector("#FinJunior");
const FinCategory = document.querySelector("#FinCategory");
const FinDesc = document.querySelector("#FinDesc");
const FinExample = document.querySelector("#FinExample");
const FinAccess = document.querySelector("#FinAccess");
const FinBase = document.querySelector("#FinBase");
const FinDiscount = document.querySelector("#FinDiscount");
const FinFinal = document.querySelector("#FinFinal");
const FinProjectStatus = document.querySelector("#FinProjectStatus");

FinName.textContent = title;

if (age >= 18) {
  FinAge.textContent = `${age} лет (совершеннолетний)`;
} else {
  FinAge.textContent = `${age} лет (несовершеннолетний)`;
}

FinProjects.textContent = projectCount;
FinExperience.textContent = `${experience} лет`;
FinLevel.textContent = AboutLevel2.textContent;

if (age >= 18 && experience >= 0.5 && projectCount >= 3) {
  FinJunior.textContent = "Можно получить";
} else {
  FinJunior.textContent = "Пока нельзя";
}

FinCategory.textContent = categoryName;
FinDesc.textContent = categoryDesc;
FinExample.textContent = categoryExample;
FinAccess.textContent = accessStatus;
FinBase.textContent = `${basePrice} сом`;
FinDiscount.textContent = discountFull;
FinFinal.textContent = finalText;

const projectStatus = projectCount >= 5 ? "Завершён" : "В разработке";
FinProjectStatus.textContent = projectStatus;
