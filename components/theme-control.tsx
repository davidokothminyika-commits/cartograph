"use client";

import { useSyncExternalStore } from "react";

type Theme = "system" | "light" | "dark";

const STORAGE_KEY = "cartograph-theme";
const THEME_CHANGE_EVENT = "cartograph-theme-change";

const themeOptions: Array<{ value: Theme; label: string }> = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

function isTheme(value: string | null): value is Theme {
  return value === "system" || value === "light" || value === "dark";
}

function readStoredTheme(): Theme {
  try {
    const storedTheme = window.localStorage.getItem(STORAGE_KEY);
    return isTheme(storedTheme) ? storedTheme : "system";
  } catch {
    return "system";
  }
}

function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute("data-theme", theme);
}

function getSnapshot(): Theme {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  return isTheme(currentTheme) ? currentTheme : readStoredTheme();
}

function getServerSnapshot(): Theme {
  return "system";
}

function subscribe(onStoreChange: () => void): () => void {
  function handleStorageChange(): void {
    applyTheme(readStoredTheme());
    onStoreChange();
  }

  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", handleStorageChange);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", handleStorageChange);
  };
}

function chooseTheme(nextTheme: Theme): void {
  applyTheme(nextTheme);
  try {
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  } catch {
    // The current page still follows the choice when storage is unavailable.
  }
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

export function ThemeControl() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <fieldset className="theme-control">
      <legend>Theme</legend>
      <div className="theme-options">
        {themeOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={theme === option.value}
            onClick={() => chooseTheme(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
