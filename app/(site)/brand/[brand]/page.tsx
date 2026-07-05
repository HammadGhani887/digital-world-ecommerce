import { DUMMY_PRODUCTS } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

export default function BrandPage({ params }: { params: { brand: string } }) {
  const brandName = decodeURIComponent(params.brand);
  
  const brandProducts = DUMMY_PRODUCTS.filter(
    (p) => p.brand.toLowerCase() === brandName.toLowerCase()
  );

  return (
    <div className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-12 py-12">
      
      {/* Breadcrumb */}
      <div className="text-[14px] text-on-surface-variant font-medium flex items-center gap-2 mb-8">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <span>Brands</span>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <span className="text-primary capitalize">{brandName}</span>
      </div>

      <header className="mb-12 border-b border-outline-variant pb-8 flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h1 className="text-[36px] md:text-[48px] font-bold text-primary capitalize mb-2">{brandName}</h1>
          <p className="text-[18px] text-on-surface-variant">
            Explore our curated selection of official {brandName} point of sale hardware and accessories.
          </p>
        </div>
        <div className="bg-surface-container-low px-6 py-3 rounded-lg border border-outline-variant font-bold text-primary shrink-0">
          {brandProducts.length} Products Found
        </div>
      </header>

      {brandProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {brandProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-surface-container-lowest border border-outline-variant rounded-2xl">
          <span className="material-symbols-outlined text-[64px] text-outline-variant mb-4">inventory_2</span>
          <h2 className="text-[24px] font-bold text-primary mb-2">No products found</h2>
          <p className="text-on-surface-variant">We currently don't have any active products listed under the {brandName} brand.</p>
          <Link href="/" className="inline-block mt-6 bg-secondary text-on-secondary px-8 py-3 rounded-full font-bold hover:bg-secondary/90 transition-colors">
            Return to Homepage
          </Link>
        </div>
      )}
    </div>
  );
}