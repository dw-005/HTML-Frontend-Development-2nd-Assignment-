const hamburger = document.getElementById("hamburger");
const navlinks = document.getElementById("navlinks");
const service = document.getElementById("service");

hamburger.addEventListener("click", () => {
    navlinks.classList.toggle("active");
})