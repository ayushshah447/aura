import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers"; // ✅ This already wraps everything
import Loader from "@/components/layout/Loader";
import ScrollProgress from "@/components/ui/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AURA | Modern Clothing",
    template: "%s | AURA",
  },
  description:
    "Editorial fashion meets timeless craftsmanship. Sustainable, intentional, timeless.",
  metadataBase: new URL("https://aura.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "AURA",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} scroll-smooth`}
    >
      <body className="bg-primary text-neutral-50 antialiased overflow-x-hidden">
        {/* Global UI elements */}
        <Loader />
        <ScrollProgress />

        {/* ✅ Providers already wraps SessionProvider, CartProvider, WishlistProvider, LenisProvider, PageTransition */}
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
