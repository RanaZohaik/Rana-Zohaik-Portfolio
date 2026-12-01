import { useEffect, useState } from "react";

// The initial values are applied to <html> by a script in index.html before first paint,
// so we read them back from the DOM instead of re-deriving them here.
export function useTheme() {
  const root = document.documentElement;
  const [mode, setMode] = useState(root.dataset.theme || "light");
  const [accent, setAccent] = useState(root.dataset.accent || "orange");

  useEffect(() => {
    root.dataset.theme = mode;
    try {
      localStorage.setItem("theme", mode);
    } catch {
      /* storage unavailable: the choice just won't persist */
    }
  }, [mode, root]);

  useEffect(() => {
    root.dataset.accent = accent;
    try {
      localStorage.setItem("accent", accent);
    } catch {
      /* storage unavailable */
    }
  }, [accent, root]);

  return { mode, setMode, accent, setAccent };
}
