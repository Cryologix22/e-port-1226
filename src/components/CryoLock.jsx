import { Snowflake } from "lucide-react";
import { motion } from "motion/react";

function CryoLock({ isUnlocking, onUnlock }) {
  return (
    <div className="cryo-lock">
      <div className="cryo-lock__housing">
        <motion.div
          className="cryo-lock__outer-ring"
          aria-hidden="true"
          initial={false}
          animate={{
            rotate: isUnlocking ? 112.5 : 0,
          }}
          transition={{
            duration: 1,
            ease: [0.65, 0, 0.25, 1],
          }}
        />

        <motion.div
          className="cryo-lock__inner-ring"
          aria-hidden="true"
          initial={false}
          animate={{
            rotate: isUnlocking ? -135 : 0,
          }}
          transition={{
            duration: 1,
            ease: [0.65, 0, 0.25, 1],
          }}
        />

        <motion.button
          type="button"
          className="cryo-lock__core"
          aria-label="Unlock Cryogenesis"
          onClick={onUnlock}
          disabled={isUnlocking}
          initial={false}
          whileHover={
            !isUnlocking
              ? { scale: 1.08, filter: "brightness(1.5)" }
              : undefined
          }
          whileTap={
            !isUnlocking
              ? { scale: 0.92 }
              : undefined
          }
          animate={
            isUnlocking
              ? {
                  scale: [1, 0.85, 1.12, 1],
                  filter: [
                    "brightness(1)",
                    "brightness(1.5)",
                    "brightness(2.5)",
                    "brightness(1.3)",
                  ],
                }
              : {
                  scale: 1,
                  filter: "brightness(1)",
                }
          }
          transition={
            isUnlocking
              ? {
                  duration: 1,
                  ease: "easeInOut",
                  times: [0, 0.3, 0.7, 1],
                }
              : {
                  duration: 0.25,
                  ease: "easeOut",
                }
          }
        >
          <Snowflake
            size={48}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </motion.button>
      </div>
    </div>
  );
}

export default CryoLock;