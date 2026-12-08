import { FileText, ExternalLink } from "lucide-react";
import CryoButton from "./CryoButton";
import StatusIndicator from "./StatusIndicator";

function Biography() {
  return (
    <div className="flex flex-col gap-6">
      <span
        className="text-xs uppercase tracking-[0.3em]
                       text-cyan-400 text-glow"
      >
        The Human Element
      </span>
      <h3 className="text-2xl xl:text-3xl font-bold leading-tight">
        Built on discipline.
        <span className="block text-cyan-400">Driven by curiosity.</span>
      </h3>
      <div
        className="flex flex-col gap-4 text-sm
                      leading-relaxed text-slate-400"
      >
        <p>
          I'm Nic, a front-end developer with over two decades of experience in
          the hospitality industry.
        </p>
        <p>
          My background in leadership, problem-solving, and high-pressure
          environments shapes how I approach development today — with precision,
          adaptability, and attention to detail.
        </p>
        <p>
          I build responsive, interactive web experiences with a focus on clean
          architecture, purposeful design, and continuous improvement.
        </p>
      </div>
      <div
        className="h-px w-full bg-gradient-to-r
                      from-cyan-400/40 to-transparent"
      />
      <div className="flex items-center gap-3">
        <StatusIndicator />
        <span
          className="text-xs uppercase tracking-wider
                         text-cyan-400"
        >
          Available for opportunities
        </span>
        <CryoButton
          href="resume-dec26.pdf"
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          className="flex items-center justify-center gap-3 w-fit"
        >
          <FileText size={18} />
          View Resume
          <ExternalLink size={14} />
        </CryoButton>
      </div>
    </div>
  );
}

export default Biography;
