"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

const ThemeContext = createContext(null);

// The initial theme is applied before the first paint by the inline script in
// layout.js. Here we only read the "dark" class on <html> and react when it changes.
function subscribe(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

const getSnapshot = () => document.documentElement.classList.contains("dark");

// The server cannot know the visitor's theme; React swaps in the real value
// right after hydration without a mismatch error.
const getServerSnapshot = () => false;

export default function ThemeProvider({ children }) {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Only an explicit click saves a preference. Until then the site follows the
  // operating system setting.
  const toggleTheme = () => {
    const nextIsDark = !isDark;
    document.documentElement.classList.toggle("dark", nextIsDark);
    try {
      localStorage.setItem("theme", nextIsDark ? "dark" : "light");
    } catch {
      // Storage can be blocked (private mode); the toggle still works for this visit.
    }
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  return useContext(ThemeContext);
};
