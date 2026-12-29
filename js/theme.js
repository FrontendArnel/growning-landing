import { getStorage, setStorage } from "./storage.js";

const themeBtn = document.querySelector(".theme-toggle");

export function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);

  if (themeBtn) {
    themeBtn.textContent = dark ? "☀" : "☾";
    themeBtn.setAttribute("aria-pressed", String(dark));
  }
}

export function initTheme() {
  const isDark = getStorage("theme") === "dark";
  applyTheme(isDark);

  if (!themeBtn || themeBtn.dataset.bound === "true") return;
  themeBtn.dataset.bound = "true";

  themeBtn.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    applyTheme(dark);
    setStorage("theme", dark ? "dark" : "light");
  });
}
