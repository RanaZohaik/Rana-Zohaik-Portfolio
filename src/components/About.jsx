import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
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

export default function About({ onOpenResume }) {
  return (
    <section id="about" className="section">
      <div className="container about">
        <Reveal className="about__media" y={40}>
          <div className="about__frame">
            <img src={loungePortrait} alt="Rana Zohaik" loading="lazy" />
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
            {about.map((p) => (
              <p key={p}>{p}</p>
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
              return (
                <Reveal as="li" key={s.label} delay={0.16 + i * 0.07} className="stat glass">
                  <strong>
                    <CountUp value={s.value} decimals={s.decimals} />
                  </strong>
                  <span className="stat__label">{s.label}</span>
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
