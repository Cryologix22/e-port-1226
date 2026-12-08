import { ArrowUp } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

function BackToTop() {
  const reduceMotion = useReducedMotion();

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  return (
    <motion.button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      whileHover={reduceMotion ? {} : { y: -4 }}
      whileTap={reduceMotion ? {} : { scale: 0.9 }}
      className="group flex h-12 w-12 shrink-0
        items-center justify-center rounded-md
        border border-cryo/30 bg-cryo/5
        text-cryo cursor-pointer
        transition-colors duration-300
        hover:border-cryo hover:bg-cryo/10
        hover:shadow-[0_0_15px_#00d9ff40]
        focus-visible:outline-2 focus-visible:outline-cryo"
    >
      <ArrowUp size={22} />
    </motion.button>
  );
}

export default BackToTop;