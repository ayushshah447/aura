"use client";
import { Product } from "@/lib/products";
import ProductCard from "./ProductCard";
import { motion } from "framer-motion";

interface RelatedProductsProps {
  products: Product[];
  currentId?: string; // ✅ Make optional
}

export default function RelatedProducts({
  products,
  currentId,
}: RelatedProductsProps) {
  // Optional: Filter out current product if somehow included
  const filtered = currentId
    ? products.filter((p) => p.id !== currentId)
    : products;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="border-t border-neutral-200 pt-16"
    >
      <h2 className="font-serif text-2xl mb-8">You May Also Like</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <ProductCard
            key={p.id}
            id={p.id}
            name={p.name}
            price={p.price}
            image={p.images[0]}
            category={p.category}
          />
        ))}
      </div>
    </motion.div>
  );
}
