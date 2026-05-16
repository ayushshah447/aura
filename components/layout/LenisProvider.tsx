"use client";
import { ReactNode, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useLenis } from "@/lib/hooks/useLenis";

export default function LenisProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Initialize Lenis
  useLenis((lenis) => {
    // Optional: Add custom scroll events
    lenis.on("scroll", () => {
      // Empty callback - params unused
    });
  });

  // Reset scroll position on route change (optional)
  useEffect(() => {
    // Lenis handles this automatically, but you can add custom logic:
    // window.scrollTo(0, 0);
  }, [pathname, searchParams]);

  return <>{children}</>;
}
