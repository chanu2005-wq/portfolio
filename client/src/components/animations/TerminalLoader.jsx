import { useState, useEffect } from "react";
import "./TerminalLoader.css";

const MESSAGES = [
  "Building scalable web applications...",
  "Exploring AI & Machine Learning...",
  "Turning ideas into real-world projects...",
  "Solving problems with clean code...",
  "Crafting intelligent digital experiences...",
  "Always learning. Always building...",
];

export default function TerminalLoader() {
  const [messageIndex, setMessageIndex] = useState(0);
  const [typedText, setTypedText] = useState("");

  // Typewriter Effect
  useEffect(() => {
    const target = MESSAGES[messageIndex];
    let index = 0;

    setTypedText("");

    const interval = setInterval(() => {
      index += 1;
      setTypedText(target.slice(0, index));

      if (index >= target.length) {
        clearInterval(interval);
      }
    }, 60);

    return () => clearInterval(interval);
  }, [messageIndex]);

  // Cycle Through Messages
  useEffect(() => {
    const timer = setTimeout(() => {
      setMessageIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 2600);

    return () => clearTimeout(timer);
  }, [messageIndex]);

  return (
    <div className="terminal-loader">
      {/* Terminal Header */}
      <div className="terminal-header">
        <div className="window-controls">
          <span className="control control-close" />
          <span className="control control-minimize" />
          <span className="control control-maximize" />
        </div>

        <span className="terminal-title">terminal</span>
      </div>

      {/* Terminal Body */}
      <div className="terminal-body">
        <div className="prompt">
          <span className="typed-text">{typedText}</span>
          <span className="cursor">_</span>
        </div>
      </div>
    </div>
  );
}
