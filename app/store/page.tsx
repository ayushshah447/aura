"use client";
import Navbar from "@/components/layout/Navbar";
import ProductCard from "@/components/store/ProductCard";
import { Product } from "@/lib/products";

// ✅ Full product objects matching the Product type
const products: Product[] = [
  {
    id: "1",
    name: "Oversized Wool Coat",
    price: 280,
    category: "outerwear",
    description:
      "Crafted from premium Italian wool, this oversized coat features a relaxed silhouette.",
    details: [
      "100% Italian Wool",
      "Dry clean only",
      "Relaxed fit",
      "Made in Portugal",
    ],
    images: [
      "https://images.unsplash.com/photo-1544022613-e87ca75a784d?auto=format&fit=crop&q=80",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Charcoal", value: "#2d2d2d" },
      { name: "Camel", value: "#c4a47c" },
    ],
  },
  {
    id: "2",
    name: "Silk Blend Trousers",
    price: 145,
    category: "tailored",
    description:
      "Fluid silk-blend trousers with a high-rise waist, wide leg, and concealed side zip.",
    details: [
      "70% Silk, 30% Viscose",
      "Hand wash cold",
      "Wide leg fit",
      "Made in Italy",
    ],
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Ivory", value: "#f5f5dc" },
      { name: "Black", value: "#0a0a0a" },
    ],
  },
  {
    id: "3",
    name: "Structured Knit Sweater",
    price: 120,
    category: "essentials",
    description:
      "Soft merino wool knit with a relaxed fit and ribbed detailing.",
    details: [
      "100% Merino Wool",
      "Hand wash cold",
      "Relaxed fit",
      "Made in Scotland",
    ],
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Oatmeal", value: "#d4c5b0" },
      { name: "Navy", value: "#1a2b4c" },
    ],
  },
  {
    id: "4",
    name: "Minimalist Leather Bag",
    price: 195,
    category: "accessories",
    description:
      "Handcrafted vegetable-tanned leather bag with adjustable strap.",
    details: [
      "Full-grain leather",
      "Brass hardware",
      "Adjustable strap",
      "Made in Italy",
    ],
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80",
    ],
    sizes: ["One Size"],
    colors: [
      { name: "Tan", value: "#c4a47c" },
      { name: "Black", value: "#0a0a0a" },
    ],
  },
];

export default function Store() {
  return (
    <main className="min-h-screen bg-neutral-50 pt-24">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="font-serif text-4xl mb-8">Shop Collection</h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              id={p.id}
              name={p.name}
              price={p.price}
              image={p.images[0]} // ✅ Pass singular image
              category={p.category}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
