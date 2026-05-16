"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle, Package } from "lucide-react";

export default function SuccessPage() {
  const [orderNumber] = useState(
    () => `AURA-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
  );

  return (
    <main className="min-h-screen bg-neutral-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full bg-white p-8 md:p-12 rounded-sm shadow-xl text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle size={40} className="text-green-600" />
        </motion.div>

        <h1 className="font-serif text-3xl mb-2">Order Confirmed!</h1>
        <p className="text-neutral-500 mb-6">Thank you for your purchase</p>

        <div className="bg-neutral-50 p-4 rounded-sm mb-6">
          <p className="text-sm text-neutral-600 mb-1">Order Number</p>
          <p className="font-medium text-lg">{orderNumber}</p>
        </div>

        <p className="text-sm text-neutral-600 mb-8">
          A confirmation email has been sent to your email address. We&apos;ll
          notify you when your order ships.
        </p>

        <div className="space-y-3">
          <Link
            href="/store"
            className="block w-full py-3 bg-primary text-white font-medium uppercase tracking-widest hover:bg-accent hover:text-primary transition"
          >
            Continue Shopping
          </Link>
          <Link
            href="/profile/orders"
            className="block w-full py-3 border border-primary text-primary font-medium uppercase tracking-widest hover:bg-primary hover:text-white transition flex items-center justify-center gap-2"
          >
            <Package size={16} /> Track Order
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
