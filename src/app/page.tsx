import { client } from "@/sanity/lib/client";
import { ALL_PRODUCTS_QUERY } from "@/sanity/lib/queries";
import ProductCard from "@/components/ProductCard";

export default async function Home() {
  const products = await client.fetch(ALL_PRODUCTS_QUERY);

  return (
    <div className="min-h-screen bg-white font-sans text-black">
      {/* --- UI/UX: IMPACT HERO SECTION --- */}
      <section className="relative h-[80vh] w-full flex items-center justify-center bg-zinc-900 overflow-hidden">
        {/* Cinematic Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2069" 
            alt="Luxury Handbag"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <p className="text-zinc-300 uppercase tracking-[0.4em] text-xs mb-4 animate-fade-in">
            Spring / Summer 2026
          </p>
          <h1 className="text-white text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 leading-[0.9]">
            THE ART OF <br /> 
            <span className="text-zinc-400 italic font-light">CARRYING</span>
          </h1>
          <a 
            href="#collection" 
            className="inline-block bg-white text-black px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Explore Collection
          </a>
        </div>
      </section>

      {/* --- UI/UX: MAIN CONTENT AREA --- */}
      <main id="collection" className="max-w-7xl mx-auto py-24 px-6 lg:px-8">
        
        {/* Section Header with UX Stats */}
        <header className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6 border-l-2 border-black pl-6">
          <div className="max-w-xl">
            <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl uppercase">
              Latest <span className="text-zinc-400">Drops</span>
            </h2>
            <p className="mt-4 text-zinc-500 leading-relaxed">
              Curated luxury pieces selected for their craftsmanship and timeless silhouette. 
              Sourced globally, delivered exclusively to you.
            </p>
          </div>
          <div className="flex items-center gap-2 text-zinc-400">
            <span className="text-3xl font-light text-black">{products.length}</span>
            <span className="text-xs uppercase tracking-widest leading-none">Pieces<br/>Available</span>
          </div>
        </header>

        {/* --- UI/UX: REFINED PRODUCT GRID --- */}
        <section className="relative">
          {/* Subtle background text for depth */}
          <div className="absolute -top-10 left-0 text-[10rem] font-bold text-zinc-50/50 -z-10 select-none hidden lg:block">
            COLLECTION
          </div>
          
          <div className="grid grid-cols-1 gap-y-16 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product: any) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      </main>

      {/* --- UI/UX: NEWSLETTER / CTA --- */}
      <section className="bg-zinc-50 py-24 px-6 text-center border-t">
        <h3 className="text-2xl font-bold tracking-tight mb-2">JOIN THE PRIVATE LIST</h3>
        <p className="text-zinc-500 mb-8 max-w-sm mx-auto">Be the first to know about new arrivals and limited edition drops.</p>
        <div className="max-w-md mx-auto flex gap-2">
          <input 
            type="email" 
            placeholder="Email address" 
            className="flex-1 px-4 py-3 rounded-md border-zinc-200 focus:border-black outline-none transition-all"
          />
          <button className="bg-black text-white px-6 py-3 rounded-md font-bold text-sm uppercase tracking-wider hover:bg-zinc-800">
            Join
          </button>
        </div>
      </section>
    </div>
  );
}