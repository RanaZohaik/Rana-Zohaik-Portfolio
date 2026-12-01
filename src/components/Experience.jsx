import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { education, experience, leadership } from "../data/site";
import Reveal from "./Reveal";

const tabs = [
  { id: "experience", label: "Experience", items: experience },
  { id: "education", label: "Education", items: education },
  { id: "leadership", label: "Leadership", items: leadership },
];

export default function Experience() {
  const [tab, setTab] = useState("experience");
  const index = tabs.findIndex((t) => t.id === tab);
  const current = tabs[index];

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
        </Reveal>

        <div className="timeline">
          <AnimatePresence mode="wait">
            <motion.ol
              key={tab}
              className="timeline__list"
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.08 } },
                exit: { opacity: 0, transition: { duration: 0.2 } },
              }}
            >
              {current.items.map((item) => (
                <motion.li
                  key={item.role}
                  className="timeline__item"
                  variants={{
                    hidden: { opacity: 0, y: 22 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
                  }}
                >
                  <article className="glass timeline__card">
                    <div className="timeline__top">
                      <span className="chip">{item.period}</span>
                      {item.place && <span className="timeline__place">{item.place}</span>}
                    </div>
                    <h3>{item.role}</h3>
                    <p className="timeline__org">{item.org}</p>
                    {item.points.length > 0 && (
                      <ul className="timeline__points">
                        {item.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                </motion.li>
              ))}
            </motion.ol>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
