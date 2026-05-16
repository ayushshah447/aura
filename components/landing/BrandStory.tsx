"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TextReveal from "@/components/ui/TextReveal";
import ParallaxImage from "@/components/ui/ParallaxImage";

export default function BrandStory() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [0.8, 1, 1, 0.9],
  );

  return (
    <section
      ref={sectionRef}
      className="py-32 px-6 bg-primary text-neutral-50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            style={{ opacity, scale }}
            className="relative aspect-[4/5] lg:aspect-auto lg:h-[700px] rounded-sm overflow-hidden"
          >
            <ParallaxImage
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80"
              alt="Craftsmanship"
              speed={0.2}
              className="w-full h-full"
            />
          </motion.div>

          {/* Text Side */}
          <div className="lg:pl-12">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-accent uppercase tracking-[0.3em] text-sm mb-6"
            >
              Our Ethos
            </motion.p>

            <TextReveal
              text="Crafted, Not Mass-Produced"
              as="h2"
              className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8"
              delay={0.2}
            />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6 text-lg text-neutral-300 leading-relaxed"
            >
              <p>
                We partner with ethical ateliers across Europe and Asia. Every
                stitch, every seam, every fabric is chosen with intention.
              </p>
              <p>
                This isn&apos;t fast fashion. It&apos;s a wardrobe that ages
                with you—pieces designed to be worn, loved, and passed down
                through generations.
              </p>
              <p>
                Our commitment to sustainability means using organic materials,
                minimizing waste, and ensuring fair wages for all artisans
                involved in the creation process.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-12 grid grid-cols-3 gap-8 pt-12 border-t border-neutral-800"
            >
              <div>
                <p className="font-serif text-3xl mb-2">100%</p>
                <p className="text-sm text-neutral-400 uppercase tracking-wider">
                  Ethical Production
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl mb-2">50+</p>
                <p className="text-sm text-neutral-400 uppercase tracking-wider">
                  Artisan Partners
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl mb-2">0</p>
                <p className="text-sm text-neutral-400 uppercase tracking-wider">
                  Waste Goal
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
