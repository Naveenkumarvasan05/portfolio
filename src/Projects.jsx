import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./components/SectionHeading";

/* ══════════════════════════════════════════════════
   Project Data
══════════════════════════════════════════════════ */
const projectsData = [
  {
    id: "gamehub",
    title: "GameHub Mini Arcade",
    category: "Mini Game Website",
    icon: "fa-solid fa-gamepad",
    gradient: "from-violet-600 to-purple-700",
    githubUrl: "#",
    liveUrl: null,
    description:
      "A dynamic and interactive gaming website built with HTML, CSS, and JavaScript. Developed as a Pre-Final Year Mini Project, it features four fun mini-games playable solo or against the computer.",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap 5", "PHP", "MySQL"],
    details: {
      summary:
        "A fully interactive frontend arcade with clean UI, smooth JavaScript logic and engaging gameplay.",
      highlights: [
        "Tic-Tac-Toe — win detection + responsive UI",
        "Rock-Paper-Scissors — fast CPU logic",
        "Snake Game — speed, scoring, grid movement",
        "Number Guessing — interactive logic",
        "Realtime Database Highscore System",
        "PHP Backend + MySQL via XAMPP",
        "Bootstrap 5 for UI enhancement",
      ],
    },
  },
  {
    id: "resume-builder",
    title: "Smart Resume Builder",
    category: "Web Application",
    icon: "fa-solid fa-file-lines",
    gradient: "from-purple-600 to-fuchsia-600",
    githubUrl: "https://github.com/Naveenkumarvasan05/Resume-Builder",
    liveUrl: null,
    description:
      "A web app built with HTML, CSS, and JavaScript to create professional, ATS-friendly resumes. Users can edit pre-designed templates in real-time and download polished resumes instantly.",
    tags: ["HTML", "CSS", "JavaScript", "ATS-Friendly", "PDF Export"],
    details: {
      summary:
        "Real-time resume editor with instant PDF download and clean template designs.",
      highlights: [
        "Editable content using contenteditable fields",
        "Real-time preview of changes",
        "Download resumes as PDF or printable format",
        "ATS-friendly layout for job applications",
        "Responsive design for mobile and desktop",
      ],
    },
  },
  {
    id: "portfolio",
    title: "Personal Portfolio",
    category: "Portfolio Website",
    icon: "fa-solid fa-laptop-code",
    gradient: "from-fuchsia-600 to-pink-600",
    githubUrl: "#",
    liveUrl: null,
    description:
      "A responsive portfolio website built with React, Tailwind CSS, and Framer Motion to showcase my projects and skills. Features smooth animations, a mobile hamburger navbar, and a clean violet/purple design system.",
    tags: ["React", "Tailwind CSS", "Framer Motion", "Vite", "EmailJS"],
    details: {
      summary:
        "Modern portfolio showcasing projects, skills, and education with stunning animations.",
      highlights: [
        "Built with React 19 + Tailwind CSS v4",
        "Framer Motion scroll-reveal & entrance animations",
        "Fully responsive — mobile, tablet, desktop",
        "Mobile hamburger navbar with smooth transitions",
        "EmailJS contact form with validation",
        "Programming Languages & Backend skills sections",
      ],
    },
  },
];

/* ── Tech tag pill ── */
function TagPill({ tag }) {
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 text-xs font-semibold text-violet-700 bg-violet-50 border border-violet-100 rounded-full">
      {tag}
    </span>
  );
}

/* ── Reusable Project Card ── */
function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="w-full bg-white rounded-2xl border border-purple-100 shadow-lg hover:shadow-xl hover:border-violet-200 transition-all duration-500 overflow-hidden"
    >
      {/* Gradient accent bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${project.gradient}`} />

      <div className="p-6 sm:p-8">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
          {/* Icon + Title */}
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center shadow-md shrink-0`}>
              <i className={`${project.icon} text-white text-base`} />
            </div>
            <div>
              <span className="text-xs font-semibold text-violet-500 uppercase tracking-wider">
                {project.category}
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight">
                {project.title}
              </h2>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 shrink-0">
            {project.githubUrl && project.githubUrl !== "#" ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} GitHub`}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-gray-900 hover:bg-gray-700 text-white text-sm font-semibold rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-md"
              >
                <i className="fa-brands fa-github" /> GitHub
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-gray-100 text-gray-400 text-sm font-semibold rounded-xl cursor-not-allowed">
                <i className="fa-brands fa-github" /> Coming Soon
              </span>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-violet-600 to-purple-600 text-white text-sm font-semibold rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-md"
              >
                <i className="fa-solid fa-arrow-up-right-from-square" /> Live
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <TagPill key={tag} tag={tag} />
          ))}
        </div>

        {/* View Details toggle */}
        <button
          id={`project-details-${project.id}`}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
            open
              ? "bg-violet-600 text-white border-violet-600 shadow-md shadow-violet-200"
              : "bg-white text-violet-700 border-violet-200 hover:bg-violet-50 hover:border-violet-400"
          }`}
        >
          {open ? (
            <>
              <i className="fa-solid fa-chevron-up text-xs" /> Hide Details
            </>
          ) : (
            <>
              <i className="fa-solid fa-chevron-down text-xs" /> View Details
            </>
          )}
        </button>

        {/* Expandable details panel */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-5 p-5 sm:p-6 bg-gradient-to-br from-violet-50 to-fuchsia-50 rounded-xl border border-violet-100">
                <p className="text-sm sm:text-base text-gray-700 mb-4 leading-relaxed font-medium">
                  {project.details.summary}
                </p>
                <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <i className="fa-solid fa-list-check text-violet-500" /> Key Features
                </h3>
                <ul className="space-y-2">
                  {project.details.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <i className="fa-solid fa-check text-violet-500 mt-0.5 shrink-0 text-xs" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════
   Main Projects Component
══════════════════════════════════════════════════ */
function Projects() {
  return (
    <section className="min-h-screen purple-gradient-bg py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title="My Projects"
          subtitle="A collection of things I've built — each one a new learning experience."
        />

        <div className="flex flex-col gap-6">
          {projectsData.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* More projects coming soon */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 text-center"
        >
          <p className="text-gray-400 text-sm font-medium">
            <i className="fa-solid fa-clock mr-1.5" /> More projects coming soon...
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
