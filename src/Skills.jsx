import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "./components/SectionHeading";

/* ── Existing image assets ── */
import html      from "./assets/html.png";
import css       from "./assets/css.png";
import js        from "./assets/js.png";
import bootstrap from "./assets/bootstrap.png";
import reactLogo from "./assets/react.png";
import tailwind  from "./assets/tailwind.png";
import nodeJs    from "./assets/njs.png";
import mongodb   from "./assets/mongodb.png";
import sql       from "./assets/sql.png";
import git       from "./assets/git.png";
import github    from "./assets/github.png";
import vscode    from "./assets/vscode.jpeg";

/* ══════════════════════════════════════════════════════
   Skill Data
══════════════════════════════════════════════════════ */
const frontendSkills = [
  { img: html,      label: "HTML5" },
  { img: css,       label: "CSS3" },
  { img: js,        label: "JavaScript" },
  { img: reactLogo, label: "React.js" },
  { img: tailwind,  label: "Tailwind CSS" },
  { img: bootstrap, label: "Bootstrap" },
];

const backendSkills = [
  { img: nodeJs,  label: "Node.js" },
  { img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg", label: "Express.js" },
  { img: mongodb, label: "MongoDB" },
  { img: sql,     label: "MySQL" },
  // Devicon-based entries (no local img)
  { img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg",   label: "Django" },
  { devicon: "devicon-firebase-plain colored", label: "Firebase" },
];

const programmingLanguages = [
  { devicon: "devicon-c-plain colored",        label: "C" },
  { devicon: "devicon-cplusplus-plain colored", label: "C++" },
  { devicon: "devicon-python-plain colored",   label: "Python" },
  { devicon: "devicon-java-plain colored",     label: "Java (Basic)" },
];

const toolsAndDev = [
  { img: git,    label: "Git" },
  { img: github, label: "GitHub" },
  { img: vscode, label: "VS Code" },
  { img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg", label: "Google Cloud" },
];

/* ── Shared card animation variants ── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

const cardVariants = {
  hidden:  { opacity: 0, y: 20, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

/* ── Single Skill Card ── */
function SkillCard({ img, devicon, label }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6, scale: 1.08 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="flex flex-col items-center gap-2 group cursor-default"
    >
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white shadow-md border border-purple-100 flex items-center justify-center overflow-hidden group-hover:shadow-[0_8px_24px_rgba(168,85,247,0.35)] group-hover:border-violet-300 transition-all duration-300">
        {devicon ? (
          <i className={`${devicon} text-4xl sm:text-5xl`} />
        ) : (
          <img src={img} alt={label} className="w-10 h-10 sm:w-12 sm:h-12 object-contain" />
        )}
      </div>
      <span className="text-xs font-semibold text-gray-600 group-hover:text-violet-700 transition-colors duration-300 text-center leading-tight">
        {label}
      </span>
    </motion.div>
  );
}

/* ── Section Block ── */
function SkillBlock({ title, skills, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white rounded-2xl border border-purple-100 shadow-lg p-6 sm:p-8 hover:shadow-xl hover:border-violet-200 transition-all duration-300"
    >
      <div className="flex items-center gap-2 mb-6">
        <div className="h-1 w-8 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500" />
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800">{title}</h2>
      </div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-5 sm:gap-6"
      >
        {skills.map((skill) => (
          <SkillCard key={skill.label} {...skill} />
        ))}
      </motion.div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════
   Main Skills Component
══════════════════════════════════════════════════════ */
function Skills() {
  return (
    <section className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="What I Work With"
          subtitle="Technologies and tools I use to bring ideas to life."
          icon={<i className="fa-solid fa-gear text-yellow-500 animate-spin-slow text-4xl" />}
        />

        <div className="flex flex-col gap-6">
          <SkillBlock title="🎨 Frontend Development" skills={frontendSkills} delay={0} />
          <SkillBlock title="⚙️ Backend Development"  skills={backendSkills}  delay={0.1} />
          <SkillBlock title="💻 Programming Languages" skills={programmingLanguages} delay={0.2} />
          <SkillBlock title="🛠️ Tools & DevOps"        skills={toolsAndDev}    delay={0.3} />
        </div>
      </div>
    </section>
  );
}

export default Skills;
