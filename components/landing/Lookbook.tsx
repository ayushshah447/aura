"use client";
import { motion } from "framer-motion";
import { useRef } from "react";
import TextReveal from "@/components/ui/TextReveal";
import ParallaxImage from "@/components/ui/ParallaxImage";

const lookbookImages = [
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&q=80",
];

export default function Lookbook() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-neutral-50 text-primary">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <TextReveal
            text="The Lookbook"
            as="h2"
            className="font-serif text-4xl md:text-6xl mb-6"
          />
          <p className="text-neutral-500 text-lg max-w-2xl mx-auto">
            A visual journey through our latest collection. Editorial
            photography meets timeless design.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {lookbookImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative group overflow-hidden rounded-sm cursor-pointer ${
                index === 0 || index === 3 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <ParallaxImage
                src={image}
                alt={`Lookbook ${index + 1}`}
                speed={0.4}
                className="w-full h-full aspect-[3/4] md:aspect-auto"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-20"
        >
          <button className="px-10 py-4 border-2 border-primary text-primary font-medium uppercase tracking-widest hover:bg-primary hover:text-neutral-50 transition">
            View Full Lookbook
          </button>
        </motion.div>
      </div>
    </section>
  );
}
