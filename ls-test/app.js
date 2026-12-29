//lab 12
// #2

localStorage.clear();
console.log("length:", localStorage.length);

localStorage.setItem("theme", "dark");
localStorage.setItem("lang", "ru");
console.log("length:", localStorage.length);

console.log("theme: ", localStorage.getItem("theme"));
console.log("lang: ", localStorage.getItem("lang"));
console.log("Нет ключа: ", localStorage.getItem("user"));

console.log("key(0):", localStorage.key(0));
console.log("key(1):", localStorage.key(1));

localStorage.removeItem("theme");
console.log("после удаления: ", localStorage.length);

localStorage.clear();
console.log(localStorage.length);

//lab 15 # 8
import { requestJSON } from "../js/api.js";

const base = "https://jsonplaceholder.typicode.com/posts";
const headers = { "Content-Type": "application/json" };
const post = { title: "Demo", body: "Text", userId: 1 };

async function demo() {
  console.log(await requestJSON(base + "/1"));
  for (const method of ["POST", "PUT", "PATCH"]) {
    const url = method === "POST" ? base : base + "/1";
    const body = method === "PATCH" ? { title: "New" } : post;
    const result = await requestJSON(url, {
      method,
      headers,
      body: JSON.stringify(body),
    });
    console.log(method + ":", result);
  }
  console.log(await requestJSON(base + "/1", { method: "DELETE" }));
}
demo().catch(console.error);
