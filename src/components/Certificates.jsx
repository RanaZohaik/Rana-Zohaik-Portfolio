import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, ExternalLink, PenLine, X } from "lucide-react";
import { certificates } from "../data/site";
import { useLockScroll } from "../hooks/useLockScroll";
import Reveal from "./Reveal";
import internshipImg from "../assets/certificates/internship.jpg";
import sesImg from "../assets/certificates/ses.jpg";

const ease = [0.22, 1, 0.36, 1];

// picture and orientation for each document (the letter is portrait, the certificate landscape)
const art = {
  "techno-fortress": { src: internshipImg, portrait: true },
  "uog-ses": { src: sesImg, portrait: false },
};

function CertCard({ cert, index, onOpen }) {
  const { src, portrait } = art[cert.id];
  const tilt = index % 2 === 0 ? -1.4 : 1.4;

  return (
    <motion.button
      type="button"
      className={`cert glass ${portrait ? "is-portrait" : ""}`}
      onClick={() => onOpen(cert)}
      initial={{ opacity: 0, y: 44, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.9, delay: index * 0.12, ease }}
      aria-label={`Open ${cert.title}`}
    >
      {/* the document sits on a tinted glass stage and straightens when you hover */}
      <div className="cert__stage">
        <span className="cert__no">{String(index + 1).padStart(2, "0")}</span>
        <span className="cert__kind">{cert.kind}</span>
        <div className="cert__paper" style={{ "--tilt": `${tilt}deg` }}>
          <img src={src} alt={`${cert.kind}: ${cert.title}`} loading="lazy" />
        </div>
        <span className="cert__shine" aria-hidden="true" />
      </div>

      <div className="cert__text">
        <h3 className="cert__title">{cert.title}</h3>
        <p className="cert__meta">
          {cert.issuer}
          {cert.date && <span> · {cert.date}</span>}
        </p>
        <p className="cert__summary">{cert.summary}</p>

        <div className="cert__foot">
          <span className="cert__signed">
            <PenLine size={15} /> Signed by {cert.signedShort}
          </span>
          <span className="cert__go" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

function CertModal({ cert, onClose }) {
  const { src, portrait } = art[cert.id];
  useLockScroll(true);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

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
        aria-label={cert.title}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 36, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.45, ease }}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close document">
          <X size={20} />
        </button>

        <div className="project__gallery">
          <div className={`project__stage ${portrait ? "is-phone" : ""}`}>
            <img src={src} alt={`${cert.kind}: ${cert.title}`} />
          </div>
        </div>

        <div className="project__info">
          <span className="chip">{cert.kind}</span>
          <h2 className="cert__modal-title">{cert.title}</h2>
          <p className="project__tagline">{cert.issuer}</p>

          <dl className="project__facts">
            {cert.date && (
              <div>
                <dt>Date</dt>
                <dd>{cert.date}</dd>
              </div>
            )}
            <div>
              <dt>Issued by</dt>
              <dd>{cert.place}</dd>
            </div>
          </dl>

          <p className="project__desc">{cert.summary}</p>

          <h4 className="project__h">Signed by</h4>
          <p className="project__desc cert__sign">{cert.signedBy}</p>

          {cert.note && <p className="project__note">{cert.note}</p>}

          <div className="project__links">
            <a href={cert.pdf} download className="btn btn--primary">
              <Download size={17} /> Download PDF
            </a>
            <a href={cert.pdf} target="_blank" rel="noreferrer" className="btn btn--ghost">
              <ExternalLink size={17} /> Open
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Certificates() {
  const [open, setOpen] = useState(null);

  return (
    <section id="certificates" className="section">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">Certificates</span>
          <h2 className="title">
            Letters &amp; <em>recognition.</em>
          </h2>
          <p className="lead">
            Documents from my internship and my university society. Open one to read it in full or download the PDF.
          </p>
        </Reveal>

        <div className="certs">
          {certificates.map((c, i) => (
            <CertCard key={c.id} cert={c} index={i} onOpen={setOpen} />
          ))}
        </div>
      </div>

      <AnimatePresence>{open && <CertModal key={open.id} cert={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
