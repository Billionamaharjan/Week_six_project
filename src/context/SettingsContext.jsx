import { createContext, useContext, useEffect, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [unit, setUnit] = useLocalStorage("skyledger:unit", "C");
  const [theme, setTheme] = useLocalStorage("skyledger:theme", "light");

  // Keep the <html data-theme> attribute in step with the saved preference.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const value = useMemo(
    () => ({
      unit,
      theme,
      toggleUnit: () => setUnit((u) => (u === "C" ? "F" : "C")),
      toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
    }),
    [unit, theme, setUnit, setTheme]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside <SettingsProvider>");
  return ctx;
}
