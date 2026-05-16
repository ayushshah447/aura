"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, Heart } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext"; // ✅ Add this import
import {
  motion,
  useMotionValueEvent,
  useScroll as useFramerScroll,
} from "framer-motion";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { items: cartItems } = useCart(); // ✅ Rename to avoid confusion
  const { items: wishlistItems } = useWishlist(); // ✅ Add this line
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Detect scroll for navbar styling
  const { scrollY } = useFramerScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const isStore = pathname?.startsWith("/store");
  const isAuth = pathname?.startsWith("/auth");

  // Hide navbar on auth pages
  if (isAuth) return null;

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md border-b border-neutral-200/30 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-serif text-2xl tracking-widest text-primary z-10"
          >
            AURA
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {!isStore ? (
              <>
                <Link
                  href="/#collections"
                  className="text-sm uppercase tracking-wider hover:text-accent transition relative group"
                >
                  Collections
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all group-hover:w-full" />
                </Link>
                <Link
                  href="/#about"
                  className="text-sm uppercase tracking-wider hover:text-accent transition relative group"
                >
                  About
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all group-hover:w-full" />
                </Link>
                <Link
                  href="/lookbook"
                  className="text-sm uppercase tracking-wider hover:text-accent transition relative group"
                >
                  Lookbook
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all group-hover:w-full" />
                </Link>
              </>
            ) : (
              <Link
                href="/"
                className="text-sm uppercase tracking-wider hover:text-accent transition"
              >
                ← Back to Brand
              </Link>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Get Started Button - Only on landing */}
            {!isStore && (
              <Link
                href="/store"
                className="hidden md:block px-5 py-2 border border-primary text-sm uppercase tracking-widest hover:bg-primary hover:text-white transition"
              >
                Get Started
              </Link>
            )}
            {/* Auth */}
            {session ? (
              <button
                onClick={() => signOut()}
                className="hidden md:block text-sm uppercase tracking-wider hover:text-accent transition"
              >
                Sign Out
              </button>
            ) : (
              <Link
                href="/auth/login"
                className="hidden md:block text-sm uppercase tracking-wider hover:text-accent transition"
              >
                Sign In
              </Link>
            )}
            {/* Cart */}
            <Link
              href="/cart"
              className="relative p-2 hover:bg-neutral-100 rounded-full transition"
            >
              <ShoppingBag size={20} className="text-primary" />
              {cartItems.length > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-accent text-primary text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-medium"
                >
                  {cartItems.length}
                </motion.span>
              )}
            </Link>
            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="relative p-2 hover:bg-neutral-100 rounded-full transition"
            >
              <Heart size={20} className="text-primary" />
              {wishlistItems.length > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-accent text-primary text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-medium"
                >
                  {wishlistItems.length}
                </motion.span>
              )}
            </Link>
            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <Menu size={24} className="text-primary" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{
            opacity: isMobileMenuOpen ? 1 : 0,
            height: isMobileMenuOpen ? "auto" : 0,
          }}
          className="md:hidden overflow-hidden bg-white border-t border-neutral-200"
        >
          <div className="px-6 py-4 space-y-4">
            <Link
              href="/#collections"
              className="block py-2 text-primary hover:text-accent"
            >
              Collections
            </Link>
            <Link
              href="/#about"
              className="block py-2 text-primary hover:text-accent"
            >
              About
            </Link>
            <Link
              href="/lookbook"
              className="block py-2 text-primary hover:text-accent"
            >
              Lookbook
            </Link>
            {!isStore && (
              <Link
                href="/store"
                className="block py-2 text-primary font-medium"
              >
                Get Started →
              </Link>
            )}
            {session ? (
              <button
                onClick={() => signOut()}
                className="block py-2 text-primary"
              >
                Sign Out
              </button>
            ) : (
              <Link href="/auth/login" className="block py-2 text-primary">
                Sign In
              </Link>
            )}
          </div>
        </motion.div>
      </motion.nav>

      {/* Spacer for fixed navbar */}
      <div className="h-20" />
    </>
  );
}
