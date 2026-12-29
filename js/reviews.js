import { loadJSON } from "./api.js";

const slider = document.getElementById("reviews");
const reviewText = document.querySelector(".testimonial-text");
const authorName = document.querySelector(".author-name");
const ratingEl = document.querySelector(".rating");
const counterEl = document.querySelector(".slider-count");
const btnNext = document.querySelector("#next-review");
const btnPrev = document.querySelector("#prev-review");

let reviews = [];
let currentIndex = 0;
let intervalId = null;

function renderSlide() {
  if (!reviewText || !authorName || !ratingEl || !counterEl) return;

  if (reviews.length === 0) {
    reviewText.textContent = "Отзывов пока нет.";
    authorName.textContent = "";
    ratingEl.textContent = "";
    counterEl.textContent = "00 / 00";
    return;
  }

  const review = reviews[currentIndex];
  const rating = Math.max(0, Math.min(5, Number(review.rating) || 0));

  reviewText.textContent = review.text ?? "";
  authorName.textContent = review.author ?? "";
  ratingEl.textContent = "★".repeat(rating) + "☆".repeat(5 - rating);
  counterEl.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(reviews.length).padStart(2, "0")}`;
}

function nextSlide() {
  if (!reviews.length) return;
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

function prevSlide() {
  if (!reviews.length) return;
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

export function startSlider() {
  if (intervalId !== null || reviews.length <= 1) return;
  intervalId = setInterval(nextSlide, 5000);
}

export function stopSlider() {
  if (intervalId === null) return;
  clearInterval(intervalId);
  intervalId = null;
}

export function setReviews(nextReviews) {
  reviews = Array.isArray(nextReviews) ? nextReviews : [];
  currentIndex = 0;
  stopSlider();
  renderSlide();
  startSlider();
}

export async function loadReviews() {
  if (!slider) return reviews;
  const data = await loadJSON("reviews.json");
  setReviews(data);
  return reviews;
}

export function initReviews() {
  if (!slider) return;

  if (btnNext && btnNext.dataset.bound !== "true") {
    btnNext.dataset.bound = "true";
    btnNext.addEventListener("click", nextSlide);
  }

  if (btnPrev && btnPrev.dataset.bound !== "true") {
    btnPrev.dataset.bound = "true";
    btnPrev.addEventListener("click", prevSlide);
  }

  if (slider.dataset.bound !== "true") {
    slider.dataset.bound = "true";
    slider.addEventListener("mouseenter", stopSlider);
    slider.addEventListener("mouseleave", startSlider);
  }

  renderSlide();
}
