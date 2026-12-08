import React, { useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || "light");
  const dark = theme === "dark";
  const toggle = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("lb-theme", next); } catch {}
    setTheme(next);
  };
  return (
    <button type="button" className="theme-toggle" onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to night mode"}>
      {dark ? "☀️" : "🌙"}
    </button>
  );
}
