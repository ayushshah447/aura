"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaInstagram,
  FaTwitter,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";

const footerLinks = {
  Shop: ["New Arrivals", "Best Sellers", "Essentials", "Outerwear", "Tailored"],
  Company: ["About Us", "Sustainability", "Careers", "Press"],
  Support: ["Contact", "FAQ", "Shipping", "Returns", "Size Guide"],
};

const socialIcons = [
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-neutral-50 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <h2 className="font-serif text-3xl tracking-widest">AURA</h2>
            </Link>
            <p className="text-neutral-400 max-w-sm mb-8">
              Timeless fashion for the modern minimalist. Crafted with
              intention, designed to last.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4">
              {socialIcons.map(({ icon: Icon, href, label }, index) => (
                <motion.a
                  key={index}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 border border-neutral-700 rounded-full flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-medium uppercase tracking-widest text-sm mb-6">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-neutral-400 hover:text-accent transition-colors text-sm"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-neutral-500 text-sm">
            © {new Date().getFullYear()} AURA. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-neutral-500">
            <Link href="#" className="hover:text-accent transition">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-accent transition">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-accent transition">
              Cookie Settings
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
