import "./App.css";
import { useState } from "react";
import { MotionConfig } from "motion/react";
import CryoEntrance from "./components/CryoEntrance";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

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
      <main>
        <Hero isUnlocking={isUnlocking} />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
