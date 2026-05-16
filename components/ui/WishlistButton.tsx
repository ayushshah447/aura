"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { Product } from "@/lib/products";
import { clsx } from "clsx";

interface WishlistButtonProps {
  product: Product;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "outline" | "ghost";
}

export default function WishlistButton({
  product,
  className = "",
  size = "md",
  variant = "default",
}: WishlistButtonProps) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  const sizeClasses = {
    sm: "p-2",
    md: "p-3",
    lg: "p-4",
  };

  const variantClasses = {
    default: inWishlist ? "bg-accent text-primary" : "bg-white/90 text-primary",
    outline: "border border-neutral-200 hover:border-accent",
    ghost: "hover:bg-neutral-100",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(product);
      }}
      className={clsx(
        "relative rounded-full transition-all duration-300 shadow-sm hover:shadow-md",
        sizeClasses[size],
        variantClasses[variant],
        className,
      )}
      aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={inWishlist ? "filled" : "empty"}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, rotate: 180 }}
          transition={{ duration: 0.3, ease: "backOut" }}
        >
          <Heart
            size={size === "sm" ? 16 : size === "md" ? 20 : 24}
            fill={inWishlist ? "currentColor" : "none"}
            strokeWidth={2}
          />
        </motion.div>
      </AnimatePresence>

      {/* Success animation */}
      {inWishlist && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0] }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <Heart size={24} className="text-accent" fill="currentColor" />
        </motion.div>
      )}
    </motion.button>
  );
}
