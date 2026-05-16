"use client";
import Navbar from "@/components/layout/Navbar";
import { useWishlist } from "@/context/WishlistContext";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import QuickViewModal from "@/components/store/QuickViewModal";
import { Product, products } from "@/lib/products";
import Image from "next/image";

export default function WishlistPage() {
  const { items, removeFromWishlist, clearWishlist } = useWishlist();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null,
  );
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-neutral-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col items-center justify-center min-h-[60vh]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="w-24 h-24 bg-neutral-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart size={40} className="text-neutral-400" />
            </div>
            <h1 className="font-serif text-3xl mb-4">Your wishlist is empty</h1>
            <p className="text-neutral-500 mb-8 max-w-md mx-auto">
              Save your favorite items here and get notified when they&apos;re
              back in stock or on sale.
            </p>
            <Link
              href="/store"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-medium uppercase tracking-widest hover:bg-accent hover:text-primary transition"
            >
              Start Shopping <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </main>
    );
  }

  const totalValue = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <main className="min-h-screen bg-neutral-50 pt-24">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
          <div>
            <h1 className="font-serif text-4xl mb-2">My Wishlist</h1>
            <p className="text-neutral-500">
              {items.length} {items.length === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            onClick={clearWishlist}
            className="mt-4 md:mt-0 text-sm text-neutral-500 hover:text-red-500 transition flex items-center gap-2"
          >
            <Trash2 size={16} /> Clear all
          </button>
        </div>

        {/* Wishlist Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <Link href={`/store/${item.productId}`} className="block">
                <div className="relative aspect-[3/4] bg-neutral-200 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Remove Button */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      removeFromWishlist(item.productId);
                    }}
                    className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white rounded-full shadow-md transition"
                  >
                    <Trash2
                      size={16}
                      className="text-neutral-600 hover:text-red-500"
                    />
                  </button>

                  {/* Quick View */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      // Fetch full product or use cached data
                      const product = products.find(
                        (p) => p.id === item.productId,
                      ); // Import products from lib/products
                      if (product) {
                        setQuickViewProduct(product);
                        setIsQuickViewOpen(true);
                      }
                    }}
                    className="absolute bottom-3 left-3 right-3 py-2 bg-white/90 hover:bg-white text-sm font-medium uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Quick View
                  </button>
                </div>

                <div className="p-4">
                  <p className="text-xs uppercase tracking-wider text-neutral-400 mb-1">
                    {item.category}
                  </p>
                  <h3 className="font-medium mb-1">{item.name}</h3>
                  <p className="text-lg font-medium">${item.price}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Summary & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-6 rounded-sm shadow-sm"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-neutral-600 mb-1">Total value</p>
              <p className="text-3xl font-serif">${totalValue.toFixed(2)}</p>
            </div>
            <div className="flex gap-4">
              <Link
                href="/store"
                className="px-6 py-3 border border-primary text-primary font-medium uppercase tracking-widest hover:bg-primary hover:text-white transition"
              >
                Continue Shopping
              </Link>
              <Link
                href="/cart"
                className="px-6 py-3 bg-primary text-white font-medium uppercase tracking-widest hover:bg-accent hover:text-primary transition flex items-center gap-2"
              >
                Move to Cart <ShoppingBag size={16} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          isOpen={isQuickViewOpen}
          onClose={() => setIsQuickViewOpen(false)}
        />
      )}
    </main>
  );
}
