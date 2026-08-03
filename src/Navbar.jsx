import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const NAV_LINKS = [
  { name: "Home",      path: "/" },
  { name: "About",     path: "/about" },
  { name: "Experience", path: "/experience" },
  { name: "Education", path: "/education" },
  { name: "Skills",    path: "/skills" },
  { name: "Projects",  path: "/projects" },
  { name: "Contact",   path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") === "dark" || document.body.classList.contains("dark-theme");
  });
  const location = useLocation();

  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    if (isDark) {
      document.body.classList.add("dark-theme");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-theme");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Add shadow on scroll & Scroll Spy logic
  useEffect(() => {
    const handleScroll = () => {
      // Navbar shadow
      setScrolled(window.scrollY > 20);

      // Scroll Spy (only active on Home page)
      if (location.pathname === "/") {
        const sections = [
          { id: "home", path: "/" },
          { id: "about", path: "/about" },
          { id: "experience", path: "/experience" },
          { id: "education", path: "/education" },
          { id: "skills", path: "/skills" },
          { id: "projects", path: "/projects" },
          { id: "contact", path: "/contact" },
        ];
        
        let current = "/";
        for (const section of sections) {
          const el = document.getElementById(section.id);
          if (el) {
            const rect = el.getBoundingClientRect();
            // 200px threshold from top of viewport
            if (rect.top <= 200) {
              current = section.path;
            }
          }
        }
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial call
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const isActive = (path) => {
    if (location.pathname === "/") {
      return activeSection === path;
    }
    return location.pathname === path;
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-lg shadow-lg shadow-purple-100/40 border-b border-purple-100"
          : "bg-white/80 backdrop-blur-md border-b border-purple-50"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16 md:h-[70px]">

          {/* Logo / Brand */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-extrabold text-base">N</span>
            </div>
            <span className="font-extrabold text-xl tracking-tight text-gray-900 group-hover:text-violet-700 transition-colors duration-300 hidden sm:block">
              Naveen<span className="text-violet-600">.</span>
            </span>
          </Link>

          {/* Desktop Links (Centered) */}
          <div className="hidden md:flex items-center justify-center gap-1 xl:gap-2 mx-auto">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3.5 py-2 rounded-xl text-sm md:text-[14.5px] font-semibold tracking-wide transition-all duration-300 group ${
                  isActive(item.path)
                    ? "text-violet-700 font-bold"
                    : "text-gray-600 hover:text-violet-700"
                }`}
              >
                {/* Active / hover background pill */}
                <span
                  className={`absolute inset-0 rounded-xl transition-all duration-300 ${
                    isActive(item.path)
                      ? "bg-violet-50/90 shadow-sm border border-violet-100/80"
                      : "bg-transparent group-hover:bg-violet-50/50"
                  }`}
                />
                <span className="relative z-10">{item.name}</span>
                {/* Active bottom accent gradient bar */}
                {isActive(item.path) && (
                  <motion.span
                    layoutId="navDot"
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Theme Toggle & Mobile Hamburger (Far Right Corner) */}
          <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setIsDark(!isDark)}
                aria-label="Toggle Theme"
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-violet-50 border border-violet-200 text-violet-700 hover:bg-violet-100 hover:scale-105 active:scale-95 transition-all duration-300 shadow-sm"
              >
                {isDark ? (
                  <i className="fa-solid fa-sun text-amber-400 text-lg transition-transform duration-500 hover:rotate-90" />
                ) : (
                  <i className="fa-solid fa-moon text-violet-700 text-lg transition-transform duration-500 hover:-rotate-12" />
                )}
              </button>

              {/* Hamburger Button (mobile) */}
              <button
                id="nav-hamburger"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
                className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-[5px] rounded-lg hover:bg-violet-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-violet-400"
              >
                <motion.span
                  animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="block w-5 h-0.5 bg-gray-700 rounded-full origin-center"
                />
                <motion.span
                  animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                  className="block w-5 h-0.5 bg-gray-700 rounded-full"
                />
                <motion.span
                  animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="block w-5 h-0.5 bg-gray-700 rounded-full origin-center"
                />
              </button>
            </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 top-16 bg-black/20 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setMenuOpen(false)}
            />

            {/* Slide-down menu panel */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="absolute top-full left-0 right-0 z-50 md:hidden bg-white/98 backdrop-blur-xl border-b border-purple-100 shadow-2xl shadow-purple-100/50"
            >
              <div className="px-4 pt-3 pb-5 flex flex-col gap-1">
                {NAV_LINKS.map((item, i) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.05, duration: 0.25 }}
                  >
                    <Link
                      to={item.path}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-all duration-200 ${
                        isActive(item.path)
                          ? "bg-violet-100 text-violet-700"
                          : "text-gray-700 hover:bg-violet-50 hover:text-violet-700"
                      }`}
                    >
                      {isActive(item.path) && (
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-600 shrink-0" />
                      )}
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
