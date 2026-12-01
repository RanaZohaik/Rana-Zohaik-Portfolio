import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, FileText, ArrowUpRight } from "lucide-react";
import { nav, profile } from "../data/site";
import { scrollToId } from "../lib/scroll";
import { useActiveSection } from "../hooks/useActiveSection";
import { useLockScroll } from "../hooks/useLockScroll";
import ThemeSwitcher from "./ThemeSwitcher";

const ids = nav.map((n) => n.id);
const ease = [0.22, 1, 0.36, 1];

function Logo({ onClick }) {
  return (
    <a href="#top" className="logo" onClick={onClick} aria-label={`${profile.name}, back to top`}>
      <span className="logo__mark">RZ</span>
      <span className="logo__name">{profile.name}</span>
    </a>
  );
}

export default function Header({ theme, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const active = useActiveSection(ids);
  useLockScroll(menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    // let the drawer release the scroll lock before scrolling
    setTimeout(() => scrollToId(id), menuOpen ? 120 : 0);
  };

  // The highlight follows the pointer, and rests on the section you are in
  const lit = hovered ?? active;

  return (
    <>
      <motion.header
        className={`header ${scrolled ? "is-scrolled" : ""}`}
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease }}
      >
        <div className="container">
          <div className="header__bar glass">
            <Logo onClick={(e) => go(e, "top")} />

            <nav className="nav" aria-label="Primary" onMouseLeave={() => setHovered(null)}>
              {/* Contact is the "Let's talk" button on the right, so it is not repeated here */}
              {nav.filter((n) => n.id !== "contact").map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  className={`nav__link ${lit === n.id ? "is-lit" : ""}`}
                  onClick={(e) => go(e, n.id)}
                  onMouseEnter={() => setHovered(n.id)}
                  onFocus={() => setHovered(n.id)}
                  onBlur={() => setHovered(null)}
                >
                  {lit === n.id && (
                    <motion.span layoutId="nav-pill" className="nav__pill" transition={{ duration: 0.45, ease }} />
                  )}
                  <span className="nav__label">{n.label}</span>
                </a>
              ))}
            </nav>

            <div className="header__tools">
              <ThemeSwitcher theme={theme} />
              <button type="button" className="btn btn--ghost btn--sm header__resume" onClick={onOpenResume}>
                <FileText size={16} /> Resume
              </button>
              <a
                href="#contact"
                className="btn btn--primary btn--sm header__cta"
                onClick={(e) => go(e, "contact")}
              >
                Let's talk <ArrowUpRight size={16} />
              </a>
              <button
                type="button"
                className="header__burger"
                aria-label="Open menu"
                onClick={() => setMenuOpen(true)}
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="drawer__panel glass glass--strong"
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.4, ease }}
            >
              <div className="drawer__top">
                <Logo onClick={(e) => go(e, "top")} />
                <button type="button" className="header__burger" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
                  <X size={22} />
                </button>
              </div>

              <nav className="drawer__nav" aria-label="Mobile">
                {nav.map((n, i) => (
                  <motion.a
                    key={n.id}
                    href={`#${n.id}`}
                    onClick={(e) => go(e, n.id)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.45, ease }}
                  >
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {n.label}
                  </motion.a>
                ))}
              </nav>

              <div className="drawer__theme">
                <ThemeSwitcher theme={theme} inline />
              </div>

              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  setMenuOpen(false);
                  setTimeout(onOpenResume, 200);
                }}
              >
                <FileText size={16} /> View resume
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
