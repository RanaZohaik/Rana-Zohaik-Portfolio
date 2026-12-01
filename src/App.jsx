import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { initScroll } from "./lib/scroll";
import { useTheme } from "./hooks/useTheme";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ResumeModal from "./components/ResumeModal";

export default function App() {
  const theme = useTheme();
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => initScroll(), []);

  return (
    <>
      <div className="backdrop" aria-hidden="true" />
      <Header theme={theme} onOpenResume={() => setResumeOpen(true)} />

      <main>
        <Hero />
        <About onOpenResume={() => setResumeOpen(true)} />
        <Projects />
        <Experience />
        <Skills />
        <Certificates />
        <Contact />
      </main>

      <Footer />

      <AnimatePresence>{resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}</AnimatePresence>
    </>
  );
}
