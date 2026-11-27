"use strict";

const themeStorageKey = "sk-portfolio-theme";
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

function readThemePreference() {
  try {
    const savedTheme = localStorage.getItem(themeStorageKey);
    return savedTheme === "light" || savedTheme === "dark" ? savedTheme : null;
  } catch {
    // Restricted browser settings can block storage. The theme still works for this visit.
    return null;
  }
}

let chosenTheme = readThemePreference();

function applyTheme() {
  const theme = chosenTheme ?? (systemTheme.matches ? "dark" : "light");
  document.documentElement.dataset.theme = theme;
  return theme;
}

applyTheme();

function startThemeControl() {
  const themeButton = document.querySelector("#theme-toggle");

  function refreshThemeControl() {
    const theme = applyTheme();
    themeButton.setAttribute("aria-pressed", String(theme === "dark"));
  }

  refreshThemeControl();
  themeButton.hidden = false;
  themeButton.addEventListener("click", () => {
    chosenTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(themeStorageKey, chosenTheme);
    } catch {
      // Keep the in-memory choice when the browser cannot save it.
    }
    refreshThemeControl();
  });
  systemTheme.addEventListener("change", refreshThemeControl);
}

function startMobileNavigation() {
  const header = document.querySelector("#site-header");
  const menuButton = document.querySelector("#menu-toggle");
  const navigation = document.querySelector("#site-navigation");
  // Match the mobile navigation breakpoint in styles.css.
  const mobileLayout = window.matchMedia("(max-width: 52rem)");

  function setMenuOpen(isOpen) {
    menuButton.setAttribute("aria-expanded", String(isOpen));
  }

  menuButton.hidden = false;
  header.dataset.menuReady = "";

  menuButton.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
  });

  header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileLayout.matches && menuButton.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  navigation.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    setMenuOpen(false);
    // Let the native link scroll first so it does not reset the heading's focus.
    const destination = document.getElementById(link.hash.slice(1));
    const heading = destination?.querySelector("h2");
    if (heading) window.requestAnimationFrame(() => heading.focus({ preventScroll: true }));
  });

  mobileLayout.addEventListener("change", () => {
    // Keep a focused navigation link visible when resizing to the compact layout.
    setMenuOpen(mobileLayout.matches && navigation.contains(document.activeElement));
  });
}

function startScrollEffects() {
  const motionAllowed = window.matchMedia("(prefers-reduced-motion: no-preference)");
  if (!motionAllowed.matches || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-revealed");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -32px 0px" });

  // The content stays visible regardless of whether these animations can run.
  document.querySelectorAll("[data-reveal]").forEach((section) => observer.observe(section));
}

document.addEventListener("DOMContentLoaded", () => {
  startThemeControl();
  startMobileNavigation();
  startScrollEffects();
});
