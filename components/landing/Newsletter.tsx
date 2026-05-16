"use client";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import TextReveal from "@/components/ui/TextReveal";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Newsletter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
    setEmail("");
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-neutral-50 text-primary">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <TextReveal
            text="Join the Inner Circle"
            as="h2"
            className="font-serif text-4xl md:text-6xl mb-6"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-neutral-500 text-lg mb-12 max-w-xl mx-auto"
          >
            Be the first to know about new collections, exclusive events, and
            behind-the-scenes content.
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-6 py-4 border border-neutral-200 rounded-sm focus:outline-none focus:border-accent bg-white"
            />
            <MagneticButton className="px-8 py-4 bg-primary text-white font-medium uppercase tracking-widest hover:bg-accent hover:text-primary transition whitespace-nowrap">
              {isSubscribed ? "Subscribed!" : "Subscribe"}
            </MagneticButton>
          </motion.form>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-xs text-neutral-400 mt-6"
          >
            By subscribing, you agree to our Privacy Policy. Unsubscribe at any
            time.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
