import { motion } from "motion/react";

function CryoFog({ isUnlocking }) {
  return (
    <div className="cryo-fog" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => (
        <motion.div
          key={index}
          className={`cryo-fog__cloud cloud--${index}`}
          initial={{
            opacity: 0,
            scale: 0.2,
          }}
          animate={
            isUnlocking
              ? {
                  opacity: [0, 0.8, 0.6, 0],
                  scale: [0.2, 1, 1.8, 3],
                  x: index % 2 === 0 ? -180 : 180,
                  y: 120,
                }
              : {
                  opacity: 0,
                  scale: 0.2,
                  x: 0,
                  y: 0,
                }
          }
          transition={{
            delay: 1.5 + index * 0.12,
            duration: 3.5 + index * 0.15,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

export default CryoFog;
