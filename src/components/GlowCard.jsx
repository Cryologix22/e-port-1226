import { motion, useMotionValue, useTransform, useSpring } from "motion/react";

function GlowCard({ children,
  color = "#00d9ff",
  className = "",
  compact = false,
interactive = true, }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]));
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]));
  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      className={`glow-card
  ${compact ? "glow-card--compact" : ""}
  ${interactive ? "cursor-pointer" : "cursor-auto"}
  ${className}
`}
  onMouseMove={interactive ? handleMouseMove : undefined}
onMouseLeave={interactive ? handleMouseLeave : undefined}
  style={{
  rotateX: interactive ? rotateX : 0,
  rotateY: interactive ? rotateY : 0,
  transformPerspective: 800,
  "--card-glow": color,
}}
      whileHover={interactive ? { y: -4, scale: 1.02 } : undefined}
whileTap={interactive ? { y: -10, scale: 1.05 } : undefined}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 10,
      }}
    >
      <span className="corner top-left" aria-hidden="true" />
      <span className="corner top-right" aria-hidden="true" />
      <span className="corner bottom-left" aria-hidden="true" />
      <span className="corner bottom-right" aria-hidden="true" />
      {children}
    </motion.div>
  );
}

export default GlowCard;
