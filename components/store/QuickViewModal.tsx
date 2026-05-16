"use client";
import { motion, AnimatePresence, Variants } from "framer-motion"; // ✅ Add Variants
import { X, ShoppingBag, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Product } from "@/lib/products";
import { useState, useEffect, useCallback } from "react";
import { clsx } from "clsx";
import Image from "next/image";

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function QuickViewModal({
  product,
  isOpen,
  onClose,
}: QuickViewModalProps) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [currentImage, setCurrentImage] = useState(0);
  const [isAdded, setIsAdded] = useState(false);

  // Reset state when product changes
  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || "");
      setSelectedColor(product.colors[0]?.name || "");
      setCurrentImage(0);
      setQuantity(1);
      setIsAdded(false);
    }
  }, [product]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Helper functions declared BEFORE useEffect that uses them
  const nextImage = useCallback(() => {
    if (!product) return;
    setCurrentImage((prev) => (prev + 1) % product.images.length);
  }, [product]);

  const prevImage = useCallback(() => {
    if (!product) return;
    setCurrentImage(
      (prev) => (prev - 1 + product.images.length) % product.images.length,
    );
  }, [product]);

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "ArrowRight") nextImage();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose, prevImage, nextImage]);

  if (!product) return null;

  const handleAddToCart = () => {
    if (!selectedSize) return;

    addToCart({
      id: `${product.id}-${selectedColor}-${selectedSize}`,
      name: product.name,
      price: product.price,
      image: product.images[currentImage],
    });

    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 1500);
  };

  // ✅ Define easing as a fixed tuple
  const ease = [0.22, 1, 0.36, 1] as const;

  const modalVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.3, ease },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.2 },
    },
  };

  const contentVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease, delay: 0.1 },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      y: 20,
      transition: { duration: 0.2 },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={handleClose}
            className="fixed inset-0 bg-primary/80 backdrop-blur-sm z-[1000]"
          />

          <div className="fixed inset-0 z-[1001] flex items-center justify-center p-4 md:p-8">
            <motion.div
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-neutral-50 w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-sm shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="grid md:grid-cols-2 gap-0">
                {/* Image Gallery */}
                <div className="relative bg-neutral-100">
                  <div className="aspect-[3/4] md:aspect-auto md:h-full relative overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentImage}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={product.images[currentImage]}
                          alt={product.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </motion.div>
                    </AnimatePresence>

                    {product.images.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 hover:bg-white rounded-full shadow-lg transition"
                          aria-label="Previous image"
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 hover:bg-white rounded-full shadow-lg transition"
                          aria-label="Next image"
                        >
                          <ChevronRight size={20} />
                        </button>
                      </>
                    )}

                    {product.images.length > 1 && (
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-white/90 rounded-full text-sm">
                        {currentImage + 1} / {product.images.length}
                      </div>
                    )}
                  </div>

                  {product.images.length > 1 && (
                    <div className="flex gap-2 p-4 bg-white">
                      {product.images.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImage(idx)}
                          className={clsx(
                            "w-16 h-20 rounded-sm overflow-hidden border-2 transition-all relative",
                            currentImage === idx
                              ? "border-accent"
                              : "border-transparent hover:border-neutral-300",
                          )}
                        >
                          <Image
                            src={img}
                            alt=""
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-6 md:p-10 flex flex-col">
                  <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 md:top-6 md:right-6 p-2 hover:bg-neutral-200 rounded-full transition z-10"
                    aria-label="Close modal"
                  >
                    <X size={20} />
                  </button>

                  <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-2">
                    {product.category}
                  </p>

                  <h2 className="font-serif text-3xl md:text-4xl mb-2">
                    {product.name}
                  </h2>
                  <p className="text-2xl font-medium mb-6">${product.price}</p>
                  <p className="text-neutral-600 leading-relaxed mb-8">
                    {product.description}
                  </p>

                  {/* Color Selection */}
                  <div className="mb-6">
                    <p className="text-sm font-medium uppercase tracking-wider text-neutral-500 mb-3">
                      Color:{" "}
                      <span className="text-neutral-900">{selectedColor}</span>
                    </p>
                    <div className="flex gap-3 flex-wrap">
                      {product.colors.map((color) => (
                        <button
                          key={color.name}
                          onClick={() => setSelectedColor(color.name)}
                          className={clsx(
                            "w-10 h-10 rounded-full border-2 transition-all duration-200",
                            selectedColor === color.name
                              ? "border-accent scale-110 shadow-md"
                              : "border-neutral-200 hover:border-neutral-400",
                          )}
                          style={{ backgroundColor: color.value }}
                          aria-label={`Select ${color.name}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Size Selection */}
                  <div className="mb-8">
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

                  {/* Quantity */}
                  <div className="mb-8">
                    <p className="text-sm font-medium uppercase tracking-wider text-neutral-500 mb-3">
                      Quantity
                    </p>
                    <div className="flex items-center border border-neutral-200 rounded-sm w-fit">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-3 hover:bg-neutral-100 transition"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="px-6 font-medium">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-3 hover:bg-neutral-100 transition"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={handleAddToCart}
                    disabled={!selectedSize}
                    className={clsx(
                      "w-full py-4 font-medium uppercase tracking-widest rounded-sm transition flex items-center justify-center gap-2",
                      isAdded
                        ? "bg-green-600 text-white"
                        : !selectedSize
                          ? "bg-neutral-200 text-neutral-500 cursor-not-allowed"
                          : "bg-primary text-white hover:bg-accent hover:text-primary",
                    )}
                  >
                    {isAdded ? (
                      <>
                        <Check size={18} /> Added to Cart
                      </>
                    ) : (
                      <>
                        <ShoppingBag size={18} /> Add to Cart - $
                        {(product.price * quantity).toFixed(2)}
                      </>
                    )}
                  </button>

                  {/* Product Details Accordion */}
                  <div className="mt-8 pt-8 border-t border-neutral-200 space-y-4">
                    <details className="group">
                      <summary className="flex items-center justify-between cursor-pointer text-sm font-medium uppercase tracking-wider text-neutral-700 list-none">
                        Details & Care
                        <span className="transition-transform group-open:rotate-180">
                          ↓
                        </span>
                      </summary>
                      <ul className="mt-3 space-y-1 text-sm text-neutral-600 list-disc pl-4">
                        {product.details.map((detail, idx) => (
                          <li key={idx}>{detail}</li>
                        ))}
                      </ul>
                    </details>
                    <details className="group">
                      <summary className="flex items-center justify-between cursor-pointer text-sm font-medium uppercase tracking-wider text-neutral-700 list-none">
                        Shipping & Returns
                        <span className="transition-transform group-open:rotate-180">
                          ↓
                        </span>
                      </summary>
                      <div className="mt-3 text-sm text-neutral-600 space-y-1">
                        <p>Free standard shipping on orders over $200.</p>
                        <p>
                          30-day return policy for unworn items with original
                          tags.
                        </p>
                      </div>
                    </details>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
