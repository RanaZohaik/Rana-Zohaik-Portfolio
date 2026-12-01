import { useEffect } from "react";
import { motion } from "framer-motion";
import { Download, ExternalLink, X } from "lucide-react";
import { profile } from "../data/site";
import { useLockScroll } from "../hooks/useLockScroll";

export default function ResumeModal({ onClose }) {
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
        className="modal__panel resume glass glass--strong"
        role="dialog"
        aria-modal="true"
        aria-label="Resume"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 36, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close resume">
          <X size={20} />
        </button>

        <div className="resume__head">
          <div>
            <h2>{profile.name} — Resume</h2>
            <p>Software Engineering graduate · Mobile &amp; full-stack developer</p>
          </div>
          <div className="resume__actions">
            <a href={profile.cv} download="RanaZohaik_CV.pdf" className="btn btn--primary btn--sm">
              <Download size={16} /> Download
            </a>
            <a href={profile.cv} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
              <ExternalLink size={16} /> Open
            </a>
          </div>
        </div>

        <div className="resume__viewer">
          <iframe src={`${profile.cv}#toolbar=1`} title="Resume (PDF)" />
        </div>
      </motion.div>
    </motion.div>
  );
}
