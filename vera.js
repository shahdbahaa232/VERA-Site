
// dark mode

const themeButton = document.getElementById("theme-toggle");

function updateThemeIcon() {
    const isDark = document.body.classList.contains("dark-mode");

    themeButton.innerHTML = isDark
        ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';

    themeButton.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
}

const savedTheme = localStorage.getItem("vera-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

updateThemeIcon();

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    localStorage.setItem(
        "vera-theme",
        document.body.classList.contains("dark-mode") ? "dark" : "light"
    );

    updateThemeIcon();

});

// menu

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

// button back

const backToTopButton = document.getElementById("back-to-top");
window.addEventListener("scroll", function () {

    if (window.scrollY > 700) {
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

//number counter

const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {

            const counter = entry.target;
            const target = Number(counter.dataset.target);
            const suffix = counter.dataset.suffix;

            let current = 0;
            const duration = 1200;
            const increment = target / (duration / 16);

            const updateCounter = () => {
                current += increment;

                if (current < target) {
                    counter.textContent = Math.ceil(current) + suffix;
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target + suffix;
                }
            };

            updateCounter();

            observer.unobserve(counter);
        }
    });
}, {
    threshold: 0.5
});

counters.forEach(counter => {
    observer.observe(counter);
});
