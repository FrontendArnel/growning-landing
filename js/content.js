import { loadJSON } from "./api.js";
import { initProjects, loadProjects } from "./projects.js";
import { initReviews, setReviews } from "./reviews.js";
import { initServices, setServices } from "./services.js";

let initialized = false;

export async function reload() {
  if (!initialized) {
    initServices();
    initReviews();
    initProjects();
    initialized = true;
  }

  const [projectsRes, servicesRes, reviewsRes] = await Promise.allSettled([
    loadProjects(),
    loadJSON("services.json"),
    loadJSON("reviews.json"),
  ]);

  if (servicesRes.status === "fulfilled") {
    setServices(servicesRes.value);
  } else {
    console.error("Ошибка загрузки услуг:", servicesRes.reason);
  }

  if (reviewsRes.status === "fulfilled") {
    setReviews(reviewsRes.value);
  } else {
    console.error("Ошибка загрузки отзывов:", reviewsRes.reason);
  }

  if (projectsRes.status === "rejected") {
    console.error("Ошибка загрузки проектов:", projectsRes.reason);
  }
}
