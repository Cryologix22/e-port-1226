function SectionTitle({ index, label, title, subtitle }) {
  return (
    <div className="flex flex-col items-center text-center gap-4 mb-16">
      <span className="text-xs uppercase tracking-[0.3em] text-cyan-400 text-glow">
        {index} / {label}
      </span>

      <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-wider">
        {title}
      </h2>

      <div className="flex items-center gap-3 w-full max-w-xs">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-cyan-400" />

        <div className="w-2 h-2 rotate-45 bg-cyan-300 shadow-[0_0_12px_#67e8f9] text-glow" />

        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan-400" />
      </div>

      {subtitle && (
        <p className="text-sm md:text-base text-slate-400 max-w-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;
