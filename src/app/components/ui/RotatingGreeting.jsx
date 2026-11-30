"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const GREETINGS = ["Hi,", "Hallo,", "Olá,", "Hola,", "Bonjour,", "Ciao,"];

export default function RotatingGreeting() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % GREETINGS.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <span className="text-brightPurple">
      <AnimatePresence mode="wait">
        <motion.span
          key={currentIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5 }}
          className="w-full text-center"
        >
          {GREETINGS[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
