"use client"; // ✅ Mark as client component

import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col items-center justify-center min-h-[60vh]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="font-serif text-6xl md:text-8xl mb-4">404</h1>
          <p className="text-xl text-neutral-500 mb-8">
            The page you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-medium uppercase tracking-widest hover:bg-accent hover:text-primary transition"
          >
            Return Home
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
