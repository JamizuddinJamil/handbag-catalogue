import Link from 'next/link';

interface ProductProps {
  product: {
    name: string;
    price: number;
    imageUrl: string;
    category: string;
    slug: string;
  };
}

export default function ProductCard({ product }: ProductProps) {
  return (
    <div className="group flex flex-col border rounded-lg p-4 hover:shadow-lg transition-shadow bg-white">
      {/* 1. THE BOX: We set a fixed height (h-64 or h-80) and relative positioning */}
      <div 
  className="relative w-full mb-4 overflow-hidden rounded-md bg-zinc-50"
  style={{ height: '320px' }} // Force the height if Tailwind h-80 isn't loading
>
  <img 
    src={product.imageUrl} 
    alt={product.name}
    className="absolute inset-0 w-full h-full object-contain p-2"
  />
</div>

      <div className="flex flex-col flex-grow">
        <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-zinc-500 text-xs mt-1 uppercase">{product.category}</p>
        <p className="text-lg font-semibold mt-2">${product.price}</p>
        
        <Link 
          href={`/product/${product.slug}`} 
          className="mt-4 text-center px-4 py-2 bg-black text-white rounded-full hover:bg-zinc-800 transition-colors text-sm font-medium"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}