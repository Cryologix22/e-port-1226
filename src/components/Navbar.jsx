import { Snowflake, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import CryoButton from "./CryoButton";

const menuVariants = {
  hidden: {
    opacity: 0,
    y: -12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.25,
      staggerChildren: 0.08,
    },
  },
};

const linkVariants = {
  hidden: {
    opacity: 0,
    x: -12,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.2,
    },
  },
};

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("main[id], section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
  rootMargin: "-30% 0px -60% 0px",
  threshold: 0,
},
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    function handleEscape(e) {
      if (e.key === "Escape") {
        setIsOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    function handleResize(e) {
      if (e.matches) {
        setIsOpen(false);
      }
    }

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full px-6 pt-6">
      <nav className="navbar max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-3">
          <Snowflake
            size={28}
            strokeWidth={1.5}
            className="text-cryo drop-shadow-[0_0_8px_currentColor] text-glow"
          />
          <span className="font-display font-bold text-frost">
            CRYO<span className="text-cryo text-glow">GENESIS</span>
          </span>
        </a>
        <ul className="hidden md:flex items-center gap-8 font-body text-glacial">
          <li>
            <a
              href="#home"
              className={`nav-link ${activeSection === "home" ? "active" : ""}`}
              aria-current={activeSection === "home" ? "location" : undefined}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className={`nav-link ${activeSection === "about" ? "active" : ""}`}
              aria-current={activeSection === "about" ? "location" : undefined}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className={`nav-link ${activeSection === "projects" ? "active" : ""}`}
              aria-current={
                activeSection === "projects" ? "location" : undefined
              }
            >
              Projects
            </a>
          </li>
        </ul>
        <div className="hidden md:block">
          <CryoButton
            href="#contact"
            className={
              activeSection === "contact" ? "cryo-button--current" : ""
            }
            aria-current={activeSection === "contact" ? "location" : undefined}
          >
            Contact
            <Mail size={18} strokeWidth={1.5} />
          </CryoButton>
        </div>
        <button
          type="button"
          id="menu-toggle"
          aria-controls={isOpen ? "mobile-menu" : undefined}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="md:hidden relative w-11 h-11 border border-cryo/30 rounded-md flex items-center justify-center"
        >
          <motion.span
            className="hamburger-line"
            animate={{
              y: isOpen ? 0 : -8,
              rotate: isOpen ? 45 : 0,
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 20,
            }}
          />

          <motion.span
            className="hamburger-line"
            animate={{
              opacity: isOpen ? 0 : 1,
              scaleX: isOpen ? 0 : 1,
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 20,
            }}
          />

          <motion.span
            className="hamburger-line"
            animate={{
              y: isOpen ? 0 : 8,
              rotate: isOpen ? -45 : 0,
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 20,
            }}
          />
        </button>
      </nav>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="navbar md:hidden absolute top-full left-6 right-6 mt-3 p-6"
          >
            <ul className="flex flex-col gap-6 text-glacial font-body">
              <motion.li variants={linkVariants}>
                <a
                  href="#home"
                  onClick={() => setIsOpen(false)}
                  className={`mobile-link ${activeSection === "home" ? "active" : ""}`}
                  aria-current={
                    activeSection === "home" ? "location" : undefined
                  }
                >
                  Home
                </a>
              </motion.li>

              <motion.li variants={linkVariants}>
                <a
                  href="#about"
                  onClick={() => setIsOpen(false)}
                  className={`mobile-link ${activeSection === "about" ? "active" : ""}`}
                  aria-current={
                    activeSection === "about" ? "location" : undefined
                  }
                >
                  About
                </a>
              </motion.li>

              <motion.li variants={linkVariants}>
                <a
                  href="#projects"
                  onClick={() => setIsOpen(false)}
                  className={`mobile-link ${activeSection === "projects" ? "active" : ""}`}
                  aria-current={
                    activeSection === "projects" ? "location" : undefined
                  }
                >
                  Projects
                </a>
              </motion.li>

              <motion.li variants={linkVariants}>
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className={`mobile-link ${activeSection === "contact" ? "active" : ""}`}
                  aria-current={
                    activeSection === "contact" ? "location" : undefined
                  }
                >
                  Contact
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
