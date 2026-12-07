import { useState, useEffect } from "react";
import { useReducedMotion } from "motion/react";

function Typewriter({ text, start = false, speed = 50, delay = 0 }) {
  const [displayedText, setDisplayedText] = useState("");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!start || reduceMotion) return;
    let index = 0;
    let interval;

    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        index++;
        setDisplayedText(text.slice(0, index));
        if (index >= text.length) {
          clearInterval(interval);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, start, speed, delay, reduceMotion]);

  return (
    <span className="relative inline-block">
      <span className="sr-only">{text}</span>
      <span className="invisible" aria-hidden="true">
        {text}
      </span>
      <span className="absolute inset-0" aria-hidden="true">
        {reduceMotion ? text : displayedText}
      </span>
    </span>
  );
}

export default Typewriter;
