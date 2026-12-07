import { technologies } from "../data/technologies";
import TechCard from "./TechCard";
import { motion } from "motion/react";

const stackVariants = {
  hidden: {},
  visible: (index = 0) => ({
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1 + index * 0.35,
    },
  }),
};

const techVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

function TechStack() {
  return (
    <div className="flex flex-col gap-8 min-w-0">
      <span
        className="text-xs uppercase tracking-[0.3em]
                       text-cyan-400 text-glow"
      >
        Technology Arsenal
      </span>
      {technologies.map((category, index) => (
        <div key={category.id} className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <h3
              className="text-xs uppercase tracking-widest
                           text-slate-400"
            >
              {category.label}
            </h3>
            <div
              className="h-px flex-1 bg-linear-to-r
                            from-cyan-400/30 to-transparent"
            />
          </div>
          <motion.div
            custom={index}
            variants={stackVariants}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            {category.items.map((tech, index) => (
              <motion.div
                key={tech.name}
                variants={techVariants}
                className="h-full min-w-0"
              >
                <TechCard {...tech} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      ))}
    </div>
  );
}

export default TechStack;
