const themeToggle = document.getElementById("themeToggle");

const setTheme = (mode) => {
    if (mode === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀";
        themeToggle.setAttribute("aria-label", "Switch to light theme");
        themeToggle.setAttribute("title", "Switch to light theme");
        themeToggle.setAttribute("aria-pressed", "true");
    } else {
        document.body.classList.remove("dark-mode");
        themeToggle.textContent = "☾";
        themeToggle.setAttribute("aria-label", "Switch to dark theme");
        themeToggle.setAttribute("title", "Switch to dark theme");
        themeToggle.setAttribute("aria-pressed", "false");
    }
    localStorage.setItem("theme", mode);
};

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const isDark = document.body.classList.contains("dark-mode");
        setTheme(isDark ? "light" : "dark");
    });

    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
}
