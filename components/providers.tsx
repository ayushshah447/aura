"use client"; // ✅ MUST be line 1, no comments or imports before it

import { SessionProvider } from "next-auth/react";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import LenisProvider from "@/components/layout/LenisProvider";
import PageTransition from "@/components/layout/PageTransition";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <CartProvider>
        <WishlistProvider>
          <LenisProvider>
            <PageTransition>{children}</PageTransition>
          </LenisProvider>
        </WishlistProvider>
      </CartProvider>
    </SessionProvider>
  );
}
