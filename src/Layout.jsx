import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./Navbar";
import "./App.css";

function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen purple-gradient-bg">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="pt-16 md:pt-[70px]"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
    </div>
  );
}

export default Layout;
