(() => {
  const root = document.documentElement;
  const switcher = document.querySelector(".theme-switcher");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function getSavedMode() {
    try {
      const saved = localStorage.getItem("theme");
      return saved === "light" || saved === "dark" ? saved : "system";
    } catch {
      return "system";
    }
  }

  function saveMode(mode) {
    try {
      if (mode === "system") {
        localStorage.removeItem("theme");
      } else {
        localStorage.setItem("theme", mode);
      }
    } catch {}
  }

  function applyMode(mode) {
    const prefersDark = Boolean(darkQuery && darkQuery.matches);
    const theme = mode === "system" ? (prefersDark ? "dark" : "light") : mode;

    root.dataset.themeMode = mode;
    root.dataset.theme = theme;

    if (switcher) {
      switcher.setAttribute("aria-label", `Theme: ${mode}. Click to switch theme`);
    }
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", theme === "dark" ? "#171815" : "#F8F8F5");
    }
  }

  let currentMode = getSavedMode();
  applyMode(currentMode);

  if (darkQuery) {
    const onSystemChange = () => {
      if (currentMode === "system") applyMode("system");
    };
    if (darkQuery.addEventListener) {
      darkQuery.addEventListener("change", onSystemChange);
    } else if (darkQuery.addListener) {
      darkQuery.addListener(onSystemChange);
    }
  }

  if (switcher) {
    switcher.addEventListener("click", () => {
      const prefersDark = Boolean(darkQuery && darkQuery.matches);
      const firstManual = prefersDark ? "light" : "dark";
      const secondManual = prefersDark ? "dark" : "light";

      currentMode =
        currentMode === "system"
          ? firstManual
          : currentMode === firstManual
            ? secondManual
            : "system";

      saveMode(currentMode);
      applyMode(currentMode);
    });
  }
})();
