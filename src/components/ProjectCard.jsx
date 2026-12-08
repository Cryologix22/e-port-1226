import GlowCard from "./GlowCard";
import CryoButton from "./CryoButton";
import ProjectTech from "./ProjectTech";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { motion } from "motion/react";

const projectVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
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

function ProjectCard({ project, index }) {
  const {
    id,
    name,
    category,
    description,
    technologies,
    image,
    liveUrl,
    githubUrl,
  } = project;

  const isReversed = index % 2 !== 0;

  return (
    <motion.article
      variants={projectVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="grid grid-cols-1 lg:grid-cols-2
                 gap-10 lg:gap-16 items-center"
    >
      <motion.div
        variants={panelVariants}
        custom={isReversed ? 1 : -1}
        className={isReversed ? "lg:order-2" : ""}
      >
        <GlowCard className="w-full">
          <div
            className="relative aspect-video w-full
                       overflow-hidden rounded-md
                       bg-slate-900"
          >
            {image ? (
              <img
                src={image}
                alt={`${name} application preview`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                className="flex h-full w-full
                           items-center justify-center
                           font-display text-cyan-200/50"
              >
                {name}
              </div>
            )}
          </div>
        </GlowCard>
      </motion.div>
      <motion.div
        variants={panelVariants}
        custom={isReversed ? -1 : 1}
        className={`flex flex-col gap-5 ${isReversed ? "lg:order-1" : ""}`}
      >
        <span
          className="font-display text-xs tracking-widest
                     text-cyan-400 text-glow"
        >
          PROJECT_{id}
        </span>
        <h3 className="font-display text-3xl md:text-4xl">{name}</h3>
        <span
          className="font-body text-sm uppercase
                     tracking-widest text-cyan-300"
        >
          {category}
        </span>
        <p className="font-body leading-relaxed text-slate-300">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <ProjectTech key={tech} name={tech} />
          ))}
        </div>
        <div className="flex flex-wrap gap-4 pt-3">
          {liveUrl && (
            <CryoButton
              href={liveUrl}
              variant="primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={16} />
              Live Demo
            </CryoButton>
          )}
          {githubUrl && (
            <CryoButton
              href={githubUrl}
              variant="secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={16} />
              Source Code
            </CryoButton>
          )}
        </div>
      </motion.div>
    </motion.article>
  );
}

export default ProjectCard;
