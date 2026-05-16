"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TextReveal from "@/components/ui/TextReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { ArrowDown, Play } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background with Parallax */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/20 to-primary z-10" />

        {/* ✅ FIX: Use fill + parent with relative positioning */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80"
            alt="Hero background"
            fill
            className="object-cover scale-110"
            priority // ✅ LCP optimization for hero image
            sizes="100vw"
          />
        </div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-neutral-300 text-sm md:text-base uppercase tracking-[0.4em] mb-6"
        >
          Spring/Summer 2026
        </motion.p>

        <TextReveal
          text="Timeless by Design"
          className="font-serif text-5xl md:text-7xl lg:text-9xl mb-6"
          delay={0.8}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="text-lg md:text-xl text-neutral-200 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Editorial fashion crafted for the modern minimalist. Sustainable
          fabrics, intentional silhouettes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link href="/store">
            <MagneticButton className="px-10 py-4 bg-accent text-primary font-medium uppercase tracking-widest hover:bg-white transition block">
              Get Started
            </MagneticButton>
          </Link>

          <MagneticButton className="px-10 py-4 border border-white text-white font-medium uppercase tracking-widest hover:bg-white hover:text-primary transition flex items-center gap-3">
            <Play size={16} fill="currentColor" />
            Watch Lookbook
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-white/60 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
