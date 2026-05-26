import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const NAV_LINKS = [
  { name: "Home",      path: "/" },
  { name: "About",     path: "/about" },
  { name: "Education", path: "/education" },
  { name: "Skills",    path: "/skills" },
  { name: "Projects",  path: "/projects" },
  { name: "Contact",   path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Add shadow on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const isActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-lg shadow-lg shadow-purple-100/40 border-b border-purple-100"
          : "bg-white/80 backdrop-blur-md border-b border-purple-50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[70px]">

          {/* Logo / Brand */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-extrabold text-sm">N</span>
            </div>
            <span className="font-extrabold text-lg text-gray-800 group-hover:text-violet-700 transition-colors duration-300 hidden sm:block">
              Naveen<span className="text-violet-600">.</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3 lg:px-4 py-2 rounded-lg text-sm lg:text-[15px] font-semibold transition-all duration-300 group ${
                  isActive(item.path)
                    ? "text-violet-700"
                    : "text-gray-600 hover:text-violet-700"
                }`}
              >
                {/* Active / hover background pill */}
                <span
                  className={`absolute inset-0 rounded-lg transition-all duration-300 ${
                    isActive(item.path)
                      ? "bg-violet-50"
                      : "bg-transparent group-hover:bg-violet-50/60"
                  }`}
                />
                <span className="relative z-10">{item.name}</span>
                {/* Active dot */}
                {isActive(item.path) && (
                  <motion.span
                    layoutId="navDot"
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-violet-600"
                  />
                )}
              </Link>
            ))}
          </div>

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
