import { useSettings } from "../context/SettingsContext";

export default function SettingsBar() {
  const { unit, theme, toggleUnit, toggleTheme } = useSettings();
  return (
    <div className="settings" role="group" aria-label="Display preferences">
      <button type="button" className="toggle" onClick={toggleUnit}>
        Show in {unit === "C" ? "Fahrenheit" : "Celsius"}
      </button>
      <button type="button" className="toggle" onClick={toggleTheme}>
        {theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      </button>
    </div>
  );
}
