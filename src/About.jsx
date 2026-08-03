import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionHeading from "./components/SectionHeading";
import profileImg from "./assets/naveen.jpg";

const stats = [
  { label: "Projects Completed", value: 6, suffix: "+", isDecimal: false, icon: "fa-solid fa-code" },
  { label: "Technologies Used", value: 10, suffix: "+", isDecimal: false, icon: "fa-solid fa-layer-group" },
  { label: "University CGPA", value: 8.0, suffix: "", isDecimal: true, icon: "fa-solid fa-graduation-cap" },
];

function Counter({ end, suffix, isDecimal }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    const duration = 1800;
    const fps = 60;
    const totalFrames = Math.round((duration / 1000) * fps);
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(end * easeProgress);

      if (frame === totalFrames) {
        clearInterval(counter);
        setCount(end);
      }
    }, 1000 / fps);

    return () => clearInterval(counter);
  }, [end, isInView]);

  return (
    <span ref={ref}>
      {isDecimal ? count.toFixed(1) : Math.floor(count)}
      {suffix}
    </span>
  );
}

function About() {
  return (
    <section className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="About Me"
          subtitle="Clean architecture. Scalable engineering. Passionate problem-solver."
        />

        {/* ── Main Clean Bio Box ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white/80 dark:bg-[#130e28]/90 backdrop-blur-xl border border-purple-100 dark:border-violet-900/40 rounded-[2.5rem] p-6 sm:p-10 lg:p-12 shadow-xl shadow-purple-100/30 dark:shadow-none"
        >
          <div className="flex flex-col md:flex-row items-center gap-8 lg:gap-12">
            
            {/* Left: Professional Round Photo & Availability */}
            <div className="flex flex-col items-center gap-6 shrink-0 group">
              <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-full p-[3px] bg-gradient-to-br from-violet-500/80 via-purple-500/40 to-fuchsia-500/80 shadow-lg group-hover:shadow-2xl group-hover:shadow-violet-500/25 group-hover:-translate-y-1.5 transition-all duration-500 ease-out">
                {/* Subtle Ambient Background Glow on Hover */}
                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 opacity-0 group-hover:opacity-25 blur-lg transition-opacity duration-500 pointer-events-none" />

                {/* Inner Profile Circle */}
                <div className="w-full h-full rounded-full overflow-hidden bg-white dark:bg-[#130e28] border-2 border-white dark:border-[#1e1738]">
                  <img
                    src={profileImg}
                    alt="Naveen Kumar"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>
              </div>

              <div className="inline-flex items-center gap-2 bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800/80 rounded-full px-4 py-1.5 text-green-700 dark:text-green-400 text-xs font-bold tracking-wide shadow-sm">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0" />
                <span>Available for Opportunities</span>
              </div>
            </div>

            {/* Right: Concise, High-Impact Content */}
            <div className="flex-1 flex flex-col justify-center text-left">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
                Hello! I'm{" "}
                <span className="bg-gradient-to-r from-violet-700 via-purple-600 to-fuchsia-500 bg-clip-text text-transparent">
                  Naveen Kumar
                </span>
              </h2>

              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 font-medium leading-relaxed mb-8">
                A <strong>Full Stack Developer & AI Engineer</strong> focused on building scalable web platforms and intuitive user experiences. I thrive on translating complex enterprise requirements into clean, high-performance software.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="/Naveen_Kumar_Resume.pdf"
                  download="Naveen_Kumar_Resume.pdf"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:from-violet-700 hover:to-fuchsia-600 text-white font-bold rounded-xl shadow-md shadow-violet-200/50 dark:shadow-none hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-sm"
                >
                  <i className="fa-solid fa-file-arrow-down" /> Download Resume
                </a>
                <a
                  href="https://www.linkedin.com/in/snk05/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-[#1f173b] border border-purple-200 dark:border-violet-800 text-gray-800 dark:text-gray-200 font-semibold rounded-xl hover:bg-violet-50 dark:hover:bg-violet-900/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-sm shadow-sm"
                >
                  <i className="fa-brands fa-linkedin text-blue-600 dark:text-blue-400" /> LinkedIn
                </a>
                <a
                  href="https://github.com/Naveenkumarvasan05"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-[#1f173b] border border-purple-200 dark:border-violet-800 text-gray-800 dark:text-gray-200 font-semibold rounded-xl hover:bg-violet-50 dark:hover:bg-violet-900/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-sm shadow-sm"
                >
                  <i className="fa-brands fa-github" /> GitHub
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Stats Grid ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-8"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-5 p-6 bg-white/80 dark:bg-[#130e28]/90 backdrop-blur-md rounded-2xl border border-purple-100 dark:border-violet-900/40 shadow-lg shadow-purple-100/20 dark:shadow-none hover:border-violet-400 dark:hover:border-violet-600 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-violet-100 dark:bg-violet-900/50 text-violet-700 dark:text-violet-300 flex items-center justify-center text-2xl shrink-0 shadow-inner">
                <i className={stat.icon} />
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                  <Counter end={stat.value} suffix={stat.suffix} isDecimal={stat.isDecimal} />
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-semibold mt-0.5">{stat.label}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default About;
