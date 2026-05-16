"use client";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";

export default function CartPage() {
  const { items, removeFromCart, total, clearCart } = useCart();
  const { data: session } = useSession();

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-neutral-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col items-center justify-center min-h-[60vh]">
          <ShoppingBag size={64} className="text-neutral-300 mb-6" />
          <h1 className="font-serif text-3xl mb-4">Your cart is empty</h1>
          <p className="text-neutral-500 mb-8">
            Looks like you haven&apos;t added anything yet.
          </p>
          <Link
            href="/store"
            className="px-8 py-3 bg-primary text-white font-medium uppercase tracking-widest hover:bg-accent hover:text-primary transition"
          >
            Start Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-50 pt-24">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="font-serif text-4xl mb-8">
          Shopping Cart ({items.length})
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-4 rounded-sm shadow-sm flex gap-4"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="w-full h-full object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority={false} // Set true only for LCP images (hero)
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-medium text-lg">{item.name}</h3>
                    <p className="text-neutral-500">Quantity: {item.qty}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-medium">
                      ${(item.price * item.qty).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-neutral-400 hover:text-red-500 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}

            <button
              onClick={clearCart}
              className="text-sm text-neutral-500 hover:text-red-500 transition underline"
            >
              Clear cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-sm shadow-sm sticky top-24">
              <h2 className="font-serif text-xl mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Shipping</span>
                  <span>{total > 200 ? "Free" : "$15.00"}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Tax</span>
                  <span>${(total * 0.08).toFixed(2)}</span>
                </div>
                <div className="border-t border-neutral-200 pt-3 flex justify-between font-medium text-lg">
                  <span>Total</span>
                  <span>
                    ${((total > 200 ? total : total + 15) * 1.08).toFixed(2)}
                  </span>
                </div>
              </div>

              {session ? (
                <Link
                  href="/checkout"
                  className="w-full py-3 bg-primary text-white font-medium uppercase tracking-widest hover:bg-accent hover:text-primary transition flex items-center justify-center gap-2"
                >
                  Proceed to Checkout <ArrowRight size={16} />
                </Link>
              ) : (
                <Link
                  href="/auth/login"
                  className="w-full py-3 bg-primary text-white font-medium uppercase tracking-widest hover:bg-accent hover:text-primary transition block text-center"
                >
                  Sign In to Checkout
                </Link>
              )}

              <p className="text-xs text-neutral-500 mt-4 text-center">
                Free shipping on orders over $200
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
