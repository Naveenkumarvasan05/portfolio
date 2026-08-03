import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import About from "./About";
import Experience from "./Experience";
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

const TITLES = ["MERN Stack Developer", "Python Full Stack Developer", "AI Engineer"];

function Home() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = TITLES[titleIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const handleTyping = () => {
      if (!isDeleting && displayedText === currentTitle) {
        setTimeout(() => setIsDeleting(true), 1500); // Wait before deleting
      } else if (isDeleting && displayedText === "") {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % TITLES.length);
      } else {
        const nextText = isDeleting 
          ? currentTitle.substring(0, displayedText.length - 1)
          : currentTitle.substring(0, displayedText.length + 1);
        setDisplayedText(nextText);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, titleIndex]);

  const aboutRef     = useRef(null);
  const experienceRef = useRef(null);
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
    { label: "Experience", ref: experienceRef },
    { label: "Education",  ref: educationRef },
    { label: "Skills",     ref: skillsRef },
    { label: "Projects",   ref: projectRef },
    { label: "Contact Me", ref: contactRef },
  ];

  return (
    <div className="w-full">

      {/* ══════════════════════════════════════
          HERO SECTION naveen
      ══════════════════════════════════════ */}
      <section id="home" className="relative flex flex-col md:flex-row min-h-[calc(100vh-70px)] text-black overflow-hidden">



        {/* ── LEFT: Text Content ── */}
        <div className="relative z-10 flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-24 w-full md:w-1/2 pt-16 pb-10 md:py-0">

          {/* Badge */}
          <motion.div
            custom={0}
            variants={heroTextVariants}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 bg-violet-100/80 border border-violet-200 rounded-full px-4 py-1.5 text-violet-700 text-sm font-semibold mb-6 w-fit h-[36px]"
          >
            <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse shrink-0" />
            <span className="whitespace-nowrap">
              {displayedText}
              <span className="animate-blink border-r-2 border-violet-700 ml-0.5"></span>
            </span>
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
            custom={0.35}
            variants={heroTextVariants}
            initial="hidden"
            animate="visible"
            className="text-base sm:text-lg text-gray-700 font-medium leading-relaxed max-w-lg mb-8"
          >
            Crafting scalable web platforms and intelligent AI-powered experiences with logic, creativity, and modern frameworks. Welcome to my portfolio!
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
              { icon: "fa-brands fa-linkedin", href: "https://www.linkedin.com/in/snk05/", label: "LinkedIn" },
              { icon: "fa-solid fa-envelope",  href: "mailto:naveenkumarsnk56@gmail.com", label: "Email" },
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

        {/* ── RIGHT: Glassmorphism Card (Image & Links) ── */}
        <div className="relative z-10 flex justify-center items-center md:justify-end w-full md:w-1/2 px-6 sm:px-10 md:pr-16 lg:pr-24 pb-16 md:py-0">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-sm flex flex-col items-center bg-white/40 backdrop-blur-md border border-white/60 rounded-[2.5rem] p-8 sm:p-10 shadow-2xl shadow-violet-200/50 relative overflow-hidden"
          >
            {/* Subtle card glow */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-fuchsia-300/30 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-violet-300/30 rounded-full blur-3xl pointer-events-none" />

            {/* Profile Image */}
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full p-2 bg-gradient-to-tr from-violet-200 to-fuchsia-100 shadow-lg mb-8 z-10">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-inner">
                <img src={bgImage} alt="Naveen Kumar" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            </div>

            {/* Quick Links inside Card */}
            <div className="flex flex-col gap-3 w-full z-10">
              <p className="text-xs font-extrabold text-gray-400 tracking-widest uppercase mb-1 text-center">Quick Explore</p>
              {quickLinks.map(({ label, ref }, i) => (
                <motion.button
                  key={label}
                  onClick={() => scrollToSection(ref)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                  className="group flex items-center justify-between w-full py-2.5 px-4 rounded-xl hover:bg-white/60 transition-colors"
                >
                  <span className="text-sm font-bold text-gray-700 group-hover:text-violet-700 transition-colors">
                    {label}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/60 shadow-sm flex items-center justify-center group-hover:bg-violet-600 group-hover:text-white transition-all duration-300">
                    <i className="fa-solid fa-arrow-right text-gray-400 group-hover:text-white text-xs transition-colors" />
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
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
      <div id="about" ref={aboutRef} className="reveal">
        <About />
      </div>
      <div id="experience" ref={experienceRef} className="reveal">
        <Experience />
      </div>
      <div id="education" ref={educationRef} className="reveal">
        <Education />
      </div>
      <div id="skills" ref={skillsRef} className="reveal">
        <Skills />
      </div>
      <div id="projects" ref={projectRef} className="reveal">
        <Projects />
      </div>
      <div id="contact" ref={contactRef} className="reveal">
        <Contact />
      </div>
    </div>
  );
}

export default Home;