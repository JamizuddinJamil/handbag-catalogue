import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-bold text-xl tracking-tighter">
          HANDBAG<span className="text-zinc-400">WORLD</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest">
          <Link href="/category/tote" className="hover:text-zinc-500 transition-colors">Totes</Link>
          <Link href="/category/clutch" className="hover:text-zinc-500 transition-colors">Clutches</Link>
          <Link href="/category/backpack" className="hover:text-zinc-500 transition-colors">Backpacks</Link>
        </div>

        {/* Right Side: Search and Cart */}
        <form action="/search" method="GET" className="hidden sm:block relative">
  <input 
    name="q" // This name 'q' becomes the URL parameter
    type="text" 
    placeholder="Search handbags..." 
    className="bg-zinc-100 border-none rounded-full px-4 py-1 text-sm focus:ring-1 focus:ring-black outline-none w-40"
  />
</form>
      </div>
    </nav>
  );
}