export default function Footer() {
  return (
    <footer className="border-t bg-zinc-50 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <p className="font-bold tracking-tighter text-lg">HANDBAG WORLD</p>
          <p className="text-sm text-zinc-500">© 2026 Premium Catalogue. All rights reserved.</p>
        </div>
        <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-zinc-400">
          <a href="#" className="hover:text-black">Instagram</a>
          <a href="#" className="hover:text-black">Terms</a>
          <a href="#" className="hover:text-black">Privacy</a>
        </div>
      </div>
    </footer>
  );
}