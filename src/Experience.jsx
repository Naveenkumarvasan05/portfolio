import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "./components/SectionHeading";

const experienceData = [
  {
    id: "stumpmicai",
    role: "AI Engineer Intern",
    company: "StumpmicAI",
    period: "June 2026 - July 2026",
    icon: "fa-solid fa-robot",
    color: "from-fuchsia-500 to-pink-600",
    responsibilities: [
      "Developed and maintained frontend and backend features for AI-powered enterprise applications.",
      "Built and integrated FastAPI, managed Firebase Firestore, and implemented scalable database solutions.",
      "Worked on subscription billing, invoice generation, automation workflows, testing, and bug fixing.",
      "Conducted technical research, integration analysis, and collaborated with cross-functional teams to deliver high-quality software solutions."
    ]
  },
  {
    id: "adsoft",
    role: "Software Engineer Intern",
    company: "AD Soft Technologies",
    period: "Jan 2026 – June 2026",
    icon: "fa-solid fa-code",
    color: "from-violet-500 to-purple-600",
    responsibilities: [
      "Contributed to the development of responsive and user-friendly web applications.",
      "Built and maintained dynamic websites using modern web technologies.",
      "Integrated Firebase services, including Authentication and Firestore Database.",
      "Collaborated with the team to design, test, and deploy web solutions."
    ]
  }
];

function ExperienceCard({ data, index }) {
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={`relative flex flex-col lg:flex-row items-center w-full my-8 ${
        isLeft ? "lg:justify-start" : "lg:justify-end"
      }`}
    >
      {/* Timeline Node (Desktop) */}
      <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white border-4 border-violet-100 shadow-md items-center justify-center z-10">
        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${data.color} flex items-center justify-center text-white text-sm shadow-inner`}>
          <i className={data.icon} />
        </div>
      </div>

      {/* Content Card */}
      <div className="w-full lg:w-5/12 group perspective">
        <div
          className={`relative p-6 sm:p-8 bg-white/80 backdrop-blur-sm rounded-2xl border border-violet-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-4px_rgba(168,85,247,0.15)] transition-all duration-300
            ${isLeft ? "lg:mr-8 xl:mr-12" : "lg:ml-8 xl:ml-12"}
          `}
        >
          {/* Connector Arrow (Desktop) */}
          <div
            className={`hidden lg:block absolute top-8 w-4 h-4 bg-white border-violet-100 transform rotate-45
              ${isLeft ? "-right-2 border-t border-r" : "-left-2 border-b border-l"}
            `}
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-800 group-hover:text-violet-700 transition-colors">
                {data.role}
              </h3>
              <p className="text-sm font-semibold text-violet-600 mt-1 flex items-center gap-2">
                <i className="fa-solid fa-building text-gray-400" /> {data.company}
              </p>
            </div>
            <span className="inline-block px-3 py-1 bg-violet-50 text-violet-700 text-xs font-bold rounded-full border border-violet-100 whitespace-nowrap">
              {data.period}
            </span>
          </div>

          <ul className="space-y-2 mt-4 border-t border-gray-100 pt-4">
            {data.responsibilities.map((resp, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600 leading-relaxed">
                <i className="fa-solid fa-caret-right text-violet-400 mt-1 text-xs shrink-0" />
                {resp}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

function Experience() {
  return (
    <section className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Professional Experience"
          subtitle="My journey in the tech industry so far."
          icon={<i className="fa-solid fa-briefcase text-violet-500" />}
        />

        {/* Timeline container */}
        <div className="relative flex flex-col items-center mt-12 w-full">
          {/* Vertical line (Desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-violet-100 via-fuchsia-100 to-transparent -translate-x-1/2 rounded-full" />
          
          {experienceData.map((item, i) => (
            <ExperienceCard key={item.id} data={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
