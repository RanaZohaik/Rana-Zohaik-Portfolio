import { ArrowUp } from "lucide-react";
import { RiGithubLine, RiLinkedinFill, RiWhatsappLine } from "react-icons/ri";
import { nav, profile } from "../data/site";
import { scrollToId } from "../lib/scroll";

export default function Footer() {
  const go = (e, id) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="logo">{profile.name}</span>
            <p>Software engineer building mobile apps, POS systems and AI tools.</p>
          </div>

          <nav className="footer__nav" aria-label="Footer">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={(e) => go(e, n.id)}>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="footer__social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <RiGithubLine size={20} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <RiLinkedinFill size={20} />
            </a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <RiWhatsappLine size={20} />
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <a href="#top" onClick={(e) => go(e, "top")} className="footer__top-link">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
