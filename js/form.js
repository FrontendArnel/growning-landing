import { getStorage, removeStorage, setStorage } from "./storage.js";

const form = document.getElementById("contact-form");
const serviceSelect = document.getElementById("service");
const message = document.getElementById("message");
const count = document.getElementById("text-count");
const nameInput = document.getElementById("name");
const nameError = document.getElementById("name-error");
const orderButton = document.querySelector(".order-btn");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");
const phoneInput = document.getElementById("phone");
const phoneError = document.getElementById("phone-error");
const messageArea = document.getElementById("message");
const messageError = document.getElementById("message-error");
const serviceError = document.getElementById("service-error");
const checkedInput = document.getElementById("agreement");
const checkedError = document.getElementById("agreement-error");
const success = document.getElementById("success");
const statusForm = document.querySelector("#form-status");
const spinner = statusForm?.querySelector(".spinner");
const statusText = document.querySelector("#status-text");

let sending = false;

function showError(input, errorElement, text) {
  input?.classList.add("input-error");
  if (errorElement) errorElement.textContent = text;
}

function clearError(input, errorElement) {
  input?.classList.remove("input-error");
  if (errorElement) errorElement.textContent = "";
}

function clearValidation() {
  clearError(nameInput, nameError);
  clearError(phoneInput, phoneError);
  clearError(emailInput, emailError);
  clearError(messageArea, messageError);
  clearError(serviceSelect, serviceError);
  clearError(checkedInput, checkedError);
}

function setState(type, text = "") {
  if (!statusForm) return;
  statusForm.classList.remove("loading", "success", "error");
  statusForm.classList.add(type);
  statusForm.hidden = false;
  if (spinner) spinner.hidden = type !== "loading";
  if (statusText) statusText.textContent = text;
  if (orderButton) orderButton.disabled = type === "loading";
}

function updateTextCounter() {
  if (count && messageArea) {
    count.textContent = String(messageArea.value.length);
  }
}

function validateEmail() {
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const valid = emailRe.test((emailInput?.value ?? "").trim());
  if (!valid) {
    showError(emailInput, emailError, "Введите корректный email");
    return false;
  }
  clearError(emailInput, emailError);
  return true;
}

function validatePhone() {
  const value = (phoneInput?.value ?? "").trim().replace(/[\s()-]/g, "");
  const phoneRe = /^\+996\d{9}$/;
  if (!phoneRe.test(value)) {
    showError(phoneInput, phoneError, "Некорректный номер телефона");
    return false;
  }
  clearError(phoneInput, phoneError);
  return true;
}

function validateName() {
  const value = (nameInput?.value ?? "").trim();
  const nameRe = /^[А-ЯЁӨҮҢа-яёөүң]+(?:[- ][А-ЯЁӨҮҢа-яёөүң]+)*$/u;
  if (value.length < 2 || value.length > 50 || !nameRe.test(value)) {
    showError(nameInput, nameError, "Введите корректное имя");
    return false;
  }
  clearError(nameInput, nameError);
  return true;
}

function validateMessage() {
  const value = (messageArea?.value ?? "").trim();
  if (value.length < 10 || value.length > 500) {
    showError(
      messageArea,
      messageError,
      "Сообщение должно содержать от 10 до 500 символов",
    );
    return false;
  }
  clearError(messageArea, messageError);
  return true;
}

function validateServices() {
  if (!serviceSelect?.value) {
    showError(serviceSelect, serviceError, "Выберите услугу");
    return false;
  }
  clearError(serviceSelect, serviceError);
  return true;
}

function validateCheckedStatus() {
  if (!checkedInput?.checked) {
    showError(checkedInput, checkedError, "Поставьте галочку");
    return false;
  }
  clearError(checkedInput, checkedError);
  return true;
}

function sendForm(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const ok = Math.random() > 0.3;
      if (ok) resolve({ id: Date.now(), ...data });
      else reject(new Error("Не удалось отправить форму"));
    }, 1500);
  });
}

export function initForm() {
  if (!form) return;

  if (messageArea) {
    messageArea.value = getStorage("draft", "");
    updateTextCounter();
  }

  if (document.body.dataset.orderBound !== "true") {
    document.body.dataset.orderBound = "true";
    document.addEventListener("project:order", (e) => {
      const service = e.detail?.service;
      if (serviceSelect && service) serviceSelect.value = service;
      form.scrollIntoView({ behavior: "smooth", block: "center" });
      nameInput?.focus();
    });
  }

  if (message && message.dataset.bound !== "true") {
    message.dataset.bound = "true";
    message.addEventListener("input", () => {
      setStorage("draft", message.value);
      updateTextCounter();
    });
  }

  if (phoneInput && phoneInput.dataset.bound !== "true") {
    phoneInput.dataset.bound = "true";
    phoneInput.addEventListener("input", () => {
      let digits = phoneInput.value.replace(/\D/g, "");
      if (digits.startsWith("996")) digits = digits.slice(3);
      digits = digits.slice(0, 9);

      let formatted = "+996";
      if (digits.length > 0) formatted += `(${digits.slice(0, 3)}`;
      if (digits.length > 3) formatted += `)${digits.slice(3, 6)}`;
      if (digits.length > 6) formatted += `-${digits.slice(6, 9)}`;

      phoneInput.value = formatted;
      if (phoneError) {
        phoneError.textContent = digits.length === 0 ? "" : "Введите 9 цифр";
      }
    });
  }

  if (form.dataset.bound !== "true") {
    form.dataset.bound = "true";
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (sending) return;

      const checks = [
        validateName(),
        validateEmail(),
        validatePhone(),
        validateServices(),
        validateMessage(),
        validateCheckedStatus(),
      ];
      if (success) success.textContent = "";
      if (!checks.every(Boolean)) return;

      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      data.agreement = formData.has("agreement");

      sending = true;
      if (orderButton) orderButton.disabled = true;
      setState("loading", "Отправляем...");

      try {
        const result = await sendForm(data);
        form.reset();
        clearValidation();
        updateTextCounter();
        removeStorage("draft");
        setState("success", `Заявка #${result.id} отправлена`);
      } catch (err) {
        setState("error", err?.message || "Ошибка отправки");
      } finally {
        sending = false;
        if (orderButton) orderButton.disabled = false;
      }
    });
  }
}
