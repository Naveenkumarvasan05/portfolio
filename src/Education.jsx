import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "./components/SectionHeading";

const educationData = [
  {
    id: "sslc",
    degree: "SSLC (10th Grade)",
    icon: "fa-solid fa-school",
    school: "Nadar Saraswathi Higher Secondary School",
    mapLink: "https://maps.app.goo.gl/AXGDpcmjgqXj8RsNA",
    period: "2019 – 2020",
    score: "80%",
    scoreLabel: "Percentage",
    field: null,
    color: "from-violet-500 to-purple-600",
  },
  {
    id: "hsc",
    degree: "HSC (12th Grade)",
    icon: "fa-solid fa-book-open",
    school: "Nadar Saraswathi Higher Secondary School",
    mapLink: "https://maps.app.goo.gl/AXGDpcmjgqXj8RsNA",
    period: "2021 – 2022",
    score: "80%",
    scoreLabel: "Percentage",
    field: null,
    color: "from-purple-500 to-fuchsia-500",
  },
  {
    id: "be",
    degree: "Bachelor of Engineering",
    icon: "fa-solid fa-graduation-cap",
    school: "Bharath Niketan Engineering College",
    mapLink: "https://maps.app.goo.gl/XyonacfwvnPjAY96A",
    period: "2022 – 2026",
    score: "8.0",
    scoreLabel: "CGPA",
    field: "Computer Science & Engineering",
    color: "from-fuchsia-500 to-pink-500",
  },
];

function EducationCard({ data, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(168,85,247,0.2)" }}
      className="w-full max-w-2xl bg-white rounded-2xl border border-purple-100 shadow-lg overflow-hidden hover:border-violet-300 transition-all duration-500 cursor-default"
    >
      {/* Top gradient accent bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${data.color}`} />

      <div className="p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${data.color} flex items-center justify-center shadow-md shrink-0`}>
              <i className={`${data.icon} text-white text-lg`} />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">{data.degree}</h2>
              {data.field && (
                <p className="text-sm text-violet-600 font-medium mt-0.5 flex items-center gap-1">
                  <i className="fa-solid fa-laptop text-xs" /> {data.field}
                </p>
              )}
            </div>
          </div>

          {/* Score badge */}
          <div className="shrink-0 text-center bg-violet-50 border border-violet-200 rounded-xl px-3 py-2">
            <div className="text-2xl font-extrabold text-violet-700">{data.score}</div>
            <div className="text-xs text-gray-500 font-medium">{data.scoreLabel}</div>
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
          {/* Institution */}
          <a
            href={data.mapLink}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-gray-600 hover:text-violet-700 transition-colors duration-300 group text-sm sm:text-base font-medium"
          >
            <i className="fa-solid fa-location-dot text-violet-500 shrink-0" />
            <span className="group-hover:underline underline-offset-2">{data.school}</span>
            <i className="fa-solid fa-external-link-alt text-xs text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>

          {/* Period */}
          <div className="flex items-center gap-2 text-gray-500 text-sm sm:text-base font-medium shrink-0">
            <i className="fa-solid fa-calendar-alt text-violet-500" />
            <span>{data.period}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Education() {
  return (
    <section className="min-h-screen purple-gradient-bg py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="My Academic Journey"
          subtitle="The milestones that shaped my knowledge and passion for technology."
        />

        {/* Timeline-style vertical layout */}
        <div className="relative flex flex-col items-center gap-6">
          {educationData.map((item, i) => (
            <EducationCard key={item.id} data={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
