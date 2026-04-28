// querySelector, querySelectorAll
// textContent
// setAttribute
// Math.round()
// Math.random()
// addEventListener
// appendChild
// createElement

// querySelector
const title = document.querySelector("p");
console.log(title);

// querySelectorAll
const items = document.querySelectorAll("li");
console.log(items);

// createElement
const p = document.createElement("p");

// textContent
p.textContent = "This is a new paragraph.";

// setAttribute
p.setAttribute("class", "my-text");

// appendChild
document.body.appendChild(p);

// Math.round
let num = 4.7;
console.log(Math.round(num)); // 5

// Math.random
let random = Math.random();
console.log(random);

// addEventListener
const btn = document.querySelector("button");
btn.addEventListener("click", () => {
  alert("Button bosildi!");
});