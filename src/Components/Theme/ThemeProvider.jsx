"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export const THEME_KEY = "rbc-theme";
const LIGHT = "rbc";
const DARK = "rbcdark";

const ThemeContext = createContext({ theme: LIGHT, isDark: false, toggleTheme: () => {} });
export const useTheme = () => useContext(ThemeContext);

/** Runs before first paint (see layout.js) so the page never flashes. */
export const themeInitScript = `(function(){try{var s=localStorage.getItem("${THEME_KEY}");var d=s?s==="${DARK}":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",d?"${DARK}":"${LIGHT}")}catch(e){document.documentElement.setAttribute("data-theme","${LIGHT}")}})();`;

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(LIGHT);

  useEffect(() => {
    setTheme(document.documentElement.getAttribute("data-theme") === DARK ? DARK : LIGHT);
    // Follow the OS setting until the visitor picks a theme themselves.
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event) => {
      let saved = null;
      try {
        saved = localStorage.getItem(THEME_KEY);
      } catch {}
      if (!saved) apply(event.matches ? DARK : LIGHT, false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = useCallback((next, remember = true) => {
    document.documentElement.setAttribute("data-theme", next);
    setTheme(next);
    if (remember) {
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {}
    }
  }, []);

  const toggleTheme = useCallback(() => apply(theme === DARK ? LIGHT : DARK), [apply, theme]);
  const isDark = theme === DARK;
  const value = useMemo(() => ({ theme, isDark, toggleTheme }), [theme, isDark, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
