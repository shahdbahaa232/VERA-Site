
// dark mode

const themeButton = document.getElementById("theme-toggle");


const savedTheme = localStorage.getItem("vera-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeButton.textContent = " Light Mode";
}

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        localStorage.setItem("vera-theme", "dark");
        themeButton.textContent = "Light Mode";

    } else {

        localStorage.setItem("vera-theme", "light");
        themeButton.textContent = "Dark Mode";

    }

});

const mainNav = document.getElementById("main-nav");
const navToggle = document.getElementById("nav-toggle");

navToggle.addEventListener("click", function () {

    mainNav.classList.toggle("active");

    const isOpen = mainNav.classList.contains("active");

    navToggle.setAttribute("aria-expanded", isOpen);
    navToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    navToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';

});
mainNav.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        mainNav.classList.remove("active");

        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation menu");

        navToggle.innerHTML =
            '<i class="fa-solid fa-bars" aria-hidden="true"></i>';

    });

});
const backToTopButton = document.getElementById("back-to-top");

// Show the button after scrolling down
window.addEventListener("scroll", function () {

    if (window.scrollY > 500) {
        backToTopButton.classList.add("show");
    } else {
        backToTopButton.classList.remove("show");
    }

});
backToTopButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});