//   dark mode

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
