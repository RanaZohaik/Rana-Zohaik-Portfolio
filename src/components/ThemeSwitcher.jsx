import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Moon, Palette, Sun } from "lucide-react";
import { accents } from "../data/site";

function Controls({ theme }) {
  const { mode, setMode, accent, setAccent } = theme;
  return (
    <div className="tsw__controls">
      <div className="tsw__group">
        <span className="tsw__label">Mode</span>
        <div className="seg" data-value={mode} role="group" aria-label="Colour mode">
          <span className="seg__pill" aria-hidden="true" />
          <button type="button" aria-pressed={mode === "light"} onClick={() => setMode("light")}>
            <Sun size={15} /> Light
          </button>
          <button type="button" aria-pressed={mode === "dark"} onClick={() => setMode("dark")}>
            <Moon size={15} /> Dark
          </button>
        </div>
      </div>

      <div className="tsw__group">
        <span className="tsw__label">Colour</span>
        <div className="swatches" role="group" aria-label="Accent colour">
          {accents.map((a) => (
            <button
              key={a.id}
              type="button"
              className="swatch"
              style={{ "--sw": a.swatch }}
              aria-pressed={accent === a.id}
              onClick={() => setAccent(a.id)}
            >
              <span className="swatch__dot">
                <Check size={16} strokeWidth={3} />
              </span>
              <span className="swatch__name">{a.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ThemeSwitcher({ theme, inline = false }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (inline) return <Controls theme={theme} />;

  return (
    <div className="tsw" ref={ref}>
      <button
        type="button"
        className="tsw__btn"
        aria-label="Change colours"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <Palette size={18} />
        <span className="tsw__current" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="tsw__panel glass glass--strong"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <Controls theme={theme} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
