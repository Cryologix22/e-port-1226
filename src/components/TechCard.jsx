import GlowCard from "./GlowCard";

function TechCard({ name, icon: Icon, color }) {
  return (
    <GlowCard
      color={color}
      compact
      className="group"
    >

    <div
      className="flex flex-col items-center justify-center
      gap-3 p-5 rounded-xl border border-cyan-400/10
      bg-white/2 h-full"
      >
      <Icon className="text-4xl text-glow" style={{ color }} aria-hidden="true" />
      <span className="text-xs text-center text-glow" style={{ color }}>{name}</span>
    </div>
        </GlowCard>
  );
}

export default TechCard;
