// =========================
// CART
// =========================

let cartCount =
Number(localStorage.getItem("cart")) || 0;

const cartCounter =
document.getElementById("cartCount");

cartCounter.textContent = cartCount;

document.querySelectorAll(".buy")
.forEach(button => {

button.addEventListener("click", () => {

cartCount++;

cartCounter.textContent = cartCount;

localStorage.setItem(
"cart",
cartCount
);

button.innerHTML = "✓ Added";

button.style.transform =
"scale(1.1)";

setTimeout(() => {

button.innerHTML =
"Add To Cart";

button.style.transform =
"scale(1)";

},1000);

createSparkle();

});

});

// =========================
// WISHLIST
// =========================

let wishCount =
Number(localStorage.getItem("wish")) || 0;

const wishCounter =
document.getElementById("wishCount");

wishCounter.textContent =
wishCount;

document.querySelectorAll(".heart")
.forEach(heart => {

heart.addEventListener("click", () => {

if(
heart.classList.contains("liked")
){
heart.classList.remove("liked");
heart.innerHTML = "❤️";

wishCount--;
}
else{
heart.classList.add("liked");
heart.innerHTML = "💖";

wishCount++;
}

wishCounter.textContent =
wishCount;

localStorage.setItem(
"wish",
wishCount
);

});

});

// =========================
// SEARCH
// =========================

const search =
document.getElementById("search");

search.addEventListener("input", () => {

const value =
search.value.toLowerCase();

document
.querySelectorAll(".card")
.forEach(card => {

const name =
card.dataset.name.toLowerCase();

card.style.display =
name.includes(value)
? "block"
: "none";

});

});

// =========================
// DARK MODE
// =========================

const themeBtn =
document.getElementById("themeBtn");

if(
localStorage.getItem("theme")
=== "dark"
){
document.body.classList.add("dark");
themeBtn.innerHTML = "☀️";
}

themeBtn.addEventListener("click", () => {

document.body.classList.toggle(
"dark"
);

if(
document.body.classList.contains(
"dark"
)
){
themeBtn.innerHTML = "☀️";

localStorage.setItem(
"theme",
"dark"
);
}
else{

themeBtn.innerHTML = "🌙";

localStorage.setItem(
"theme",
"light"
);

}

});

// =========================
// AI ASSISTANT
// =========================

document
.querySelector(".floating-ai")
.addEventListener("click", () => {

const tips = [

"✨ Trending today: Dream Laptop",

"💜 Smart Watch is popular",

"🎧 Cloud Headphones are on sale",

"📷 Magic Camera is loved by creators",

"🛒 Add products to your wishlist"

];

const randomTip =
tips[
Math.floor(
Math.random()*tips.length
)
];

alert(randomTip);

});

// =========================
// SPARKLE EFFECT
// =========================

function createSparkle(){

const sparkle =
document.createElement("div");

sparkle.classList.add(
"sparkle"
);

sparkle.style.left =
Math.random()*window.innerWidth
+ "px";

sparkle.style.top =
Math.random()*window.innerHeight
+ "px";

document.body.appendChild(
sparkle
);

setTimeout(() => {

sparkle.remove();

},1000);

}

// =========================
// CARD FLOAT EFFECT
// =========================

document
.querySelectorAll(".card")
.forEach(card => {

card.addEventListener(
"mousemove",
e => {

const rect =
card.getBoundingClientRect();

const x =
e.clientX - rect.left;

const y =
e.clientY - rect.top;

const rotateY =
(x - rect.width/2) / 20;

const rotateX =
-(y - rect.height/2) / 20;

card.style.transform = `
perspective(1000px)
rotateY(${rotateY}deg)
rotateX(${rotateX}deg)
translateY(-10px)
`;

});

card.addEventListener(
"mouseleave",
() => {

card.style.transform =
"perspective(1000px) rotateX(0) rotateY(0)";

});

});

// =========================
// HERO BUTTON
// =========================

document
.querySelector(".hero button")
.addEventListener("click", () => {

window.scrollTo({

top:700,
behavior:"smooth"

});

});