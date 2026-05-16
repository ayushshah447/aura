"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";
import { Minus, Plus, ShoppingCart, Check } from "lucide-react";
import { clsx } from "clsx";
import { Product } from "@/lib/products";

export default function ProductInfo({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addToCart({
      id: `${product.id}-${selectedColor}-${selectedSize}`,
      name: product.name,
      price: product.price,
      image: product.images[0],
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="lg:sticky lg:top-24 h-fit"
    >
      <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-2">
        {product.category}
      </p>
      <h1 className="font-serif text-3xl md:text-4xl mb-2">{product.name}</h1>
      <p className="text-2xl font-medium mb-4">${product.price}</p>
      <p className="text-neutral-600 leading-relaxed mb-8">
        {product.description}
      </p>

      {/* Color Selector */}
      <div className="mb-6">
        <p className="text-sm font-medium uppercase tracking-wider text-neutral-500 mb-3">
          Color
        </p>
        <div className="flex gap-3 flex-wrap">
          {product.colors.map((color) => (
            <button
              key={color.name}
              onClick={() => setSelectedColor(color.name)}
              className={`w-10 h-10 rounded-full border-2 transition-all duration-200 ${
                selectedColor === color.name
                  ? "border-accent scale-110 shadow-md"
                  : "border-neutral-200 hover:border-neutral-400"
              }`}
              style={{ backgroundColor: color.value }}
              aria-label={`Select ${color.name}`}
            />
          ))}
        </div>
        <p className="text-sm text-neutral-500 mt-2">{selectedColor}</p>
      </div>

      {/* Size Selector */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-medium uppercase tracking-wider text-neutral-500">
            Size
          </p>
          <button className="text-xs text-accent underline hover:text-primary">
            Size Guide
          </button>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={clsx(
                "py-3 text-sm border rounded-sm transition font-medium",
                selectedSize === size
                  ? "bg-primary text-white border-primary"
                  : "border-neutral-200 hover:border-neutral-400 text-neutral-700",
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity & Add to Cart */}
      <div className="flex gap-4 mb-8">
        <div className="flex items-center border border-neutral-200 rounded-sm">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="p-3 hover:bg-neutral-100 transition"
          >
            <Minus size={16} />
          </button>
          <span className="px-4 font-medium w-12 text-center">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="p-3 hover:bg-neutral-100 transition"
          >
            <Plus size={16} />
          </button>
        </div>
        <button
          onClick={handleAddToCart}
          disabled={!selectedSize}
          className={clsx(
            "flex-1 py-3 px-6 font-medium uppercase tracking-widest rounded-sm transition flex items-center justify-center gap-2",
            isAdded
              ? "bg-green-600 text-white"
              : !selectedSize
                ? "bg-neutral-200 text-neutral-500 cursor-not-allowed"
                : "bg-primary text-white hover:bg-accent hover:text-primary",
          )}
        >
          {isAdded ? (
            <>
              <Check size={18} /> Added
            </>
          ) : (
            <>
              <ShoppingCart size={18} /> Add to Cart
            </>
          )}
        </button>
      </div>

      {/* Accordions */}
      <div className="border-t border-neutral-200 pt-6 space-y-4">
        <details className="group">
          <summary className="flex items-center justify-between cursor-pointer text-sm font-medium uppercase tracking-wider text-neutral-700 list-none">
            Details & Care
            <span className="transition-transform group-open:rotate-180 text-accent">
              ↓
            </span>
          </summary>
          <ul className="mt-3 space-y-1 text-sm text-neutral-600 list-disc pl-4">
            {product.details.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        </details>
        <details className="group">
          <summary className="flex items-center justify-between cursor-pointer text-sm font-medium uppercase tracking-wider text-neutral-700 list-none">
            Shipping & Returns
            <span className="transition-transform group-open:rotate-180 text-accent">
              ↓
            </span>
          </summary>
          <div className="mt-3 text-sm text-neutral-600 space-y-1">
            <p>Free standard shipping on orders over $200.</p>
            <p>
              30-day return policy for unworn items with original tags attached.
            </p>
          </div>
        </details>
      </div>
    </motion.div>
  );
}
