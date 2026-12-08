import nicpic from "../assets/nic-pic-t.webp";
import CryoButton from "./CryoButton";
import { Mail, ArrowRight } from "lucide-react";
import StatusIndicator from "./StatusIndicator";
import { motion, useReducedMotion } from "motion/react";
import Typewriter from "./Typewriter";

function Hero({ isUnlocking }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.section
      id="home"
      className="min-h-screen max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center"
      initial={false}
      animate={{
        scale: isUnlocking || reduceMotion ? 1 : 0.7,
      }}
      transition={{
        delay: reduceMotion ? 0 : 2,
        duration: reduceMotion ? 0 : 3,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        originX: 0.5,
        originY: 0.5,
      }}
    >
      <div className="w-full md:w-3/5 flex flex-col items-center md:items-start text-center md:text-left gap-5">
        <motion.div
          className="flex items-center gap-3"
          initial={false}
          animate={{
            opacity: isUnlocking || reduceMotion ? 1 : 0,
            y: isUnlocking || reduceMotion ? 0 : -8,
          }}
          transition={{
            delay: reduceMotion ? 0 : 3,
            duration: reduceMotion ? 0 : 0.4,
            ease: "easeOut",
          }}
        >
          <StatusIndicator
            label="SYSTEM ONLINE"
            className="font-display text-xs tracking-[0.3em] text-cryo text-glow"
          />
        </motion.div>

        <h1 className="font-display text-4xl lg:text-6xl leading-tight">
          <Typewriter
            text="Hi, I'm"
            start={isUnlocking}
            speed={60}
            delay={3300}
          />
          <span className="block text-cryo text-glow mt-2">
            <Typewriter
              text="Nic Cavaciuti."
              start={isUnlocking}
              speed={65}
              delay={3800}
            />
          </span>
        </h1>

        <h2 className="font-display text-lg lg:text-xl tracking-widest text-glacial">
          <Typewriter
            text="Frontend Developer"
            start={isUnlocking}
            speed={45}
            delay={4800}
          />
        </h2>

        <motion.div
          className="hero__accent"
          initial={false}
          animate={{
            scaleX: isUnlocking || reduceMotion ? 1 : 0,
          }}
          transition={{
            delay: reduceMotion ? 0 : 5.7,
            duration: reduceMotion ? 0 : 1.3,
            ease: "easeOut",
          }}
          style={{ originX: 0 }}
        />

        <p className="font-body text-base lg:text-lg text-frost/70 leading-relaxed max-w-lg">
          <Typewriter
            text="From the kitchen to the keyboard, I bring the same passion for creativity, precision, and problem-solving to web development. I enjoy building responsive, interactive experiences and pushing the boundaries of what I can create."
            start={isUnlocking}
            speed={12}
            delay={6000}
          />
        </p>
        <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-2">
          <motion.div
            initial={false}
            animate={{
              opacity: isUnlocking || reduceMotion ? 1 : 0,
              y: isUnlocking || reduceMotion ? 0 : 15,
            }}
            transition={{
              delay: reduceMotion ? 0 : 8.8,
              duration: reduceMotion ? 0 : 0.5,
            }}
          >
            <CryoButton href="#projects" variant="primary">
              View Projects
              <ArrowRight size={18} strokeWidth={1.5} />
            </CryoButton>
          </motion.div>
          <motion.div
            initial={false}
            animate={{
              opacity: isUnlocking || reduceMotion ? 1 : 0,
              y: isUnlocking || reduceMotion ? 0 : 15,
            }}
            transition={{
              delay: reduceMotion ? 0 : 9,
              duration: reduceMotion ? 0 : 0.5,
            }}
          >
            <CryoButton href="#contact">
              Contact Me
              <Mail size={18} strokeWidth={1.5} />
            </CryoButton>
          </motion.div>
        </div>
      </div>
      <motion.div
        className="relative isolate w-full md:w-2/5 flex items-center justify-center"
        initial={false}
        animate={{
          opacity: isUnlocking || reduceMotion ? 1 : 0,
          y: isUnlocking || reduceMotion ? 0 : 40,
          scale: isUnlocking || reduceMotion ? 1 : 0.85,
        }}
        transition={{
          delay: reduceMotion ? 0 : 2.5,
          duration: reduceMotion ? 0 : 2,
          ease: "easeOut",
        }}
      >
        <div className="hero__portrait-glow" aria-hidden="true" />
        <img
          src={nicpic}
          alt="Nic Cavaciuti"
          className="hero__portrait relative z-10 w-full max-w-md object-contain"
        />
      </motion.div>
    </motion.section>
  );
}

export default Hero;
