import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Download, MapPin } from "lucide-react";
import { education, experience, leadership, profile } from "../data/site";
import Reveal from "./Reveal";

const ease = [0.22, 1, 0.36, 1];

const tabs = [
  { id: "experience", label: "Experience", items: experience },
  { id: "education", label: "Education", items: education },
  { id: "leadership", label: "Leadership", items: leadership },
];

const isNow = (item) => /present/i.test(item.period);

// Everything inside a row slides up once, as it scrolls into view
const lift = (delay = 0) => ({
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -12% 0px" },
  transition: { duration: 0.8, delay, ease },
});

function Row({ item, n }) {
  return (
    <li className={`xp-row ${isNow(item) ? "is-now" : ""}`}>
      {/* hairline that draws itself across the top of the row */}
      <motion.span
        className="xp-row__rule"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 1.1, ease }}
      />

      {/* dot on the rail */}
      <motion.span
        className="xp-row__dot"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ type: "spring", stiffness: 380, damping: 16, delay: 0.15 }}
      />

      <span className="xp-row__idx" aria-hidden="true">
        {String(n).padStart(2, "0")}
      </span>

      <motion.div className="xp-row__when" {...lift(0.05)}>
        <strong>{item.period}</strong>
        {item.place && (
          <span>
            <MapPin size={14} /> {item.place}
          </span>
        )}
        {isNow(item) && <em className="xp-row__now">Current</em>}
      </motion.div>

      <div className="xp-row__body">
        <motion.h3 {...lift(0.12)}>{item.role}</motion.h3>
        <motion.p className="xp-row__org" {...lift(0.18)}>
          {item.org}
        </motion.p>

        {item.points.length > 0 && (
          <ul className="xp-row__points">
            {item.points.map((p, i) => (
              <motion.li key={p} {...lift(0.26 + i * 0.1)}>
                {p}
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

export default function Experience() {
  const [tab, setTab] = useState("experience");
  const index = tabs.findIndex((t) => t.id === tab);
  const current = tabs[index];

  // The rail fills with accent colour as you scroll down the list
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 65%", "end 70%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <section id="experience" className="section">
      <div className="container xp">
        <Reveal className="xp__side">
          <div className="section__head">
            <span className="eyebrow">Experience</span>
            <h2 className="title">
              Where I've <em>worked</em> and studied.
            </h2>
            <p className="lead">Roles, education and leadership, from the CV.</p>
          </div>

          <div className="seg seg--3" data-index={index} role="tablist">
            <span className="seg__pill" aria-hidden="true" />
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                aria-pressed={tab === t.id}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="now">
            <span className="now__label">
              <i aria-hidden="true" /> Currently
            </span>
            <strong>{experience[0].role}</strong>
            <span className="now__org">
              {experience[0].org} · {experience[0].place}
            </span>
            <a href={profile.cv} download className="now__link">
              <Download size={16} /> Download CV
            </a>
          </div>
        </Reveal>

        <ol className="xp-list" ref={listRef} key={tab}>
          <span className="xp-list__rail" aria-hidden="true">
            <motion.span style={{ scaleY: fill }} />
          </span>
          {current.items.map((item, i) => (
            <Row key={item.role} item={item} n={i + 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}
