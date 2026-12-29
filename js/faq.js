const faqQuestions = document.querySelectorAll(".faq-question");

export function initFaq() {
  if (!faqQuestions.length) return;

  faqQuestions.forEach((btn) => {
    if (btn.dataset.bound === "true") return;
    btn.dataset.bound = "true";

    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (!item) return;

      const isActive = item.classList.contains("active");

      faqQuestions.forEach((other) => {
        const otherItem = other.closest(".faq-item");
        if (!otherItem) return;
        otherItem.classList.remove("active");
        other.setAttribute("aria-expanded", "false");
        const icon = other.querySelector(".icon");
        if (icon) icon.textContent = "+";
      });

      if (!isActive) {
        item.classList.add("active");
        btn.setAttribute("aria-expanded", "true");
        const icon = btn.querySelector(".icon");
        if (icon) icon.textContent = "-";
      }
    });
  });
}
