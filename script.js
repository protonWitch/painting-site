const slidesBox = document.getElementById("slides");
const dotsBox = document.querySelector(".dots");
const carousel = document.querySelector(".carousel");
let slides = [];
let dots = [];
let current = 0;
let timer;

fetch("paintings.json")
  .then((res) => {
    if (!res.ok) throw new Error("Not found");
    return res.json();
  })
  .then(init)
  .catch(() => {
    slidesBox.textContent = "The paintings could not be loaded.";
  });

function init(items) {
  items.forEach((p, i) => {
    const fig = document.createElement("figure");
    fig.className = "slide";
    const img = document.createElement("img");
    img.src = "images/" + encodeURI(p.file);
    img.alt = p.alt || p.title;
    const cap = document.createElement("figcaption");
    cap.textContent = p.title;
    fig.append(img, cap);
    slidesBox.appendChild(fig);

    const dot = document.createElement("button");
    dot.setAttribute("aria-label", "Show painting " + (i + 1));
    dot.addEventListener("click", () => {
      show(i);
      restart();
    });
    dotsBox.appendChild(dot);
  });

  slides = slidesBox.querySelectorAll(".slide");
  dots = dotsBox.querySelectorAll("button");
  if (!slides.length) return;

  document.querySelector(".prev").addEventListener("click", () => {
    show(current - 1);
    restart();
  });
  document.querySelector(".next").addEventListener("click", () => {
    show(current + 1);
    restart();
  });
  carousel.addEventListener("mouseenter", () => clearInterval(timer));
  carousel.addEventListener("mouseleave", start);

  show(0);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) start();
}

function show(i) {
  current = (i + slides.length) % slides.length;
  slides.forEach((s, n) => s.classList.toggle("active", n === current));
  dots.forEach((d, n) => d.classList.toggle("active", n === current));
}
function start() {
  timer = setInterval(() => show(current + 1), 4500);
}
function restart() {
  clearInterval(timer);
  start();
}

document.getElementById("year").textContent = new Date().getFullYear();
