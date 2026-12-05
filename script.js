
// Selecting the theme toggle button

const themeToggle = document.getElementById("themeToggle");

// Adding click event

themeToggle.addEventListener("click", function() {

    // Checking current theme

    const currentTheme = document.documentElement.getAttribute("data-theme");

    // Switching between light and dark mode

    if (currentTheme === "dark") {

        document.documentElement.setAttribute("data-theme", "light");

        themeToggle.innerHTML = "🌙 Dark Mode";

        themeToggle.setAttribute("aria-pressed", "false");

    } else {

        document.documentElement.setAttribute("data-theme", "dark");

        themeToggle.innerHTML = "☀️ Light Mode";

        themeToggle.setAttribute("aria-pressed", "true");

    }

});
