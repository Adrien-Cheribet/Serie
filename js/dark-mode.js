(() => {
    const STORAGE_KEY = "drHouseDarkMode";
    const root = document.documentElement;
    const mediaQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

    function getSavedDarkMode() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === "true") return true;
        if (saved === "false") return false;
        return null;
    }

    function getPreferredDarkMode() {
        const saved = getSavedDarkMode();
        if (saved !== null) return saved;
        return mediaQuery ? mediaQuery.matches : false;
    }

    function updateToggleButton(isDark) {
        const toggleBtn = document.getElementById("darkModeToggle");
        if (!toggleBtn) return;

        toggleBtn.setAttribute("aria-pressed", String(isDark));
        toggleBtn.innerHTML = isDark
            ? '<i class="bi bi-sun-fill me-1" aria-hidden="true"></i>Mode clair'
            : '<i class="bi bi-moon-stars-fill me-1" aria-hidden="true"></i>Mode sombre';
    }

    function applyTheme(isDark) {
        const theme = isDark ? "dark" : "light";
        root.setAttribute("data-bs-theme", theme);

        if (document.body) {
            document.body.setAttribute("data-bs-theme", theme);
            document.body.classList.toggle("dark-mode", isDark);
        }

        updateToggleButton(isDark);
    }

    // 1. Applique immédiatement la préférence enregistrée (ou du système)
    applyTheme(getPreferredDarkMode());

    // 2. Synchronise le bouton et branche le clic dès que le HTML de la page est chargé
    document.addEventListener("DOMContentLoaded", () => {
        const currentDark = getPreferredDarkMode();
        applyTheme(currentDark);

        const toggleBtn = document.getElementById("darkModeToggle");
        if (!toggleBtn) return;

        toggleBtn.addEventListener("click", () => {
            const nextDark = root.getAttribute("data-bs-theme") !== "dark";
            localStorage.setItem(STORAGE_KEY, String(nextDark));
            applyTheme(nextDark);
        });
    });

    // 3. Suit les changements système uniquement si aucun choix manuel n'a été enregistré
    if (mediaQuery) {
        const handleSystemChange = (event) => {
            if (getSavedDarkMode() === null) {
                applyTheme(event.matches);
            }
        };

        if (typeof mediaQuery.addEventListener === "function") {
            mediaQuery.addEventListener("change", handleSystemChange);
        } else if (typeof mediaQuery.addListener === "function") {
            mediaQuery.addListener(handleSystemChange);
        }
    }
})();