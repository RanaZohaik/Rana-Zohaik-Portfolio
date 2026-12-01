import { Database, Globe, Monitor, Smartphone, Users } from "lucide-react";
import { skills, softSkills } from "../data/site";
import Reveal from "./Reveal";

const icons = { mobile: Smartphone, desktop: Monitor, web: Globe, data: Database };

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

        <ul className="skills">
          {skills.map((group, i) => {
            const Icon = icons[group.icon];
            return (
              <Reveal as="li" key={group.title} delay={i * 0.07} className="skill glass">
                <div className="skill__head">
                  <span className="skill__icon">
                    <Icon size={20} />
                  </span>
                  <h3>{group.title}</h3>
                </div>
                <ul className="skill__tags">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            );
          })}

          <Reveal as="li" delay={0.28} className="skill skill--wide glass">
            <div className="skill__head">
              <span className="skill__icon">
                <Users size={20} />
              </span>
              <h3>Soft skills</h3>
            </div>
            <ul className="skill__tags">
              {softSkills.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
