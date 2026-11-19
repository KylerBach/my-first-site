// DOM (Document Object Model): Find the theme button and update the page when it is clicked.
document.addEventListener("DOMContentLoaded", function setupThemeSwitcher() {
    const themeButton = document.querySelector("#theme-toggle");
    const themeKey = "my-ai-blog-theme";

    function applyTheme(useDarkMode) {
        // The body class controls the colors, and the label shows the next action.
        document.body.classList.toggle("dark-mode", useDarkMode);
        themeButton.textContent = useDarkMode ? "Switch to light mode" : "Switch to dark mode";
    }

    // Read the saved theme before showing the button.
    try {
        applyTheme(localStorage.getItem(themeKey) === "dark");
    } catch {
        // The switch still works when the browser blocks local storage.
        applyTheme(false);
    }

    themeButton.hidden = false;

    themeButton.addEventListener("click", function () {
        const useDarkMode = !document.body.classList.contains("dark-mode");
        applyTheme(useDarkMode);

        // Use the same preference on Home, About, and Contact.
        try {
            localStorage.setItem(themeKey, useDarkMode ? "dark" : "light");
        } catch {
            // The current page keeps its theme even if saving is unavailable.
        }
    });
});
