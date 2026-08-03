import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import SectionHeading from "./components/SectionHeading";

/* ──────────────────────────────────────────────
   EmailJS Configuration
   Replace these values with your actual keys
   from https://www.emailjs.com/
   Service ID  → Dashboard → Email Services
   Template ID → Dashboard → Email Templates
   Public Key  → Dashboard → Account → API Keys
────────────────────────────────────────────── */
const EMAILJS_SERVICE_ID  = "service_uyp1taa";
const EMAILJS_TEMPLATE_ID = "template_nl2kw4m";
const EMAILJS_PUBLIC_KEY  = "nL3-BGnyQFt5_-Huo";

/* ── Social link data ── */
const socialLinks = [
  {
    id: "contact-github",
    icon: "fa-brands fa-github",
    label: "GitHub",
    href: "https://github.com/Naveenkumarvasan05",
    color: "hover:text-gray-900",
  },
  {
    id: "contact-linkedin",
    icon: "fa-brands fa-linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/snk05/",
    color: "hover:text-blue-600",
  },
  {
    id: "contact-email",
    icon: "fa-solid fa-envelope",
    label: "Email",
    href: "mailto:naveenkumarsnk56@gmail.com",
    color: "hover:text-violet-600",
  },
];

/* ── Shared input className ── */
const inputClass =
  "w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-gray-900 placeholder-gray-400 text-sm font-medium " +
  "focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200 " +
  "transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed";

function Contact() {

  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    message: "",
  });
  const [errors, setErrors]   = useState({});
  const [status, setStatus]   = useState("idle"); // idle | sending | success | error

  /* ── Client-side validation ── */
  const validate = () => {
    const e = {};
    if (!formData.user_name.trim()) {
      e.user_name = "Your name is required.";
    }
    if (!formData.user_email.trim()) {
      e.user_email = "Your email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.user_email)) {
      e.user_email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) {
      e.message = "A message is required.";
    } else if (formData.message.trim().length < 10) {
      e.message = "Message must be at least 10 characters.";
    }
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("sending");
    setErrors({});

    /* ─────────────────────────────────────────────────────────
       EmailJS v4.x fix:
       • Use emailjs.send() with an explicit params object instead
         of sendForm() — avoids DOM-reading issues with React
         controlled components.
       • Pass public key as { publicKey } options object — the
         plain-string 4th arg was removed in v4.x.
       • Template variable names MUST match exactly what your
         EmailJS template uses: {{user_name}} {{user_email}} {{message}}
    ───────────────────────────────────────────────────────── */
    const templateParams = {
      user_name:  formData.user_name.trim(),
      user_email: formData.user_email.trim(),
      message:    formData.message.trim(),
    };

    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        { publicKey: EMAILJS_PUBLIC_KEY }
      )
      .then(() => {
        setStatus("success");
        setFormData({ user_name: "", user_email: "", message: "" });
      })
      .catch((err) => {
        // Detailed logging so you can debug in the console
        console.error("EmailJS send failed:");
        console.error("  Status:",  err?.status);
        console.error("  Text:",    err?.text);
        console.error("  Full error:", err);
        setStatus("error");
      });
  };

  const handleReset = () => {
    setStatus("idle");
    setFormData({ user_name: "", user_email: "", message: "" });
    setErrors({});
  };

  return (
    <section className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Get in Touch"
          subtitle="Have a project in mind or just want to say hi? I'd love to hear from you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">

          {/* ── LEFT: Info panel ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6"
          >
            {/* Greeting card */}
            <div className="bg-white rounded-2xl border border-purple-100 shadow-lg p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Let's work together 🚀
              </h2>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base mb-5">
                I'm currently open to internships, freelance projects, and full-time
                opportunities. Whether you have a question or just want to connect —
                feel free to reach out!
              </p>
              <a
                href="/Naveen_Kumar_Resume.pdf"
                download="Naveen_Kumar_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-violet-100 border border-violet-200 text-violet-800 font-bold rounded-xl hover:bg-violet-200 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 text-sm shadow-sm w-max"
              >
                <i className="fa-solid fa-download" /> Download Resume
              </a>
            </div>

            {/* Contact info cards */}
            <div className="flex flex-col gap-3">
              {[
                {
                  icon: "fa-solid fa-envelope",
                  label: "Email",
                  value: "naveenkumarsnk56@gmail.com",
                  href: "mailto:naveenkumarsnk56@gmail.com",
                },
                {
                  icon: "fa-solid fa-location-dot",
                  label: "Location",
                  value: "Madurai, Tamil Nadu, India",
                  href: null,
                },
              ].map((info) => (
                <div
                  key={info.label}
                  className="flex items-center gap-4 p-4 bg-white rounded-xl border border-purple-100 shadow-sm hover:border-violet-200 hover:shadow-md transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center shrink-0">
                    <i className={`${info.icon} text-violet-600`} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{info.label}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-sm font-semibold text-gray-800 hover:text-violet-700 transition-colors truncate block"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-gray-800">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="bg-white rounded-2xl border border-purple-100 shadow-lg p-5">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">
                Find me on
              </p>
              <div className="flex items-center gap-3">
                {socialLinks.map((s) => (
                  <a
                    key={s.id}
                    id={s.id}
                    href={s.href}
                    target={s.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noreferrer"
                    aria-label={s.label}
                    className={`w-11 h-11 flex items-center justify-center rounded-xl border border-gray-100 bg-gray-50 text-gray-600 text-xl ${s.color} hover:bg-violet-50 hover:border-violet-200 hover:scale-110 hover:shadow-md transition-all duration-300`}
                  >
                    <i className={s.icon} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── RIGHT: Contact Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Success State */}
            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl border border-green-200 shadow-lg p-8 text-center"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fa-solid fa-check text-green-600 text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-500 text-sm mb-6">
                  Thanks for reaching out! I'll get back to you as soon as possible.
                </p>
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold rounded-xl text-sm hover:scale-105 transition-all duration-300 shadow-md"
                >
                  Send Another Message
                </button>
              </motion.div>
            )}

            {/* Error State banner */}
            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm font-medium"
              >
                <i className="fa-solid fa-triangle-exclamation" />
                Failed to send. Please try again or email me directly.
                <button onClick={() => setStatus("idle")} className="ml-auto text-red-400 hover:text-red-700 transition-colors">
                  <i className="fa-solid fa-xmark" />
                </button>
              </motion.div>
            )}

            {/* Form (hidden when success) */}
            {status !== "success" && (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white rounded-2xl border border-purple-100 shadow-lg p-6 sm:p-8 flex flex-col gap-5 hover:shadow-xl hover:border-violet-200 transition-all duration-300"
              >
                <div className="mb-1">
                  <h3 className="text-xl font-bold text-gray-900">Send a Message</h3>
                  <p className="text-xs text-gray-400 mt-1 font-medium">All fields are required</p>
                </div>

                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="user_name"
                    placeholder="e.g. Naveen Kumar"
                    value={formData.user_name}
                    onChange={handleChange}
                    disabled={status === "sending"}
                    className={`${inputClass} ${errors.user_name ? "border-red-400 focus:border-red-400 focus:ring-red-100" : ""}`}
                    autoComplete="name"
                  />
                  {errors.user_name && (
                    <p className="text-xs text-red-500 font-medium flex items-center gap-1">
                      <i className="fa-solid fa-circle-exclamation" /> {errors.user_name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-email" className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="user_email"
                    placeholder="you@example.com"
                    value={formData.user_email}
                    onChange={handleChange}
                    disabled={status === "sending"}
                    className={`${inputClass} ${errors.user_email ? "border-red-400 focus:border-red-400 focus:ring-red-100" : ""}`}
                    autoComplete="email"
                  />
                  {errors.user_email && (
                    <p className="text-xs text-red-500 font-medium flex items-center gap-1">
                      <i className="fa-solid fa-circle-exclamation" /> {errors.user_email}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project or just say hello..."
                    value={formData.message}
                    onChange={handleChange}
                    disabled={status === "sending"}
                    className={`${inputClass} resize-none ${errors.message ? "border-red-400 focus:border-red-400 focus:ring-red-100" : ""}`}
                  />
                  <div className="flex justify-between items-center">
                    {errors.message ? (
                      <p className="text-xs text-red-500 font-medium flex items-center gap-1">
                        <i className="fa-solid fa-circle-exclamation" /> {errors.message}
                      </p>
                    ) : (
                      <span />
                    )}
                    <span className={`text-xs font-medium ${formData.message.length > 450 ? "text-red-400" : "text-gray-300"}`}>
                      {formData.message.length}/500
                    </span>
                  </div>
                </div>

                {/* Submit */}
                <button
                  id="contact-submit"
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg shadow-violet-200 hover:shadow-violet-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100 transition-all duration-300 text-sm"
                >
                  {status === "sending" ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-paper-plane" /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-20 pt-8 border-t border-purple-100 text-center"
        >
          <p className="text-gray-500 text-sm font-medium">
            © {new Date().getFullYear()}{" "}
            <span className="text-violet-700 font-semibold">Naveen Kumar</span>. All rights reserved.
          </p>
          <p className="text-gray-400 text-xs mt-1">
            Built with React, Tailwind CSS & Framer Motion
          </p>
        </motion.footer>
      </div>
    </section>
  );
}

export default Contact;
