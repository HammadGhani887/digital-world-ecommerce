import { Product } from "@/lib/api";
import Link from "next/link";
import Button from "./Button";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="bg-surface-container-lowest border border-outline-variant rounded flex flex-col overflow-hidden hover:shadow-[0px_4px_12px_rgba(15,23,42,0.08)] transition-shadow duration-300 group">
      <Link href={`/product/${product.slug}`} className="relative w-full pt-[75%] bg-surface-container-high overflow-hidden block">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 mix-blend-multiply" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-on-surface-variant font-caption text-caption">No Image</div>
        )}
      </Link>
      <div className="p-sm flex flex-col flex-grow">
        <span className="font-caption text-caption text-on-surface-variant mb-1 uppercase tracking-wider">{product.brand}</span>
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-body-md text-body-md font-bold text-on-surface leading-tight mb-2 line-clamp-2 hover:text-secondary transition-colors">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-1 mb-auto">
          <div className="flex text-secondary text-[14px]">
            <span className="material-symbols-outlined" data-weight="fill" style={{ fontSize: '16px' }}>star</span>
            <span className="material-symbols-outlined" data-weight="fill" style={{ fontSize: '16px' }}>star</span>
            <span className="material-symbols-outlined" data-weight="fill" style={{ fontSize: '16px' }}>star</span>
            <span className="material-symbols-outlined" data-weight="fill" style={{ fontSize: '16px' }}>star</span>
            <span className="material-symbols-outlined" data-weight="fill" style={{ fontSize: '16px' }}>star_half</span>
          </div>
          <span className="font-caption text-caption text-on-surface-variant">(24)</span>
        </div>
        <div className="mt-sm pt-sm border-t border-outline-variant flex items-end justify-between">
          <div className="flex flex-col">
            <span className="font-price-lg text-price-lg text-primary">{product.totalPrice.toFixed(2)} €</span>
            <span className="font-caption text-caption text-on-surface-variant">IVA incluido</span>
          </div>
          <Link href={`/product/${product.slug}`} className="bg-secondary text-on-secondary rounded h-10 px-4 font-label-sm text-label-sm font-bold hover:bg-secondary/90 transition-colors flex items-center justify-center gap-2">
            Ver Detalles
          </Link>
        </div>
      </div>
    </article>
  );
}
