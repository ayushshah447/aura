"use client";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { usePathname } from "next/navigation";
import { ReactNode, useState, useLayoutEffect } from "react"; // ✅ Add useLayoutEffect

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [isMounted, setIsMounted] = useState(false);

  // ✅ Fix: Use useLayoutEffect for safe mount detection
  useLayoutEffect(() => {
    setIsMounted(true);
  }, []);

  // ✅ Define easing as const with proper type assertion
  const ease = [0.22, 1, 0.36, 1] as const;

  // ✅ Use Variants type for proper TypeScript support
  const pageVariants: Variants = {
    initial: {
      opacity: 0,
      scale: 0.98,
      filter: "blur(10px)",
    },
    animate: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.6,
        ease: ease,
        when: "beforeChildren" as const,
        staggerChildren: 0.05,
      },
    },
    exit: {
      opacity: 0,
      scale: 1.02,
      filter: "blur(10px)",
      transition: {
        duration: 0.4,
        ease: ease,
      },
    },
  };

  const overlayVariants: Variants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 0,
      transition: { duration: 0.4, ease: ease, delay: 0.2 },
    },
    exit: {
      opacity: 1,
      transition: { duration: 0.3, ease: ease },
    },
  };

  // ✅ Skip transition on first mount to avoid flash
  if (!isMounted) {
    return <>{children}</>;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="relative"
      >
        {/* Transition Overlay */}
        <motion.div
          variants={overlayVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="fixed inset-0 bg-primary z-[100] pointer-events-none"
        />

        {/* Page Content */}
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
