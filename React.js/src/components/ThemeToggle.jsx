import { useEffect, useState } from "react";

const THEMES = ["light", "dark", "cupcake"];

export default function ThemeToggle({ className = "" }) {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || THEMES[0]
  );

  // Update atribut data-theme + simpan ke localStorage
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <select
      className={`select select-bordered select-sm ${className}`}
      value={theme}
      onChange={(e) => setTheme(e.target.value)}
      aria-label="Pilih tema"
    >
      {THEMES.map((t) => (
        <option key={t} value={t}>
          {t.charAt(0).toUpperCase() + t.slice(1)}
        </option>
      ))}
    </select>
  );
}
