import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./components/SectionHeading";

/* ══════════════════════════════════════════════════
   Project Data
══════════════════════════════════════════════════ */
const projectsData = [
  {
    id: "aarohi-bridals",
    title: "Aarohi Bridals",
    category: "eCommerce Website",
    icon: "fa-solid fa-cart-shopping",
    gradient: "from-violet-600 to-purple-700",
    githubUrl: null,
    liveUrl: "https://aarohibridals.in/",
    description:
      "An eCommerce bridal website developed and maintained during my internship at AD Soft Technologies, focusing on product management, database integration, and responsive user interface development.",
    tags: ["React", "Node.js", "MongoDB", "eCommerce", "UI/UX"],
    details: {
      summary:
        "Full-stack eCommerce platform for bridal wear with secure database integration.",
      highlights: [
        "Product catalog management and display",
        "Secure database integration for orders and users",
        "Fully responsive user interface",
        "Optimized for performance and user experience",
      ],
    },
  },
  {
    id: "stumpmic-ai",
    title: "Stumpmic.ai Platform",
    category: "Enterprise Application",
    icon: "fa-solid fa-file-invoice-dollar",
    gradient: "from-blue-600 to-indigo-700",
    githubUrl: null,
    liveUrl: "https://stumpmic.ai/",
    description:
      "An AI-powered enterprise application developed during my internship at StumpmicAI. I focused on building critical backend and frontend features, including automated monthly invoice generation and a real-time subscription billing page.",
    tags: ["React", "FastAPI", "Firebase", "Automation", "Billing"],
    details: {
      summary:
        "Full-stack development for an AI enterprise platform, streamlining billing and invoice processes.",
      highlights: [
        "Developed an automated monthly invoice generation system",
        "Built a real-time billing page for subscription management",
        "Authored comprehensive test cases and conducted rigorous testing to ensure platform stability",
        "Integrated scalable database solutions using Firebase Firestore",
        "Collaborated with cross-functional teams to deliver bug fixes and features",
      ],
    },
  },
  {
    id: "handfreez",
    title: "AI HCI System – HandFreez",
    category: "Final Year Project",
    icon: "fa-solid fa-hand-sparkles",
    gradient: "from-purple-600 to-fuchsia-600",
    githubUrl: "https://github.com/Rajesh-kanna24/HandFreez_Website",
    liveUrl: "https://handfreez-website-ai-hci-system.onrender.com/",
    description:
      "An AI-powered gesture recognition system developed to enable hands-free computer interaction using computer vision and machine learning techniques.",
    tags: ["Python", "Computer Vision", "Machine Learning", "AI", "HCI"],
    details: {
      summary:
        "Real-time hand gesture recognition system replacing traditional mouse and keyboard inputs.",
      highlights: [
        "Developed AI-powered gesture recognition for hands-free control",
        "Utilized Computer Vision and Machine Learning algorithms",
        "Implemented real-time gesture detection",
        "Automation features to enhance accessibility and UX",
      ],
    },
  },
  {
    id: "resume-optimizer",
    title: "AI Resume Optimizer",
    category: "Mini Project",
    icon: "fa-solid fa-file-signature",
    gradient: "from-fuchsia-600 to-pink-600",
    githubUrl: "https://github.com/Naveenkumarvasan05/AI-Powerd-CV-optimizer",
    liveUrl: null,
    description:
      "An AI-powered resume optimization tool built using the Gemini API to improve ATS scores and enhance resume content based on specific job descriptions.",
    tags: ["Python", "Gemini API", "AI", "NLP", "ATS"],
    details: {
      summary:
        "Smart resume analyzer that aligns user resumes with job descriptions to maximize ATS scores.",
      highlights: [
        "Integrated Gemini API for intelligent content enhancement",
        "Job description alignment analysis",
        "Automated ATS score improvement suggestions",
        "Intelligent recommendation features for better structuring",
      ],
    },
  },
  {
    id: "rag-assistant",
    title: "Mini Workspace Assistant with RAG",
    category: "Mini Project",
    icon: "fa-solid fa-robot",
    gradient: "from-pink-600 to-rose-600",
    githubUrl: "https://github.com/Naveen2504-snk/Workspaceassistant_with_rag",
    liveUrl: null,
    description:
      "An AI-powered document question-answering assistant integrating RAG architecture with FastAPI and FAISS for semantic search and LLM-based contextual response generation.",
    tags: ["Python", "FastAPI", "FAISS", "RAG", "Groq", "LLM"],
    details: {
      summary:
        "Advanced question-answering workspace assistant using Retrieval-Augmented Generation.",
      highlights: [
        "Integrated RAG architecture with FastAPI and FAISS",
        "Built an AI-powered document QA assistant",
        "Implemented vector embeddings for semantic search",
        "LLM-based contextual response generation using Groq",
      ],
    },
  },
  {
    id: "portfolio",
    title: "Personal Portfolio",
    category: "Modern Web Showcase",
    icon: "fa-solid fa-laptop-code",
    gradient: "from-violet-600 via-purple-600 to-fuchsia-600",
    githubUrl: "https://github.com/Naveenkumarvasan05",
    liveUrl: "https://naveen-snk05-portfolio.vercel.app/",
    description:
      "A responsive, state-of-the-art developer portfolio built with React, Tailwind CSS, and Framer Motion to showcase my enterprise internships, AI projects, and verified certifications.",
    tags: ["React", "Tailwind CSS", "Framer Motion", "EmailJS", "UI/UX"],
    details: {
      summary:
        "An interactive, highly polished web experience featuring smooth scroll-spy navigation, vibrant micro-animations, and verified document integrations.",
      highlights: [
        "Crafted with engaging entrance and hover micro-animations via Framer Motion",
        "Interactive EmailJS contact form with real-time validation and feedback",
        "Seamless Google Drive integration for viewing verified credentials and downloadable resume",
        "Optimized architecture with modern design tokens and blazing fast performance",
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
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm font-semibold rounded-xl transition-all duration-300"
              >
                <i className="fa-brands fa-github" /> GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-violet-600 to-purple-600 text-white text-sm font-semibold rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-md"
              >
                <i className="fa-solid fa-arrow-up-right-from-square" /> Visit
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
    <section className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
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
