"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { Product } from "@/lib/products";

export type WishlistItem = {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  category: string;
  addedAt: Date;
};

type WishlistContextType = {
  items: WishlistItem[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (product: Product) => void;
  clearWishlist: () => void;
};

const WishlistContext = createContext<WishlistContextType | null>(null);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<WishlistItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem("aura_wishlist");
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.map((item: WishlistItem) => ({
          ...item,
          addedAt: new Date(item.addedAt),
        }));
      }
    } catch (e) {
      console.error("Failed to load wishlist:", e);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem("aura_wishlist", JSON.stringify(items));
    } catch (e) {
      console.error("Failed to save wishlist:", e);
    }
  }, [items]);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem("aura_wishlist", JSON.stringify(items));
  }, [items]);

  const addToWishlist = (product: Product) => {
    setItems((prev) => {
      if (prev.find((item) => item.productId === product.id)) return prev;
      return [
        ...prev,
        {
          id: `${product.id}-${Date.now()}`,
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0],
          category: product.category,
          addedAt: new Date(),
        },
      ];
    });
  };

  const removeFromWishlist = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const isInWishlist = (productId: string) => {
    return items.some((item) => item.productId === productId);
  };

  const toggleWishlist = (product: Product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const clearWishlist = () => {
    setItems([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        items,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        toggleWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context)
    throw new Error("useWishlist must be used within WishlistProvider");
  return context;
};
