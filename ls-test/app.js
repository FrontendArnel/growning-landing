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
