"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

export default function TextReveal({
  text,
  className = "",
  delay = 0,
  as = "h1",
}: TextRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const Component = motion[as];
  const words = text.split(" ");

  return (
    <Component ref={ref} className={`overflow-hidden ${className}`}>
      <div className="flex flex-wrap">
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="inline-block mr-2 overflow-hidden">
            <motion.span
              initial={{ opacity: 0, y: 120 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 120 }}
              transition={{
                duration: 1,
                delay: delay + wordIndex * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {word}
            </motion.span>
          </span>
        ))}
      </div>
    </Component>
  );
}
