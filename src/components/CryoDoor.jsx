import CryoTube from "./CryoTube";
import CryoLock from "./CryoLock";
import { motion } from "motion/react";

function CryoDoor({ side, isUnlocking, onUnlock }) {
  return (
    <motion.div
      className={`cryo-door cryo-door--${side}`}
      initial={false}
      animate={{
        x: isUnlocking ? (side === "left" ? "-150%" : "100%") : "0%",
      }}
      transition={{
        delay: isUnlocking ? 1.3 : 0,
        duration: 1.8,
        ease: [0.65, 0, 0.25, 1],
      }}
    >
      <div className="cryo-door__panel">
        {side === "left" && <CryoLock isUnlocking={isUnlocking} onUnlock={onUnlock} />}
        <div className="cryo-door__housing">
          <CryoTube />
          <div className="cryo-door__glass" />
        </div>
      </div>
    </motion.div>
  );
}

export default CryoDoor;
