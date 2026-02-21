import { client } from "@/sanity/lib/client";
import ProductCard from "@/components/ProductCard";
import { defineQuery } from "next-sanity";
import { notFound } from "next/navigation";

export default async function CategoryPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;

  // This query only fetches products where the category matches the URL
  const CATEGORY_QUERY = defineQuery(`*[_type == "product" && category == $slug]{
    _id,
    name,
    "slug": slug.current,
    price,
    "imageUrl": image.asset->url,
    category
  }`);

  const products = await client.fetch(CATEGORY_QUERY, { slug });

  if (!products || products.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold uppercase">No {slug}s found</h1>
        <p className="text-zinc-500 mt-2">Check back later for new arrivals.</p>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto py-16 px-6 lg:px-8">
      <header className="mb-12">
        <h1 className="text-4xl font-bold uppercase tracking-widest border-b pb-4">
          Collection: {slug}
        </h1>
      </header>

      <div className="grid grid-cols-1 gap-y-12 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product: any) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </main>
  );
}