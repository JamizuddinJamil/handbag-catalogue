import { client } from "@/sanity/lib/client";
import ProductCard from "@/components/ProductCard";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q: string }>;
}) {
  const { q } = await searchParams;

// 1. Keep the query as a plain string
  const SEARCH_QUERY = `*[_type == "product" && name match $query]{
    _id,
    name,
    "slug": slug.current,
    price,
    "imageUrl": image.asset->url,
    category
  }`;

  // 2. Use the "any" escape hatch for the client to bypass the overload mismatch
  const products = await (client as any).fetch(
    SEARCH_QUERY, 
    { query: `${q}*` }
  );

  return (
    <main className="max-w-7xl mx-auto py-16 px-6 min-h-screen">
      <h1 className="text-2xl mb-8">
        Search results for: <span className="font-bold">"{q || ''}"</span>
      </h1>

      {products && products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product: any) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center border rounded-xl bg-zinc-50">
           <p className="text-zinc-500">No products match your search. Try "Tote" or "Bag".</p>
        </div>
      )}
    </main>
  );
}