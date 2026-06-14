import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Theme from "./Theme";

const links = ["home", "about", "projects", "contacts"];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["home", "about", "projects", "contacts"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop - 120;
          const bottom = top + el.offsetHeight;
          if (window.scrollY >= top && window.scrollY < bottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed left-0 right-0 z-50 transition-all duration-500 flex flex-col items-center justify-center ${
        scrolled ? "top-4 px-4" : "top-0 w-full"
      }`}
    >
      <div
        className={`w-full transition-all duration-500 ${
          scrolled
            ? "max-w-4xl glass-nav rounded-2xl px-6 shadow-xl shadow-blue-500/5 border border-white/20 dark:border-white/5"
            : "max-w-6xl px-6 bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between h-16">

          <a href="#home" className="flex items-center gap-2">
            <img src="/logo_black.png" alt="MBF" className="h-11 sm:h-12 w-auto block dark:hidden transition-transform duration-300 hover:scale-105" />
            <img src="/logo_white.png" alt="MBF" className="h-11 sm:h-12 w-auto hidden dark:block transition-transform duration-300 hover:scale-105" />
          </a>

          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l}
                href={`#${l}`}
                className={`relative px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${
                  activeSection === l
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                }`}
              >
                {activeSection === l && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-blue-500/10 dark:bg-blue-400/10 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10 capitalize">{l}</span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Theme />

            <button
              className="md:hidden relative w-6 h-5"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span className="absolute inset-0 flex flex-col justify-between py-[3px]">
                <motion.span
                  animate={menuOpen ? { rotate: 45, y: 5.5 } : { rotate: 0, y: 0 }}
                  className="block h-[2px] w-full bg-gray-700 dark:bg-gray-300 rounded-full origin-center"
                />
                <motion.span
                  animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="block h-[2px] w-full bg-gray-700 dark:bg-gray-300 rounded-full"
                />
                <motion.span
                  animate={menuOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }}
                  className="block h-[2px] w-full bg-gray-700 dark:bg-gray-300 rounded-full origin-center"
                />
              </span>
            </button>
          </div>

        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`md:hidden overflow-hidden mt-2 max-w-sm w-full glass-card rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-800/40 p-4 ${
              scrolled ? "mx-4" : "w-full"
            }`}
          >
            <div className="space-y-1">
              {links.map((l) => (
                <a
                  key={l}
                  href={`#${l}`}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-semibold capitalize transition-colors ${
                    activeSection === l
                      ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900"
                  }`}
                >
                  {l}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
