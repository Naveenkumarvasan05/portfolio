import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "./components/SectionHeading";
import profileImg from "./assets/naveen.jpg";

const stats = [
  { label: "Projects Completed", value: "3+", icon: "fa-solid fa-code" },
  { label: "Technologies", value: "10+", icon: "fa-solid fa-layer-group" },
  { label: "CGPA", value: "8.0", icon: "fa-solid fa-graduation-cap" },
];

function About() {
  return (
    <section className="min-h-screen purple-gradient-bg text-black py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="A Glimpse of Me"
          subtitle="Passionate developer. Creative problem-solver. Lifelong learner."
        />

        {/* Main card */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex-shrink-0 flex flex-col items-center gap-4"
          >
            {/* Glow ring */}
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-400 blur-xl opacity-30 scale-110" />
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full border-4 border-violet-400 shadow-2xl overflow-hidden animate-float">
                <img
                  src={profileImg}
                  alt="Naveen Kumar"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Status badge */}
            <div className="flex items-center gap-2 bg-white border border-green-200 shadow-sm rounded-full px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-semibold text-gray-700">Available for Opportunities</span>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Hello! I'm{" "}
              <span className="bg-gradient-to-r from-violet-700 to-fuchsia-500 bg-clip-text text-transparent">
                Naveen Kumar
              </span>
            </h2>

            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-4">
              I'm a passionate Full Stack Developer who loves crafting visually appealing,
              modern, and user-friendly web interfaces. I enjoy the perfect blend of
              logic and creativity — turning ideas into beautifully working digital experiences.
            </p>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8">
              Every project I take on pushes my skills further and teaches me something
              new. Coding isn't just work for me — it's a way to express, create, and
              connect through technology.
            </p>

            {/* Quick highlights */}
            <div className="flex flex-wrap gap-2 mb-8">
              {["React.js", "Tailwind CSS", "Node.js", "MongoDB", "JavaScript", "Python"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-sm font-medium text-violet-700 bg-violet-50 border border-violet-100 rounded-full hover:bg-violet-100 transition-colors duration-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.linkedin.com/in/naveen-kumar-0b5413291"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold rounded-xl shadow-md shadow-violet-200 hover:shadow-violet-300 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 text-sm"
              >
                <i className="fa-brands fa-linkedin" /> LinkedIn
              </a>
              <a
                href="https://github.com/Naveenkumarvasan05"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-purple-200 text-gray-800 font-semibold rounded-xl hover:bg-violet-50 hover:border-violet-300 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 text-sm shadow-sm"
              >
                <i className="fa-brands fa-github" /> GitHub
              </a>
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-16"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-purple-100 shadow-md hover:shadow-lg hover:border-violet-300 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center mb-3">
                <i className={`${stat.icon} text-violet-600 text-xl`} />
              </div>
              <span className="text-3xl font-extrabold text-gray-900">{stat.value}</span>
              <span className="text-sm text-gray-500 font-medium mt-1">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default About;
