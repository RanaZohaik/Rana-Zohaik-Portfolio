import { useEffect, useRef } from "react";
import { animate, motion, useInView } from "framer-motion";
import { ArrowUpRight, Download, FolderKanban, GraduationCap } from "lucide-react";
import { about, facts, stats } from "../data/site";
import { projects } from "../data/projects";
import { scrollToId } from "../lib/scroll";
import Reveal from "./Reveal";
import loungePortrait from "../assets/img1.png";

// Counts up to `value` the first time it scrolls into view.
function CountUp({ value, decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = v.toFixed(decimals);
      },
    });
    return () => controls.stop();
  }, [inView, value, decimals]);

  return <span ref={ref}>{(0).toFixed(decimals)}</span>;
}

const statIcons = [GraduationCap, FolderKanban];
const ease = [0.22, 1, 0.36, 1];

// A ring that fills to value / of as it scrolls into view
function Ring({ value, of }) {
  const r = 34;
  return (
    <svg className="stat__ring" viewBox="0 0 84 84" aria-hidden="true">
      <circle cx="42" cy="42" r={r} className="stat__ring-track" />
      <motion.circle
        cx="42"
        cy="42"
        r={r}
        className="stat__ring-fill"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: value / of }}
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
        transition={{ duration: 1.8, delay: 0.3, ease }}
      />
      <text x="42" y="40" textAnchor="middle" className="stat__ring-num">
        {of.toFixed(1)}
      </text>
      <text x="42" y="54" textAnchor="middle" className="stat__ring-sub">
        scale
      </text>
    </svg>
  );
}

// One small app tile per project, popping in one after another
function Tiles({ count }) {
  return (
    <div className="stat__tiles" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0.4, rotate: -12 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          transition={{ type: "spring", stiffness: 320, damping: 14, delay: 0.35 + i * 0.1 }}
        />
      ))}
    </div>
  );
}

export default function About({ onOpenResume }) {
  return (
    <section id="about" className="section">
      <div className="container about">
        <Reveal className="about__media" y={40}>
          {/* an outline offset behind the photo adds depth; the picture itself wipes open */}
          <div className="about__stack">
            <span className="about__echo" aria-hidden="true" />
            <motion.div
              className="about__frame"
              initial={{ clipPath: "inset(0 0 100% 0 round 20px)" }}
              whileInView={{ clipPath: "inset(0 0 0% 0 round 20px)" }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={loungePortrait} alt="Rana Zohaik" loading="lazy" />
            </motion.div>
          </div>
        </Reveal>

        <div className="about__body">
          <Reveal className="section__head">
            <span className="eyebrow">About</span>
            <h2 className="title">
              Reliable software, <em>built with care.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="about__text">
            {about.map((p, i) => (
              <p key={p} className={i === 0 ? "about__lead" : undefined}>
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal as="dl" delay={0.12} className="facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </Reveal>

          <ul className="stats">
            {stats.map((s0, i) => {
              const s = s0.key === "projects" ? { ...s0, value: projects.length } : s0;
              const Icon = statIcons[i] || GraduationCap;
              return (
                <Reveal as="li" key={s.label} delay={0.16 + i * 0.07} className="stat glass">
                  <div className="stat__top">
                    <span className="stat__tag">{s.tag}</span>
                    <span className="stat__icon">
                      <Icon size={15} />
                    </span>
                  </div>

                  <div className="stat__main">
                    <div className="stat__figure">
                      <strong>
                        <CountUp value={s.value} decimals={s.decimals} />
                      </strong>
                      <span className="stat__label">{s.label}</span>
                    </div>

                    {s.of ? <Ring value={s.value} of={s.of} /> : <Tiles count={s.value} />}
                  </div>
                </Reveal>
              );
            })}
          </ul>

          <Reveal delay={0.3} className="about__actions">
            <a
              href="#contact"
              className="btn btn--primary"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("contact");
              }}
            >
              Get in touch <ArrowUpRight size={18} />
            </a>
            <button type="button" className="btn btn--ghost" onClick={onOpenResume}>
              <Download size={17} /> View CV
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
