import GlowCard from "./GlowCard";
import CryoButton from "./CryoButton";
import ProjectTech from "./ProjectTech";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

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
    <article
      className="grid grid-cols-1 lg:grid-cols-2
                 gap-10 lg:gap-16 items-center"
    >
      {/* Project Preview */}
      <div className={isReversed ? "lg:order-2" : ""}>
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
      </div>

      {/* Project Information */}
      <div
        className={`flex flex-col gap-5 ${
          isReversed ? "lg:order-1" : ""
        }`}
      >
        <span
          className="font-display text-xs tracking-widest
                     text-cyan-400 text-glow"
        >
          PROJECT_{id}
        </span>

        <h3 className="font-display text-3xl md:text-4xl">
          {name}
        </h3>

        <span
          className="font-body text-sm uppercase
                     tracking-widest text-cyan-300"
        >
          {category}
        </span>

        <p className="font-body leading-relaxed text-slate-300">
          {description}
        </p>

        {/* Technology Badges */}
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <ProjectTech key={tech} name={tech} />
          ))}
        </div>

        {/* Project CTAs */}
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
      </div>
    </article>
  );
}

export default ProjectCard;