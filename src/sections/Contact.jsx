import SectionTitle from "../components/SectionTitle";
import ContactInfo from "../components/ContactInfo";
import ContactForm from "../components/ContactForm";
import { motion } from "motion/react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const panelVariants = {
  hidden: (direction) => ({
    opacity: 0,
    x: direction * 60,
    y: 20,
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

function Contact() {
  return (
    <motion.section
      id="contact"
      className="relative w-full py-24 md:py-32 overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div variants={headingVariants}>
          <SectionTitle
            index="03"
            label="Communication Terminal"
            title="Establish Connection"
            subtitle="Have a project in mind? Let's engineer something together."
          />
        </motion.div>

        <div
          className="mt-16 md:mt-24 grid grid-cols-1
          lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          <motion.div variants={panelVariants} custom={-1}>
            <ContactInfo />
          </motion.div>

          <motion.div variants={panelVariants} custom={1}>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

export default Contact;
