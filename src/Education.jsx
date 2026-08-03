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

const certificationsData = [
  {
    id: "mern",
    title: "MERN Stack Development",
    issuer: "Professional Certificate",
    icon: "fa-solid fa-layer-group",
    link: "https://drive.google.com/file/d/1c72c37QtrzAzzR6eMrC-vEqZvPDWjITd/view?usp=drive_link",
    color: "from-violet-600 to-purple-600",
  },
  {
    id: "react",
    title: "React Frontend Development",
    issuer: "Professional Certificate",
    icon: "fa-brands fa-react",
    link: "https://drive.google.com/file/d/1RNR1b0F7qGAMRP8qBi1zbW2EK5YZPibu/view?usp=drive_link",
    color: "from-purple-600 to-fuchsia-600",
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
    <section className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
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

        {/* Additional Certifications Section */}
        <div className="mt-24">
          <SectionHeading
            title="Additional Certifications"
            subtitle="Professional certifications demonstrating proficiency in modern web frameworks."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {certificationsData.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5, boxShadow: "0 20px 35px rgba(168,85,247,0.18)" }}
                className="bg-white rounded-2xl border border-purple-100 shadow-lg overflow-hidden hover:border-violet-300 transition-all duration-500 flex flex-col justify-between p-6 sm:p-7 group"
              >
                <div>
                  <div className="flex items-center gap-4 mb-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center shadow-md shrink-0 group-hover:scale-105 transition-transform duration-300`}>
                      <i className={`${cert.icon} text-white text-xl`} />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-violet-500 uppercase tracking-wider block mb-0.5">
                        {cert.issuer}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight">
                        {cert.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-purple-50 flex items-center justify-between gap-3 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-violet-50 text-violet-700 rounded-full border border-violet-200">
                    <i className="fa-solid fa-award text-violet-500" /> Verified Skill
                  </span>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-md transition-all duration-300 hover:scale-105 active:scale-95"
                  >
                    <i className="fa-solid fa-arrow-up-right-from-square" /> View Certificate
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
