// HERO SLIDER
let index = 0;
const slides = document.querySelectorAll(".hero img");

function changeSlide() {
    slides.forEach(s => s.classList.remove("active"));
    slides[index].classList.add("active");
    index = (index + 1) % slides.length;
}

setInterval(changeSlide, 3000);
changeSlide();
