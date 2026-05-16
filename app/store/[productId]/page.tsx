import { notFound } from "next/navigation";
import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import ProductGallery from "@/components/store/ProductGallery";
import ProductInfo from "@/components/store/ProductInfo";
import RelatedProducts from "@/components/store/RelatedProducts";
import { products } from "@/lib/products";

export async function generateStaticParams() {
  return products.map((p) => ({ productId: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: { productId: string };
}): Promise<Metadata> {
  const product = products.find((p) => p.id === params.productId);

  if (!product) return { title: "Product Not Found | AURA" };

  return {
    title: `${product.name} | AURA`,
    description: product.description,
    // ✅ Removed 'type: "product"' which is not in Next.js Metadata types
    openGraph: { images: [product.images[0]] },
  };
}

export default function ProductPage({
  params,
}: {
  params: { productId: string };
}) {
  const product = products.find((p) => p.id === params.productId);
  if (!product) notFound();

  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-neutral-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-24">
          <ProductGallery images={product.images} />
          <ProductInfo product={product} />
        </div>

        {related.length > 0 && (
          <RelatedProducts products={related} currentId={product.id} />
        )}
      </div>
    </main>
  );
}
