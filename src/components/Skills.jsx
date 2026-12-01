import { motion } from "framer-motion";
import { Database, Globe, Monitor, Smartphone, Users } from "lucide-react";
import { skills, softSkills } from "../data/site";
import Reveal from "./Reveal";

const ease = [0.22, 1, 0.36, 1];
const icons = { mobile: Smartphone, desktop: Monitor, web: Globe, data: Database, soft: Users };
const view = { once: true, margin: "0px 0px -10% 0px" };

// the four technical groups, then the soft skills as a last row
const groups = [...skills, { title: "Soft skills", icon: "soft", items: softSkills, noun: "strengths" }];

function Row({ group, n }) {
  const Icon = icons[group.icon];
  return (
    <li className="sk-row">
      {/* hairline that draws itself across the top */}
      <motion.span
        className="sk-row__rule"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={view}
        transition={{ duration: 1.2, ease }}
      />
      {/* soft accent wash that fills the row on hover */}
      <span className="sk-row__wash" aria-hidden="true" />

      <div className="sk-row__label">
        <motion.span
          className="sk-row__no"
          initial={{ opacity: 0, x: -14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={view}
          transition={{ duration: 0.7, delay: 0.1, ease }}
        >
          {String(n).padStart(2, "0")}
        </motion.span>

        {/* the title rises out from behind a mask (the trigger sits on the visible heading) */}
        <motion.h3
          className="sk-row__title"
          initial="hidden"
          whileInView="show"
          viewport={view}
          transition={{ delayChildren: 0.12 }}
        >
          <span className="sk-row__mask">
            <motion.span
              variants={{
                hidden: { y: "115%" },
                show: { y: "0%", transition: { duration: 0.95, ease } },
              }}
            >
              {group.title}
            </motion.span>
          </span>
        </motion.h3>

        <motion.span
          className="sk-row__count"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={view}
          transition={{ duration: 0.7, delay: 0.3, ease }}
        >
          <Icon size={15} /> {group.items.length} {group.noun || "tools"}
        </motion.span>
      </div>

      <ul className="sk-row__tags">
        {group.items.map((item, i) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, y: 18, scale: 0.9, rotate: i % 2 ? 2 : -2 }}
            whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            viewport={view}
            transition={{ duration: 0.7, delay: 0.2 + i * 0.05, ease }}
          >
            {item}
          </motion.li>
        ))}
      </ul>
    </li>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">Skills</span>
          <h2 className="title">
            Tools I <em>work with.</em>
          </h2>
        </Reveal>

        <ul className="sk">
          {groups.map((g, i) => (
            <Row key={g.title} group={g} n={i + 1} />
          ))}
        </ul>
      </div>
    </section>
  );
}
