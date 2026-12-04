//   dark mode

// const themeButton = document.getElementById("theme-toggle");


// const savedTheme = localStorage.getItem("vera-theme");

// if (savedTheme === "dark") {
//     document.body.classList.add("dark-mode");
//     themeButton.textContent = " Light Mode";
// }

// themeButton.addEventListener("click", function () {

//     document.body.classList.toggle("dark-mode");

//     if (document.body.classList.contains("dark-mode")) {

//         localStorage.setItem("vera-theme", "dark");
//         themeButton.textContent = "Light Mode";

//     } else {

//         localStorage.setItem("vera-theme", "light");
//         themeButton.textContent = "Dark Mode";

//     }

// });

// const mainNav = document.getElementById("main-nav");
// const navToggle = document.getElementById("nav-toggle");

// // Open and close menu
// navToggle.addEventListener("click", function () {

//     mainNav.classList.toggle("active");

//     const isOpen = mainNav.classList.contains("active");

//     navToggle.setAttribute("aria-expanded", isOpen);
//     navToggle.setAttribute(
//         "aria-label",
//         isOpen ? "Close navigation menu" : "Open navigation menu"
//     );

//     navToggle.innerHTML = isOpen
//         ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
//         : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';

// });

// // Close menu after clicking a link
// mainNav.querySelectorAll("a").forEach(function (link) {

//     link.addEventListener("click", function () {

//         mainNav.classList.remove("active");

//         navToggle.setAttribute("aria-expanded", "false");
//         navToggle.setAttribute("aria-label", "Open navigation menu");

//         navToggle.innerHTML =
//             '<i class="fa-solid fa-bars" aria-hidden="true"></i>';

//     });

// });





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

// Open and close menu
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

// Close menu after clicking a link
mainNav.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        mainNav.classList.remove("active");

        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation menu");

        navToggle.innerHTML =
            '<i class="fa-solid fa-bars" aria-hidden="true"></i>';

    });

});