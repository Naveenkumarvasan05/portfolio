import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import About from "./About";
import Education from "./Education";
import Skills from "./Skills";
import Projects from "./Projects";
import Contact from "./Contact";
import bgImage from "./assets/passphoto.jpeg";

/* ── Framer Motion variants ── */
const heroTextVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

function Home() {
  const aboutRef     = useRef(null);
  const educationRef = useRef(null);
  const skillsRef    = useRef(null);
  const projectRef   = useRef(null);
  const contactRef   = useRef(null);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /* Intersection Observer for reveal class */
  useEffect(() => {
    const sections = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("active"); }),
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => sections.forEach((s) => observer.unobserve(s));
  }, []);

  const quickLinks = [
    { label: "About Me",   ref: aboutRef },
    { label: "Education",  ref: educationRef },
    { label: "Skills",     ref: skillsRef },
    { label: "Projects",   ref: projectRef },
    { label: "Contact Me", ref: contactRef },
  ];

  return (
    <div className="w-full">

      {/* ══════════════════════════════════════
          HERO SECTION
      ══════════════════════════════════════ */}
      <section className="relative flex flex-col md:flex-row min-h-[calc(100vh-70px)] text-black overflow-hidden">

        {/* Background image — bg-scroll on mobile avoids iOS bg-fixed bug */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat md:bg-fixed"
          style={{ backgroundImage: `url(${bgImage})` }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/70 to-white/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/60" />

        {/* ── LEFT: Text Content ── */}
        <div className="relative z-10 flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-24 w-full md:w-1/2 pt-16 pb-10 md:py-0">

          {/* Badge */}
          <motion.div
            custom={0}
            variants={heroTextVariants}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 bg-violet-100/80 border border-violet-200 rounded-full px-4 py-1.5 text-violet-700 text-sm font-semibold mb-6 w-fit"
          >
            <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
            Full Stack Developer
          </motion.div>

          {/* Name */}
          <motion.h1
            custom={0.15}
            variants={heroTextVariants}
            initial="hidden"
            animate="visible"
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-6"
          >
            <span className="bg-gradient-to-r from-violet-700 via-purple-600 to-fuchsia-500 bg-clip-text text-transparent">
              Naveen
            </span>
            <br />
            <span className="text-gray-900">Kumar</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            custom={0.3}
            variants={heroTextVariants}
            initial="hidden"
            animate="visible"
            className="text-base sm:text-lg text-gray-700 font-medium leading-relaxed max-w-md mb-8"
          >
            Hi, I'm Naveen — a developer who loves crafting visually stunning,
            modern, and user-friendly web experiences. Welcome to my portfolio.
          </motion.p>

          {/* Social Icons */}
          <motion.div
            custom={0.45}
            variants={heroTextVariants}
            initial="hidden"
            animate="visible"
            className="flex items-center gap-5 mb-8"
          >
            {[
              { icon: "fa-brands fa-github",   href: "https://github.com/Naveenkumarvasan05", label: "GitHub" },
              { icon: "fa-brands fa-linkedin", href: "https://www.linkedin.com/in/naveen-kumar-0b5413291", label: "LinkedIn" },
              { icon: "fa-solid fa-envelope",  href: "mailto:naveenkumarvasan05@gmail.com", label: "Email" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={s.label}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/80 border border-purple-100 shadow-sm text-gray-700 hover:text-violet-700 hover:bg-violet-50 hover:border-violet-200 hover:scale-110 hover:shadow-md transition-all duration-300"
              >
                <i className={`${s.icon} text-lg`} />
              </a>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            custom={0.55}
            variants={heroTextVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-3"
          >
            <button
              onClick={() => scrollToSection(projectRef)}
              className="px-6 py-3 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg shadow-violet-200 hover:shadow-violet-300 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 text-sm"
            >
              View Projects <i className="fa-solid fa-arrow-right ml-1.5" />
            </button>
            <button
              onClick={() => scrollToSection(contactRef)}
              className="px-6 py-3 bg-white/80 border border-purple-200 text-violet-700 font-semibold rounded-xl hover:bg-violet-50 hover:border-violet-300 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 text-sm shadow-sm"
            >
              Contact Me
            </button>
          </motion.div>
        </div>

        {/* ── RIGHT: Quick Nav Links ── */}
        <div className="relative z-10 flex flex-col justify-center items-start md:items-end w-full md:w-1/2 px-6 sm:px-10 md:pr-16 lg:pr-24 pb-16 md:py-0 gap-4">
          {quickLinks.map(({ label, ref }, i) => (
            <motion.button
              key={label}
              onClick={() => scrollToSection(ref)}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group flex items-center gap-3 text-left"
            >
              <span className="text-base sm:text-lg font-bold text-gray-800 group-hover:text-violet-700 transition-colors duration-300 tracking-wide">
                {label}
              </span>
              <span className="h-[2px] w-10 bg-gray-300 group-hover:w-16 group-hover:bg-violet-500 transition-all duration-400 rounded-full" />
              <i className="fa-solid fa-arrow-right text-gray-400 group-hover:text-violet-500 group-hover:translate-x-1 transition-all duration-300 text-sm" />
            </motion.button>
          ))}
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5"
        >
          <span className="text-xs text-gray-400 font-medium tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 border-2 border-gray-300 rounded-full flex items-start justify-center pt-1"
          >
            <div className="w-1 h-2 bg-violet-500 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════
          CONTENT SECTIONS (scroll reveal)
      ══════════════════════════════════════ */}
      <div ref={aboutRef} className="reveal">
        <About />
      </div>
      <div ref={educationRef} className="reveal">
        <Education />
      </div>
      <div ref={skillsRef} className="reveal">
        <Skills />
      </div>
      <div ref={projectRef} className="reveal">
        <Projects />
      </div>
      <div ref={contactRef} className="reveal">
        <Contact />
      </div>
    </div>
  );
}

export default Home;