import { motion } from "motion/react";
import SectionTitle from "../components/SectionTitle";
import Biography from "../components/Biography";
import TechStack from "../components/TechStack";

const aboutVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const biographyVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

function About() {
  return (
    <motion.section
      id="about"
      className="relative w-full py-24 md:py-32"
      variants={aboutVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <div className="mx-auto max-w-7xl px-6">
        <motion.div variants={headingVariants}>
          <SectionTitle
            index="01"
            label="Developer Profile"
            title="Behind the Code"
            subtitle="The experience, mindset, and technology behind my work."
          />
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_7fr]
                        gap-12 items-start">
          <motion.div variants={biographyVariants}>
            <Biography />
          </motion.div>
          <TechStack />
        </div>
      </div>
    </motion.section>
  );
}

export default About;