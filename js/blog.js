import { requestJSON } from "../js/api.js";

const BASE_URL = "https://jsonplaceholder.typicode.com";

const blogList = document.getElementById("blog-list");
const blogStatus = document.getElementById("blog-status");
const blogRetry = document.getElementById("blog-retry");
const blogMoreBtn = document.getElementById("blog-more");
const searchInput = document.getElementById("blog-search");
const authorSelect = document.getElementById("blog-author");

let limit = 6;
let posts = [];
let users = [];
let query = "";
let selectedAuthor = "all";
let isLoadingBlog = false;

const commentCache = new Map();
const commentLoading = new Set();

function setBlogState(state, message = "") {
  if (!blogStatus || !blogList) return;

  if (state === "loading") {
    blogStatus.hidden = false;
    blogStatus.dataset.state = "loading";
    blogStatus.textContent = "Загрузка статей...";
    blogList.hidden = true;
    if (blogRetry) blogRetry.hidden = true;
    if (blogMoreBtn) blogMoreBtn.hidden = true;
    return;
  }

  if (state === "error") {
    blogStatus.hidden = false;
    blogStatus.dataset.state = "error";
    blogStatus.textContent = message || "Ошибка загрузки блога";
    blogList.hidden = true;
    blogList.replaceChildren();
    if (blogRetry) blogRetry.hidden = false;
    if (blogMoreBtn) blogMoreBtn.hidden = true;
    return;
  }

  if (state === "empty") {
    blogStatus.hidden = false;
    blogStatus.dataset.state = "empty";
    blogStatus.textContent = message || "Статей не найдено";
    blogList.hidden = true;
    blogList.replaceChildren();
    if (blogRetry) blogRetry.hidden = true;
    if (blogMoreBtn) blogMoreBtn.hidden = true;
    return;
  }

  blogStatus.hidden = true;
  blogStatus.textContent = "";
  delete blogStatus.dataset.state;
  blogList.hidden = false;
  if (blogRetry) blogRetry.hidden = true;
}

function populateAuthorSelect(authors) {
  if (!authorSelect) return;

  const currentValue = selectedAuthor;
  authorSelect.replaceChildren();

  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "Все авторы";
  authorSelect.append(allOption);

  authors.forEach((user) => {
    const option = document.createElement("option");
    option.value = String(user.id);
    option.textContent = user.name;
    authorSelect.append(option);
  });

  authorSelect.value = currentValue;
}

function filterBlogs(items, searchQuery = "", authorId = "all") {
  const q = searchQuery.trim().toLowerCase();

  return items.filter((post) => {
    const titleMatch =
      !q ||
      String(post.title ?? "")
        .toLowerCase()
        .includes(q);
    const authorMatch = authorId === "all" || post.userId === Number(authorId);
    return titleMatch && authorMatch;
  });
}

async function loadComments(postId) {
  return requestJSON(`${BASE_URL}/posts/${postId}/comments`);
}

function renderComments(container, comments) {
  container.replaceChildren();

  if (!Array.isArray(comments) || comments.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "Комментариев пока нет";
    container.append(empty);
    return;
  }

  for (const comment of comments) {
    const item = document.createElement("div");
    item.className = "blog-comment-item";

    const author = document.createElement("strong");
    author.textContent = comment.name ?? "";

    const body = document.createElement("p");
    body.textContent = comment.body ?? "";

    item.append(author, body);
    container.append(item);
  }
}

function createBlogCard(post, author) {
  const card = document.createElement("article");
  card.className = "blog-card";

  const title = document.createElement("h3");
  title.textContent = post.title;

  const text = document.createElement("p");
  text.textContent = `${String(post.body ?? "").slice(0, 120)}...`;

  const authorName = author?.name ?? "Неизвестный автор";

  const authorWrap = document.createElement("div");
  authorWrap.className = "blog-author";

  const avatar = document.createElement("span");
  avatar.className = "avatar";
  avatar.textContent = authorName[0] ?? "?";

  const name = document.createElement("span");
  name.textContent = authorName;

  const readMore = document.createElement("button");
  readMore.className = "readMore-btn";
  readMore.textContent = "Читать подробнее";
  readMore.type = "button";

  const commentsBox = document.createElement("div");
  commentsBox.className = "blog-comments";
  commentsBox.hidden = true;

  async function fetchAndRenderComments() {
    if (commentLoading.has(post.id)) return;

    commentLoading.add(post.id);
    readMore.disabled = true;
    commentsBox.textContent = "Загрузка комментариев...";

    try {
      const comments = await loadComments(post.id);
      commentCache.set(post.id, comments);
      renderComments(commentsBox, comments);
    } catch (err) {
      commentsBox.replaceChildren();
      const msg = document.createElement("p");
      msg.textContent = err.message || "Не удалось загрузить комментарии";

      const retryBtn = document.createElement("button");
      retryBtn.type = "button";
      retryBtn.textContent = "Повторить";
      retryBtn.addEventListener("click", fetchAndRenderComments);

      commentsBox.append(msg, retryBtn);
    } finally {
      commentLoading.delete(post.id);
      readMore.disabled = false;
    }
  }

  readMore.addEventListener("click", async () => {
    if (!commentsBox.hidden) {
      commentsBox.hidden = true;
      readMore.textContent = "Читать подробнее";
      return;
    }

    commentsBox.hidden = false;
    readMore.textContent = "Скрыть комментарии";

    if (commentCache.has(post.id)) {
      renderComments(commentsBox, commentCache.get(post.id));
      return;
    }

    await fetchAndRenderComments();
  });

  authorWrap.append(avatar, name);
  card.append(title, text, authorWrap, readMore, commentsBox);
  return card;
}

function renderBlog() {
  if (!blogList) return;

  const filtered = filterBlogs(posts, query, selectedAuthor);

  if (filtered.length === 0) {
    setBlogState("empty", "Ничего не найдено");
    return;
  }

  const visibleBlogs = filtered.slice(0, limit);
  blogList.replaceChildren();

  visibleBlogs.forEach((post) => {
    const author = users.find((u) => u.id === post.userId);
    blogList.append(createBlogCard(post, author));
  });

  setBlogState("success");

  if (blogMoreBtn) {
    blogMoreBtn.hidden = limit >= filtered.length;
  }
}

export async function loadBlog() {
  if (!blogList || isLoadingBlog) return;
  isLoadingBlog = true;

  if (blogRetry) blogRetry.disabled = true;
  setBlogState("loading");

  try {
    const [loadedPosts, loadedUsers] = await Promise.all([
      requestJSON(`${BASE_URL}/posts`),
      requestJSON(`${BASE_URL}/users`),
    ]);

    posts = Array.isArray(loadedPosts) ? loadedPosts : [];
    users = Array.isArray(loadedUsers) ? loadedUsers : [];

    populateAuthorSelect(users);
    renderBlog();
  } catch (err) {
    console.error(err);
    setBlogState("error", err.message || "Ошибка загрузки");
  } finally {
    isLoadingBlog = false;
    if (blogRetry) blogRetry.disabled = false;
  }
}

export async function initBlog() {
  if (!blogList) return;

  if (blogMoreBtn && blogMoreBtn.dataset.bound !== "true") {
    blogMoreBtn.dataset.bound = "true";
    blogMoreBtn.addEventListener("click", () => {
      limit += 6;
      renderBlog();
    });
  }

  if (searchInput && searchInput.dataset.bound !== "true") {
    searchInput.dataset.bound = "true";
    searchInput.addEventListener("input", () => {
      query = searchInput.value;
      limit = 6;
      renderBlog();
    });
  }

  if (authorSelect && authorSelect.dataset.bound !== "true") {
    authorSelect.dataset.bound = "true";
    authorSelect.addEventListener("change", () => {
      selectedAuthor = authorSelect.value;
      limit = 6;
      renderBlog();
    });
  }

  if (blogRetry && blogRetry.dataset.bound !== "true") {
    blogRetry.dataset.bound = "true";
    blogRetry.addEventListener("click", loadBlog);
  }

  await loadBlog();
}
