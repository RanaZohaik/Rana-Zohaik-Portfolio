import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { RiGithubLine, RiLinkedinFill, RiWhatsappLine } from "react-icons/ri";
import { nav, profile } from "../data/site";
import { scrollToId } from "../lib/scroll";

const socials = [
  { label: "GitHub", href: profile.github, Icon: RiGithubLine },
  { label: "LinkedIn", href: profile.linkedin, Icon: RiLinkedinFill },
  { label: "WhatsApp", href: profile.whatsapp, Icon: RiWhatsappLine },
];

export default function Footer() {
  const go = (e, id) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__panel glass">
          <div className="footer__cta">
            <h2 className="footer__headline">
              Have an app or system in mind? <em>Let's build it.</em>
            </h2>
            <a href={`mailto:${profile.email}`} className="btn btn--primary">
              Say hello <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="footer__grid">
            <div className="footer__brand">
              <a href="#top" className="logo" onClick={(e) => go(e, "top")} aria-label="Back to top">
                <span className="logo__mark">RZ</span>
                <span className="logo__name">{profile.name}</span>
              </a>
              <p>
                {profile.role} from {profile.location.split(",")[0]}. I build mobile apps, POS systems and AI tools.
              </p>
            </div>

            <nav className="footer__col" aria-label="Footer">
              <h3 className="footer__label">Explore</h3>
              <ul className="footer__links">
                {nav.map((n) => (
                  <li key={n.id}>
                    <a href={`#${n.id}`} onClick={(e) => go(e, n.id)}>
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="footer__col">
              <h3 className="footer__label">Get in touch</h3>
              <ul className="footer__contact">
                <li>
                  <Mail size={16} />
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </li>
                <li>
                  <Phone size={16} />
                  <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
                </li>
                <li>
                  <MapPin size={16} />
                  <span>{profile.location}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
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
              Back to top <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
