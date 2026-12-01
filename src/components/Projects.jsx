import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, X, Apple } from "lucide-react";
import { RiGithubLine } from "react-icons/ri";
import { CATEGORIES, WAYKIN_APP_STORE_URL, projects } from "../data/projects";
import { useLockScroll } from "../hooks/useLockScroll";
import Reveal from "./Reveal";

const APP_STORE_FALLBACK = "https://apps.apple.com/us/search?term=Waykin";
const ease = [0.22, 1, 0.36, 1];

const hrefFor = (link) => (link.kind === "appstore" ? WAYKIN_APP_STORE_URL || APP_STORE_FALLBACK : link.href);

/* ------------------------------ Card ------------------------------ */

function ProjectCard({ project, index, onOpen }) {
  return (
    <motion.button
      layout
      type="button"
      className="card glass"
      onClick={() => onOpen(project)}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease, layout: { duration: 0.55, ease } }}
      aria-label={`Open ${project.title}`}
    >
      <div className="card__media">
        {project.fan ? (
          <div className="card__fan">
            {project.fan.map((src, i) => (
              <img key={i} src={src} alt="" className={`card__phone card__phone--${i}`} loading="lazy" />
            ))}
          </div>
        ) : (
          <img src={project.cover} alt={project.title} className="card__img" loading="lazy" />
        )}
        <span className="card__index">{String(index + 1).padStart(2, "0")}</span>
      </div>

      <div className="card__body">
        <span className="chip">{project.category}</span>
        <h3 className="card__title">{project.title}</h3>
        <p className="card__tagline">{project.tagline}</p>

        <div className="card__foot">
          <ul className="card__tags">
            {project.stack.slice(0, 3).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <span className="card__go" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

/* ------------------------------ Modal ------------------------------ */

function ProjectModal({ project, onClose }) {
  const [slide, setSlide] = useState(0);
  const total = project.gallery.length;
  const current = project.gallery[slide];
  const isPhone = project.device === "phone";
  useLockScroll(true);

  const go = useCallback((dir) => setSlide((s) => (s + dir + total) % total), [total]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  return (
    <motion.div
      className="modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <motion.div
        className="modal__panel project glass glass--strong"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 36, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.45, ease }}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close project">
          <X size={20} />
        </button>

        <div className="project__gallery">
          <div className={`project__stage ${isPhone ? "is-phone" : ""}`}>
            <AnimatePresence mode="wait">
              <motion.img
                key={current.src}
                src={current.src}
                alt={current.caption}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.3, ease }}
              />
            </AnimatePresence>

            {total > 1 && (
              <>
                <button type="button" className="project__arrow project__arrow--l" onClick={() => go(-1)} aria-label="Previous picture">
                  <ChevronLeft size={22} />
                </button>
                <button type="button" className="project__arrow project__arrow--r" onClick={() => go(1)} aria-label="Next picture">
                  <ChevronRight size={22} />
                </button>
              </>
            )}
          </div>

          <div className="project__bar">
            <span>{current.caption}</span>
            {total > 1 && (
              <span className="project__count">
                {slide + 1} / {total}
              </span>
            )}
          </div>

          {total > 1 && (
            <div className="project__thumbs">
              {project.gallery.map((g, i) => (
                <button
                  key={g.src}
                  type="button"
                  className={`thumb ${i === slide ? "is-active" : ""}`}
                  onClick={() => setSlide(i)}
                  aria-label={g.caption}
                >
                  <img src={g.src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="project__info">
          <div className="project__top">
            {project.icon && <img src={project.icon} alt="" className="project__icon" />}
            <div>
              <span className="chip">{project.category}</span>
              <h2>{project.title}</h2>
            </div>
          </div>

          <p className="project__tagline">{project.tagline}</p>

          {(project.year || project.role || project.status) && (
            <dl className="project__facts">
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

          <p className="project__desc">{project.desc}</p>

          <h4 className="project__h">What it does</h4>
          <ul className="project__list">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          <h4 className="project__h">Built with</h4>
          <ul className="project__stack">
            {project.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>

          {project.note && <p className="project__note">{project.note}</p>}

          {project.links.length > 0 && (
            <div className="project__links">
              {project.links.map((l) => (
                <a
                  key={l.label}
                  href={hrefFor(l)}
                  target="_blank"
                  rel="noreferrer"
                  className={`btn ${l.kind === "appstore" ? "btn--primary" : "btn--ghost"}`}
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

/* ----------------------------- Section ----------------------------- */

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null);

  const counts = useMemo(() => {
    const c = { All: projects.length };
    projects.forEach((p) => (c[p.category] = (c[p.category] || 0) + 1));
    return c;
  }, []);

  const visible = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="projects__head">
          <Reveal className="section__head">
            <span className="eyebrow">Projects</span>
            <h2 className="title">
              Selected <em>work.</em>
            </h2>
            <p className="lead">
              Mobile apps, restaurant systems, AI and web projects. Open any card for pictures and details.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="filters glass" role="tablist" aria-label="Filter projects">
            {CATEGORIES.filter((c) => counts[c]).map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={filter === c}
                className={`filters__btn ${filter === c ? "is-active" : ""}`}
                onClick={() => setFilter(c)}
              >
                {filter === c && (
                  <motion.span layoutId="filter-pill" className="filters__pill" transition={{ duration: 0.5, ease }} />
                )}
                <span className="filters__label">
                  {c} <small>{counts[c]}</small>
                </span>
              </button>
            ))}
          </Reveal>
        </div>

        <motion.div layout className="grid">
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
