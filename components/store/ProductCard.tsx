"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, Eye } from "lucide-react";
import { useCart } from "@/context/CartContext";
import WishlistButton from "@/components/ui/WishlistButton";
import QuickViewModal from "./QuickViewModal";
import { Product } from "@/lib/products";
import Image from "next/image";

// ✅ Explicit interface matching what the grid actually passes
interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string; // singular for grid display
  category: string;
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  category,
}: ProductCardProps) {
  const { addToCart } = useCart();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // ✅ Build full Product object for QuickView/Wishlist compatibility
  const fullProduct: Product = {
    id,
    name,
    price,
    category,
    description: "Premium quality piece crafted with attention to detail.",
    details: ["Premium materials", "Ethically made", "Sustainable production"],
    images: [image], // ✅ Convert to array to satisfy Product type
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [{ name: "Default", value: "#000000" }],
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: `${id}-quick-add`,
      name,
      price,
      image,
    });
  };

  return (
    <>
      <motion.div
        className="group cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link href={`/store/${id}`}>
          <div className="relative aspect-[3/4] bg-neutral-200 rounded-sm overflow-hidden">
            <motion.div
              className="relative w-full h-full"
              animate={{ scale: isHovered ? 1.05 : 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={image}
                alt={name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
                priority={false}
              />
            </motion.div>

            {/* Overlay Actions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-black/20 flex flex-col justify-end p-4"
            >
              <div className="flex gap-2 mb-3">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIsQuickViewOpen(true);
                  }}
                  className="flex-1 py-3 bg-white text-primary font-medium uppercase tracking-widest text-xs hover:bg-accent transition flex items-center justify-center gap-2"
                >
                  <Eye size={14} /> Quick View
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleQuickAdd}
                  className="flex-1 py-3 bg-white text-primary font-medium uppercase tracking-widest text-xs hover:bg-accent transition flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={14} /> Add
                </motion.button>
              </div>
            </motion.div>

            {/* Wishlist Button */}
            <div className="absolute top-3 right-3">
              <WishlistButton
                product={fullProduct}
                size="sm"
                variant="default"
                className="shadow-md"
              />
            </div>

            {/* Category Badge */}
            <div className="absolute top-3 left-3">
              <span className="px-2 py-1 bg-white/90 text-xs uppercase tracking-wider">
                {category}
              </span>
            </div>
          </div>

          <div className="mt-3">
            <h3 className="font-medium text-lg group-hover:text-accent transition-colors">
              {name}
            </h3>
            <p className="text-neutral-500">${price}</p>
          </div>
        </Link>
      </motion.div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={fullProduct}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />
    </>
  );
}
