// src/app/(public)/page.tsx
import { client } from "@/sanity/lib/client";
import { ALL_PRODUCTS_QUERY } from "@/sanity/lib/queries";
import ProductCard from "@/components/ProductCard";

export default async function HomePage() {
  // Fetch data from Sanity
  const products = await client.fetch(ALL_PRODUCTS_QUERY);

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col items-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tighter sm:text-6xl text-center">
          HANDBAG WORLD
        </h1>
        <p className="mt-4 text-gray-600 italic">Curated luxury at your fingertips.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product: any) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </main>
  );
}