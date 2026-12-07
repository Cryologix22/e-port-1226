import "./App.css";
import { useState } from "react";
import CryoEntrance from "./components/CryoEntrance";
import GlowCard from "./components/GlowCard";
import { CodeXml } from "lucide-react";
import Navbar from "./components/Navbar";
import { MotionConfig } from "motion/react";
import Hero from "./components/Hero";
import About from "./sections/About";
import Projects from "./components/Projects";

function App() {
  const [showEntrance, setShowEntrance] = useState(true);
  const [isUnlocking, setIsUnlocking] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      {showEntrance && (
        <CryoEntrance
          isUnlocking={isUnlocking}
          onUnlock={() => setIsUnlocking(true)}
          onComplete={() => setShowEntrance(false)}
        />
      )}
      <Navbar />
      <Hero isUnlocking={isUnlocking} />
      <About />
      <Projects />
      <section id="contact" className="min-h-screen grid place-items-center">
        <h2 className="font-display text-4xl">Contact</h2>
      </section>
    </MotionConfig>
  );
}

export default App;
