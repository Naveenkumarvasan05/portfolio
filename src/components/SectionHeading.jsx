import React from "react";
import { motion } from "framer-motion";

/**
 * Reusable Section Heading with gradient text and animated underline
 */
function SectionHeading({ title, subtitle, icon }) {
  return (
    <motion.div
      className="text-center mb-12 md:mb-16"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight inline-flex items-center gap-3 flex-wrap justify-center">
        <span className="bg-gradient-to-r from-violet-700 via-purple-600 to-fuchsia-500 bg-clip-text text-transparent">
          {title}
        </span>
        {icon && <span>{icon}</span>}
      </h1>

      {/* Animated underline */}
      <motion.div
        className="mx-auto mt-4 h-1 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500"
        initial={{ width: 0 }}
        whileInView={{ width: "80px" }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
      />

      {subtitle && (
        <p className="mt-4 text-gray-500 text-base md:text-lg max-w-xl mx-auto font-medium">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export default SectionHeading;
