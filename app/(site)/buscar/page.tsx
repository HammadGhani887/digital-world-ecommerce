"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { searchProducts, Product } from "@/lib/api";
import Link from "next/link";
import { useDictionary } from "@/components/DictionaryProvider";
import Pagination from "@/components/Pagination";

export default function SearchResultsPage() {
  const searchParams = useSearchParams();
  const dict = useDictionary();
  const q = searchParams.get("q") || "";
  const pageParam = searchParams.get("page");
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;
  const limit = 2; // Lowered to 2 so we can see pagination with dummy data
  const offset = (Math.max(1, currentPage) - 1) * limit;
  
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      const { data, total } = await searchProducts(q, limit, offset);
      setProducts(data);
      setTotal(total);
      setLoading(false);
    };
    fetchResults();
  }, [q, currentPage]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="flex-grow w-full max-w-7xl mx-auto px-4 md:px-12 py-10 flex flex-col gap-6">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-gray-500 text-xs">
        <Link href="/" className="hover:text-secondary transition-colors">{dict.search.home}</Link>
        <span>&gt;</span>
        <span className="font-bold text-primary">{dict.search.title}</span>
      </nav>

      {/* Page Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl md:text-3xl font-bold text-primary">
          {dict.search.title}: "{q}"
        </h1>
        <p className="text-gray-600 max-w-3xl">
          {loading ? dict.search.searching : `${dict.search.found_prefix}${products.length}${dict.search.found_suffix}`}
        </p>
      </div>

      {/* Product Grid Area */}
      {!loading && (
        <div className="flex flex-col gap-6 w-full mt-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded border border-gray-200">
            <span className="text-sm text-gray-600">{dict.search.showing} <strong>{total}</strong> {dict.search.products}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.length > 0 ? (
              products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center text-gray-500 bg-white border border-gray-200 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                <h3 className="text-lg font-bold text-primary mb-2">{dict.search.no_results}</h3>
                <p>{dict.search.try_other}</p>
              </div>
            )}
          </div>
          
          {/* Pagination */}
          {products.length > 0 && (
            <Pagination currentPage={currentPage} totalPages={totalPages} useLinks={true} />
          )}
        </div>
      )}
    </div>
  );
}