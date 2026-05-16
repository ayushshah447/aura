"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TextReveal from "@/components/ui/TextReveal";
import ParallaxImage from "@/components/ui/ParallaxImage";
import MagneticButton from "@/components/ui/MagneticButton";
import { ArrowRight } from "lucide-react";

const collections = [
  {
    name: "Essentials",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80",
    description: "Timeless basics for everyday elegance",
  },
  {
    name: "Outerwear",
    image:
      "https://images.unsplash.com/photo-1544022613-e87ca75a784d?auto=format&fit=crop&q=80",
    description: "Statement pieces for every season",
  },
  {
    name: "Tailored",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80",
    description: "Precision-cut sophistication",
  },
];

export default function FeaturedCollection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section
      ref={sectionRef}
      className="py-32 px-6 bg-neutral-50 text-primary overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div style={{ y: titleY }} className="mb-20">
          <TextReveal
            text="Current Season"
            as="h2"
            className="font-serif text-4xl md:text-6xl mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-neutral-500 text-lg max-w-xl"
          >
            Explore our curated capsule collections. Each piece is designed to
            transcend seasons.
          </motion.p>
        </motion.div>

        {/* Collections Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-4">
                <ParallaxImage
                  src={collection.image}
                  alt={collection.name}
                  speed={0.3}
                  className="w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute bottom-0 left-0 right-0 p-6"
                >
                  <MagneticButton className="text-white font-medium uppercase tracking-widest flex items-center gap-2 text-sm">
                    Explore Collection <ArrowRight size={16} />
                  </MagneticButton>
                </motion.div>
              </div>

              <h3 className="font-serif text-2xl mb-1">{collection.name}</h3>
              <p className="text-neutral-500 text-sm">
                {collection.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
