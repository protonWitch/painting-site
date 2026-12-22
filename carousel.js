const carousel = document.querySelector(".carousel");
const slides = carousel.querySelectorAll(".slide");
const dotsBox = carousel.querySelector(".dots");
let current = 0;
let timer;

slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", "Show photo " + (i + 1));
  dot.addEventListener("click", () => {
    show(i);
    restart();
  });
  dotsBox.appendChild(dot);
});
const dots = dotsBox.querySelectorAll("button");

function show(i) {
  current = (i + slides.length) % slides.length;
  slides.forEach((s, n) => s.classList.toggle("active", n === current));
  dots.forEach((d, n) => d.classList.toggle("active", n === current));
}
function start() {
  timer = setInterval(() => show(current + 1), 7000);
}
function restart() {
  clearInterval(timer);
  start();
}

carousel.querySelector(".prev").addEventListener("click", () => {
  show(current - 1);
  restart();
});
carousel.querySelector(".next").addEventListener("click", () => {
  show(current + 1);
  restart();
});
carousel.addEventListener("mouseenter", () => clearInterval(timer));
carousel.addEventListener("mouseleave", start);

show(0);
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) start();
