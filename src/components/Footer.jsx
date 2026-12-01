import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { RiGithubLine, RiLinkedinFill, RiWhatsappLine } from "react-icons/ri";
import { nav, profile } from "../data/site";
import { scrollToId } from "../lib/scroll";

const ease = [0.22, 1, 0.36, 1];

const socials = [
  { label: "GitHub", href: profile.github, Icon: RiGithubLine },
  { label: "LinkedIn", href: profile.linkedin, Icon: RiLinkedinFill },
  { label: "WhatsApp", href: profile.whatsapp, Icon: RiWhatsappLine },
];

// Local time in Sialkot, refreshed every few seconds
function useLocalTime() {
  const read = () =>
    new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Karachi" }).format(
      new Date()
    );
  const [time, setTime] = useState(read);
  useEffect(() => {
    const t = setInterval(() => setTime(read()), 15000);
    return () => clearInterval(t);
  }, []);
  return time;
}

// each block of the footer rises into place in turn
const rise = (i) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -6% 0px" },
  transition: { duration: 0.8, delay: i * 0.1, ease },
});

export default function Footer() {
  const time = useLocalTime();
  const go = (e, id) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__panel glass">
          <span className="footer__glow" aria-hidden="true" />

          <div className="footer__cta">
            <motion.h2 className="footer__headline" {...rise(0)}>
              Have an app or system in mind? <em>Let's build it.</em>
            </motion.h2>
            <motion.a href={`mailto:${profile.email}`} className="btn btn--primary footer__btn" {...rise(1)}>
              Say hello <ArrowUpRight size={18} />
            </motion.a>
          </div>

          <div className="footer__grid">
            <motion.div className="footer__brand" {...rise(2)}>
              <a href="#top" className="logo" onClick={(e) => go(e, "top")} aria-label="Back to top">
                <span className="logo__mark">RZ</span>
                <span className="logo__name">{profile.name}</span>
              </a>
              <p>
                {profile.role} from {profile.location.split(",")[0]}. I build mobile apps, POS systems and AI tools.
              </p>
              <span className="footer__time">
                <i aria-hidden="true" /> {time} <small>in Sialkot</small>
              </span>
            </motion.div>

            <motion.nav className="footer__col" aria-label="Footer" {...rise(3)}>
              <h3 className="footer__label">Explore</h3>
              <ul className="footer__links">
                {nav.map((n) => (
                  <li key={n.id}>
                    <a href={`#${n.id}`} onClick={(e) => go(e, n.id)}>
                      <span>{n.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>

            <motion.div className="footer__col" {...rise(4)}>
              <h3 className="footer__label">Get in touch</h3>
              <ul className="footer__contact">
                <li>
                  <span className="footer__ico">
                    <Mail size={15} />
                  </span>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </li>
                <li>
                  <span className="footer__ico">
                    <Phone size={15} />
                  </span>
                  <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
                </li>
                <li>
                  <span className="footer__ico">
                    <MapPin size={15} />
                  </span>
                  <span>{profile.location}</span>
                </li>
              </ul>
            </motion.div>
          </div>

          <motion.div className="footer__bottom" {...rise(5)}>
            <p>
              © {new Date().getFullYear()} {profile.name}. All rights reserved.
            </p>

            <div className="footer__social">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                  <Icon size={19} />
                </a>
              ))}
            </div>

            <a href="#top" onClick={(e) => go(e, "top")} className="footer__top-link">
              Back to top
              <span>
                <ArrowUp size={16} />
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
