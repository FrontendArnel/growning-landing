import { initBlog, loadBlog } from "./blog.js";
import { reload } from "./content.js";
import { initFaq } from "./faq.js";
import { initForm } from "./form.js";
import { initTheme } from "./theme.js";

let booted = false;

async function init() {
  if (booted) return;
  booted = true;

  initTheme();
  initFaq();
  initForm();
  initBlog();

  await Promise.allSettled([reload(), loadBlog()]);
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    () => {
      init().catch(console.error);
    },
    { once: true },
  );
} else {
  init().catch(console.error);
}
