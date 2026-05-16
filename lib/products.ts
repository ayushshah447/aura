export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  details: string[];
  sizes: string[];
  colors: { name: string; value: string }[];
  images: string[];
  category: string;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Oversized Wool Coat",
    price: 280,
    description:
      "Crafted from premium Italian wool, this oversized coat features a relaxed silhouette, notched lapels, and a single-button closure. Designed to transcend seasons.",
    details: [
      "100% Italian Wool",
      "Dry clean only",
      "Relaxed fit",
      "Made in Portugal",
    ],
    images: [
      "https://images.unsplash.com/photo-1544022613-e87ca75a784d?auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Charcoal", value: "#2d2d2d" },
      { name: "Camel", value: "#c4a47c" },
    ],
    category: "outerwear",
  },
  {
    id: "2",
    name: "Silk Blend Trousers",
    price: 145,
    description:
      "Fluid silk-blend trousers with a high-rise waist, wide leg, and concealed side zip. Elegance meets everyday comfort.",
    details: [
      "70% Silk, 30% Viscose",
      "Hand wash cold",
      "Wide leg fit",
      "Made in Italy",
    ],
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Ivory", value: "#f5f5dc" },
      { name: "Black", value: "#0a0a0a" },
    ],
    category: "tailored",
  },
  // Add more products as needed
];
