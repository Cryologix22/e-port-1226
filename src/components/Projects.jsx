import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";

function Projects() {
  return (
    <section
      id="projects"
      className="relative w-full py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          index="02"
          label="Project Archive"
          title="From Concept to Creation"
          subtitle="A collection of ideas engineered into digital experiences."
        />
        <div className="mt-16 md:mt-24 flex flex-col gap-24 md:gap-32">
  {projects.map((project, index) => (
    <ProjectCard
      key={project.id}
      project={project}
      index={index}
    />
  ))}
</div>
      </div>
    </section>
  );
}

export default Projects;