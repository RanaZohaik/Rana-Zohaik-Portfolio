import { useEffect, useMemo, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, X, Apple } from "lucide-react";
import { RiGithubLine } from "react-icons/ri";
import { projects, CATEGORIES, WAYKIN_APP_STORE_URL } from "../data/projects";
import "./Showcase.css";

const APP_STORE_FALLBACK = "https://apps.apple.com/us/search?term=Waykin";

function linkHref(link) {
  if (link.kind === "appstore") return WAYKIN_APP_STORE_URL || APP_STORE_FALLBACK;
  return link.href;
}

/* ----------------------------- Project card ----------------------------- */

function ProjectCard({ project, index, onOpen }) {
  // Cursor-following spotlight, driven by CSS variables (no React re-render)
  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.button
      layout
      type="button"
      className={`sc-card ${project.featured ? "sc-card--featured" : ""}`}
      style={{ "--accent": project.accent }}
      onMouseMove={handleMove}
      onClick={() => onOpen(project)}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      aria-label={`Open ${project.title}`}
    >
      <span className="sc-card__spot" />

      <div className="sc-card__media">
        {project.fan ? (
          <div className="sc-fan">
            {project.fan.map((src, i) => (
              <img key={i} src={src} alt="" className={`sc-fan__phone sc-fan__phone--${i}`} loading="lazy" />
            ))}
          </div>
        ) : (
          <img src={project.cover} alt={project.title} className="sc-card__img" loading="lazy" />
        )}
        <span className="sc-card__num">{String(index + 1).padStart(2, "0")}</span>
        <span className="sc-card__go">
          <ArrowUpRight size={20} />
        </span>
      </div>

      <div className="sc-card__body">
        <div className="sc-card__meta">
          <span className="sc-pill">{project.category}</span>
          {project.featured && <span className="sc-pill sc-pill--hot">Featured</span>}
        </div>
        <h3 className="sc-card__title">{project.title}</h3>
        <p className="sc-card__tagline">{project.tagline}</p>
        <div className="sc-card__tags">
          {project.stack.slice(0, 4).map((t) => (
            <span key={t}>{t}</span>
          ))}
          {project.stack.length > 4 && <span>+{project.stack.length - 4}</span>}
        </div>
      </div>
    </motion.button>
  );
}

/* ----------------------------- Detail modal ----------------------------- */

function ProjectModal({ project, onClose }) {
  const [slide, setSlide] = useState(0);
  const total = project.gallery.length;
  const current = project.gallery[slide];
  const isPhone = project.device === "phone";

  const go = useCallback((dir) => setSlide((s) => (s + dir + total) % total), [total]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [go, onClose]);

  return (
    <motion.div
      className="sc-modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        className="sc-modal__panel"
        style={{ "--accent": project.accent }}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="sc-modal__close" onClick={onClose} aria-label="Close project">
          <X size={20} />
        </button>

        {/* Gallery */}
        <div className="sc-gallery">
          <div className={`sc-gallery__stage ${isPhone ? "is-phone" : ""}`}>
            <AnimatePresence mode="wait">
              <motion.img
                key={current.src}
                src={current.src}
                alt={current.caption}
                className="sc-gallery__img"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
              />
            </AnimatePresence>

            {total > 1 && (
              <>
                <button className="sc-gallery__arrow sc-gallery__arrow--l" onClick={() => go(-1)} aria-label="Previous picture">
                  <ChevronLeft size={22} />
                </button>
                <button className="sc-gallery__arrow sc-gallery__arrow--r" onClick={() => go(1)} aria-label="Next picture">
                  <ChevronRight size={22} />
                </button>
              </>
            )}
          </div>

          <div className="sc-gallery__bar">
            <span className="sc-gallery__caption">{current.caption}</span>
            {total > 1 && (
              <span className="sc-gallery__count">
                {slide + 1} / {total}
              </span>
            )}
          </div>

          {total > 1 && (
            <div className="sc-gallery__thumbs">
              {project.gallery.map((g, i) => (
                <button
                  key={g.src}
                  className={`sc-thumb ${i === slide ? "is-active" : ""}`}
                  onClick={() => setSlide(i)}
                  aria-label={g.caption}
                >
                  <img src={g.src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="sc-info">
          <div className="sc-info__top">
            {project.icon && <img src={project.icon} alt="" className="sc-info__icon" />}
            <div>
              <span className="sc-pill">{project.category}</span>
              <h2 className="sc-info__title">{project.title}</h2>
            </div>
          </div>
          <p className="sc-info__tagline">{project.tagline}</p>

          {(project.year || project.role || project.status) && (
            <dl className="sc-facts">
              {project.year && (
                <div>
                  <dt>Year</dt>
                  <dd>{project.year}</dd>
                </div>
              )}
              {project.role && (
                <div>
                  <dt>Role</dt>
                  <dd>{project.role}</dd>
                </div>
              )}
              {project.status && (
                <div>
                  <dt>Status</dt>
                  <dd>{project.status}</dd>
                </div>
              )}
            </dl>
          )}

          <p className="sc-info__desc">{project.desc}</p>

          <h4 className="sc-info__h">What it does</h4>
          <ul className="sc-info__list">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          <h4 className="sc-info__h">Built with</h4>
          <div className="sc-info__stack">
            {project.stack.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>

          {project.note && <p className="sc-info__note">{project.note}</p>}

          {project.links.length > 0 && (
            <div className="sc-info__links">
              {project.links.map((l) => (
                <a
                  key={l.label}
                  href={linkHref(l)}
                  target="_blank"
                  rel="noreferrer"
                  className={`sc-btn ${l.kind === "appstore" ? "sc-btn--store" : ""}`}
                >
                  {l.kind === "appstore" ? <Apple size={18} /> : <RiGithubLine size={18} />}
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------ Section ------------------------------ */

export default function Showcase() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null);

  const counts = useMemo(() => {
    const c = { All: projects.length };
    projects.forEach((p) => (c[p.category] = (c[p.category] || 0) + 1));
    return c;
  }, []);

  const visible = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <section className="sc section" id="projects">
      <div className="container">
        <div className="sc-head">
          <motion.span
            className="sc-eyebrow"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Selected work
          </motion.span>
          <motion.h2
            className="sc-title"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Things I've <em>built</em> and shipped
          </motion.h2>
          <p className="sc-sub">
            {projects.length} projects across mobile, restaurant systems, AI and the web. Tap any card for the full story and pictures.
          </p>

          <div className="sc-filters" role="tablist" aria-label="Filter projects">
            {CATEGORIES.filter((c) => counts[c]).map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                className={`sc-filter ${filter === c ? "is-active" : ""}`}
                onClick={() => setFilter(c)}
              >
                {c} <span>{counts[c]}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="sc-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <ProjectCard key={p.id} project={p} index={projects.indexOf(p)} onOpen={setOpen} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>{open && <ProjectModal key={open.id} project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
