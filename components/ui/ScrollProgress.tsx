"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLenis } from "@/lib/hooks/useLenis";
import { useRef } from "react";

export default function ScrollProgress() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Use Lenis for accurate scroll progress
  const { scrollYProgress } = useScroll({
    container: containerRef,
    offset: ["start start", "end end"],
  });

  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Sync with Lenis if needed
  useLenis(() => {
    // Empty callback - lenis param unused
  });

  return (
    <motion.div
      ref={containerRef}
      className="fixed top-0 left-0 right-0 h-0.5 bg-accent origin-left z-[9999] pointer-events-none"
      style={{ scaleX }}
    />
  );
}
