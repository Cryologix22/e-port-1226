function ProjectTech({ name }) {
  return (
    <span
      className="rounded-md border border-cyan-400/20
                 bg-cyan-400/5 px-3 py-1
                 font-body text-xs text-cyan-200
                 transition-colors duration-300
                 hover:border-cyan-400/60"
    >
      {name}
    </span>
  );
}

export default ProjectTech;