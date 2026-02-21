import { client } from "@/sanity/lib/client";
import { defineQuery } from "next-sanity";
import { notFound } from "next/navigation";
import Link from "next/link";
import InquiryDrawer from "@/components/InquiryDrawer";

const PRODUCT_QUERY = defineQuery(`*[_type == "product" && slug.current == $slug][0]{
  name,
  price,
  description,
  "imageUrl": image.asset->url,
  category
}`);

export default async function ProductPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  const product = await client.fetch(PRODUCT_QUERY, { slug });

  if (!product) notFound();

  return (
    <main className="min-h-screen bg-white">
      {/* Breadcrumb - UX navigation */}
      <nav className="max-w-7xl mx-auto px-6 pt-8">
        <ol className="flex items-center space-x-2 text-xs uppercase tracking-widest text-zinc-400">
          <li><Link href="/" className="hover:text-black transition-colors">Home</Link></li>
          <li><span>/</span></li>
          <li><Link href={`/category/${product.category}`} className="hover:text-black transition-colors">{product.category}</Link></li>
          <li><span>/</span></li>
          <li className="text-black font-bold">{product.name}</li>
        </ol>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* --- LEFT: Cinematic Image Gallery Area --- */}
          <div className="lg:col-span-7 space-y-6">
            <div className="aspect-[4/5] relative overflow-hidden bg-zinc-50 rounded-sm border border-zinc-100 group">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="object-contain w-full h-full p-8 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-tighter border border-zinc-200">
                Studio Archive No. 2026-{product.name.substring(0,2).toUpperCase()}
              </div>
            </div>
            {/* Small UX Detail: "Safe Shopping" Badges */}
            <div className="grid grid-cols-3 gap-4">
               <div className="h-24 bg-zinc-50 flex items-center justify-center border border-zinc-100 italic text-zinc-400 text-xs">Authenticity Guaranteed</div>
               <div className="h-24 bg-zinc-50 flex items-center justify-center border border-zinc-100 italic text-zinc-400 text-xs">Global Shipping</div>
               <div className="h-24 bg-zinc-50 flex items-center justify-center border border-zinc-100 italic text-zinc-400 text-xs">Secure Inquiry</div>
            </div>
          </div>

          {/* --- RIGHT: Product Information Area --- */}
          <div className="lg:col-span-5 sticky top-24">
            <header className="mb-10">
              <p className="text-sm uppercase tracking-[0.3em] text-zinc-400 mb-4">{product.category}</p>
              <h1 className="text-5xl font-bold tracking-tighter mb-4 leading-tight">{product.name}</h1>
              <div className="flex items-baseline gap-4">
                <p className="text-3xl font-light text-zinc-900">${product.price.toLocaleString()}</p>
                <span className="text-xs text-zinc-400 uppercase tracking-widest italic">Taxes & Duties Included</span>
              </div>
            </header>

            <div className="space-y-8">
              {/* Description Section */}
              <div className="prose prose-sm text-zinc-600 border-t pt-8">
                <h3 className="text-xs font-bold uppercase tracking-widest text-black mb-4">The Narrative</h3>
                <p className="leading-relaxed text-base italic font-serif">
                  "{product.description || "An architectural masterpiece designed for the modern individual, combining classic silhouette with contemporary edge."}"
                </p>
              </div>

              {/* Specs List */}
              <ul className="space-y-3 pt-4">
                <li className="flex justify-between text-xs uppercase border-b border-zinc-50 pb-2">
                  <span className="text-zinc-400">Material</span>
                  <span className="font-bold">Premium Leather</span>
                </li>
                <li className="flex justify-between text-xs uppercase border-b border-zinc-50 pb-2">
                  <span className="text-zinc-400">Hardware</span>
                  <span className="font-bold">Brushed Zinc-Steel</span>
                </li>
                <li className="flex justify-between text-xs uppercase border-b border-zinc-50 pb-2">
                  <span className="text-zinc-400">Origin</span>
                  <span className="font-bold">Italy / Global</span>
                </li>
              </ul>

              {/* The Call to Action */}
              <div className="pt-10 space-y-4">
                <InquiryDrawer productName={product.name} />
                <p className="text-[10px] text-center text-zinc-400 uppercase tracking-widest">
                  Estimated response time: 2-4 Hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}