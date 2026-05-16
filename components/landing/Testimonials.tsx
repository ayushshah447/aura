"use client";
import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import TextReveal from "@/components/ui/TextReveal";

const testimonials = [
  {
    text: "The quality is unmatched. Every piece feels like it was made just for me. This is what sustainable fashion should be.",
    author: "Alexandra M.",
    role: "Fashion Editor",
  },
  {
    text: "Finally, a brand that understands minimalism doesn't mean boring. The attention to detail is extraordinary.",
    author: "James K.",
    role: "Architect",
  },
  {
    text: "I've been wearing AURA for three years now. The pieces still look as good as day one. Worth every penny.",
    author: "Sarah L.",
    role: "Creative Director",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  return (
    <section
      ref={sectionRef}
      className="py-32 px-6 bg-primary text-neutral-50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <TextReveal
            text="What They Say"
            as="h2"
            className="font-serif text-4xl md:text-6xl mb-6"
          />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border-t border-neutral-800 pt-8"
            >
              <motion.blockquote
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
                className="font-serif text-2xl md:text-3xl leading-relaxed mb-8"
              >
                &quot;{testimonial.text}&quot;
              </motion.blockquote>
              <div>
                <p className="font-medium text-lg">{testimonial.author}</p>
                <p className="text-neutral-400 text-sm uppercase tracking-wider">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
