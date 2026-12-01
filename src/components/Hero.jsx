import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Download, GraduationCap, Mail, MapPin } from "lucide-react";
import { profile } from "../data/site";
import { scrollToId } from "../lib/scroll";
import portrait from "../assets/rana-portrait.webp";

const ease = [0.22, 1, 0.36, 1];

const rise = (i) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.85, delay: 0.15 + i * 0.09, ease },
});

// How I describe myself: the roles and strengths on my CV
const TRAITS = ["mobile developer", "full-stack developer", "problem solver", "team player", "quick learner"];

// Each letter rises into place one after another, then the word lifts away
const letters = {
  hidden: {},
  show: { transition: { staggerChildren: 0.032 } },
  exit: { transition: { staggerChildren: 0.012, staggerDirection: -1 } },
};
const letter = {
  hidden: { y: "110%", opacity: 0, rotate: 6 },
  show: { y: "0%", opacity: 1, rotate: 0, transition: { duration: 0.55, ease } },
  exit: { y: "-110%", opacity: 0, transition: { duration: 0.3, ease } },
};

function Rotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % TRAITS.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <span className="rot" aria-live="off">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={TRAITS[i]}
          className="rot__word"
          variants={letters}
          initial="hidden"
          animate="show"
          exit="exit"
          aria-label={TRAITS[i]}
        >
          {[...TRAITS[i]].map((ch, k) => (
            <motion.span key={k} className="rot__char" variants={letter} aria-hidden="true">
              {ch === " " ? "\u00A0" : ch}
            </motion.span>
          ))}
          <motion.span
            className="rot__bar"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
          />
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// A single line of the headline slides up from behind a mask.
function Line({ children, delay, italic }) {
  return (
    <span className="hero__line">
      <motion.span
        className={italic ? "hero__italic" : undefined}
        initial={{ y: "135%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 700], [0, 48]);

  // 3D tilt: the portrait stack leans toward the pointer
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 110, damping: 15, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-11, 11]), spring);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [9, -9]), spring);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <motion.p className="eyebrow" {...rise(0)}>
            {profile.role}
          </motion.p>

          <h1 className="hero__name">
            <Line delay={0.25}>Rana</Line>
            <Line delay={0.37} italic>
              Zohaik
            </Line>
          </h1>

          <motion.p className="hero__build" {...rise(3)}>
            <span>I'm a</span> <Rotator />
          </motion.p>

          <motion.p className="hero__lead" {...rise(4)}>
            Software Engineering graduate from the University of Gujrat with a solid foundation in mobile and web
            development. I focus on writing clean, dependable code and building interfaces that are easy to use,
            backed by strong problem-solving, clear communication and a steady habit of learning.
          </motion.p>

          <motion.div className="hero__cta" {...rise(5)}>
            <a
              href="#projects"
              className="btn btn--primary"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("projects");
              }}
            >
              View projects <ArrowRight size={18} />
            </a>
            <a href={profile.cv} download className="btn btn--ghost">
              <Download size={17} /> Download CV
            </a>
          </motion.div>

          <motion.ul className="hero__meta" {...rise(6)}>
            <li>
              <MapPin size={16} /> {profile.location}
            </li>
            <li>
              <Mail size={16} /> {profile.email}
            </li>
          </motion.ul>
        </div>

        <div className="hero__visual" onMouseMove={onMove} onMouseLeave={onLeave}>
          <div className="hero__float">
            <motion.div className="hero__tilt" style={{ rotateX, rotateY }}>
              <motion.div
                className="hero__frame"
                initial={{ opacity: 0, y: 48, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.1, delay: 0.2, ease }}
              >
                <motion.div className="hero__drift" style={{ y: drift }}>
                  <motion.img
                    src={portrait}
                    alt="Rana Zohaik"
                    className="hero__portrait"
                    initial={{ y: 70, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1.2, delay: 0.5, ease }}
                  />
                </motion.div>
              </motion.div>

              <motion.div
                className="hero__card glass glass--strong"
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, delay: 1.05, ease }}
              >
                <span className="hero__card-icon">
                  <GraduationCap size={20} />
                </span>
                <span>
                  <strong>BS Software Engineering</strong>
                  <small>University of Gujrat · 2026</small>
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
