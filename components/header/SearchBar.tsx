"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { DUMMY_PRODUCTS } from "@/lib/api";

export default function SearchBar({ dict }: { dict: any }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      setIsFocused(false);
      router.push(`/buscar?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleClear = () => {
    setSearchQuery("");
    // keep focus
  };

  // Mock suggested products based on query or just top products
  const suggestedProducts = searchQuery.trim() 
    ? DUMMY_PRODUCTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 2)
    : DUMMY_PRODUCTS.slice(0, 2);

  return (
    <>
      {/* Active Search Backdrop Overlay */}
      {isFocused && (
        <div 
          className="fixed inset-0 bg-black/30 backdrop-blur-[2px] z-40 transition-opacity duration-300"
          onClick={() => setIsFocused(false)}
        />
      )}

      {/* Search Area */}
      <div 
        ref={searchRef} 
        className={`relative flex-grow max-w-[600px] z-50 ${isFocused ? 'scale-100' : ''}`}
      >
        <div className="relative w-full transition-all duration-300">
          <span className={`material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${isFocused ? 'text-primary' : 'text-outline-variant'}`}>
            search
          </span>
          <input 
            className={`w-full h-12 pl-12 pr-10 rounded-lg text-[16px] text-on-surface focus:outline-none focus:ring-0 transition-all duration-300 ${isFocused ? 'bg-surface border-2 border-primary shadow-sm' : 'bg-surface-container-lowest border border-outline-variant hover:border-outline'}`}
            placeholder={dict?.home?.search_placeholder || "Buscar TPVs, impresoras, modelos..."} 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onKeyDown={handleSearch}
          />
          {searchQuery && (
            <button 
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          )}
        </div>

        {/* Dropdown Quick Results Panel */}
        {isFocused && (
          <div className="absolute top-full -left-4 md:left-0 w-screen md:w-[800px] mt-2 bg-surface-container-lowest rounded-xl shadow-[0px_12px_32px_rgba(15,23,42,0.15)] border border-outline-variant overflow-hidden flex flex-col md:flex-row min-h-[300px] animate-in fade-in slide-in-from-top-2">
            
            {/* Left Sidebar: History & Categories */}
            <div className="w-full md:w-1/3 bg-surface-container-low border-b md:border-b-0 md:border-r border-outline-variant p-6 flex flex-col gap-8">
              {/* Recent Searches */}
              <div>
                <h4 className="text-[14px] font-bold text-on-surface-variant mb-2 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">history</span>
                  Búsquedas recientes
                </h4>
                <ul className="flex flex-col gap-1">
                  <li><Link href="/buscar?q=Lector+codigo+barras" onClick={() => setIsFocused(false)} className="block py-1.5 px-2 -mx-2 rounded-md hover:bg-surface-variant text-[16px] text-on-surface transition-colors">Lector código de barras</Link></li>
                  <li><Link href="/buscar?q=Papel+termico" onClick={() => setIsFocused(false)} className="block py-1.5 px-2 -mx-2 rounded-md hover:bg-surface-variant text-[16px] text-on-surface transition-colors">Papel térmico 80mm</Link></li>
                  <li><Link href="/buscar?q=Cajon" onClick={() => setIsFocused(false)} className="block py-1.5 px-2 -mx-2 rounded-md hover:bg-surface-variant text-[16px] text-on-surface transition-colors">Cajón portamonedas</Link></li>
                </ul>
              </div>

              {/* Related Categories */}
              <div>
                <h4 className="text-[14px] font-bold text-on-surface-variant mb-2 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">category</span>
                  Categorías sugeridas
                </h4>
                <div className="flex flex-wrap gap-2 mt-2">
                  <Link href="/category/terminales" onClick={() => setIsFocused(false)} className="px-3 py-1.5 bg-surface-container-highest text-on-surface text-[14px] rounded-full border border-outline-variant hover:border-primary transition-colors">TPVs Completos</Link>
                  <Link href="/category/impresoras" onClick={() => setIsFocused(false)} className="px-3 py-1.5 bg-surface-container-highest text-on-surface text-[14px] rounded-full border border-outline-variant hover:border-primary transition-colors">Impresoras Térmicas</Link>
                  <Link href="/category/accesorios" onClick={() => setIsFocused(false)} className="px-3 py-1.5 bg-surface-container-highest text-on-surface text-[14px] rounded-full border border-outline-variant hover:border-primary transition-colors">Accesorios Hostelería</Link>
                </div>
              </div>
            </div>

            {/* Right Area: Product Suggestions */}
            <div className="w-full md:w-2/3 p-6 bg-surface-container-lowest flex flex-col">
              <div className="flex justify-between items-end mb-4">
                <h4 className="text-[16px] font-bold text-on-surface">Productos sugeridos</h4>
                {searchQuery && (
                  <Link href={`/buscar?q=${encodeURIComponent(searchQuery)}`} onClick={() => setIsFocused(false)} className="text-[14px] text-secondary hover:underline flex items-center font-medium">
                    Ver todos los resultados <span className="material-symbols-outlined text-[16px] ml-1">arrow_forward</span>
                  </Link>
                )}
              </div>
              
              <div className="flex flex-col gap-3 flex-grow">
                {suggestedProducts.length > 0 ? (
                  suggestedProducts.map((product) => (
                    <Link key={product.id} href={`/product/${product.id}`} onClick={() => setIsFocused(false)} className="flex items-center gap-4 p-3 rounded-lg border border-transparent hover:border-outline-variant hover:bg-surface-container-low transition-all group">
                      <div className="w-20 h-20 flex-shrink-0 bg-surface rounded-md border border-outline-variant overflow-hidden flex items-center justify-center p-1">
                        <img className="w-full h-full object-contain mix-blend-multiply" src={product.imageUrl} alt={product.name} />
                      </div>
                      <div className="flex-grow">
                        <h5 className="text-[16px] font-bold text-primary group-hover:text-secondary transition-colors line-clamp-1">{product.name}</h5>
                        <p className="text-[12px] text-on-surface-variant mt-0.5">SKU: {product.id.toUpperCase()}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <span className="material-symbols-outlined text-[14px] text-secondary fill" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined text-[14px] text-secondary fill" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined text-[14px] text-secondary fill" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined text-[14px] text-secondary fill" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="material-symbols-outlined text-[14px] text-secondary fill" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
                          <span className="text-[12px] text-outline ml-1">(24)</span>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-[18px] font-bold text-on-surface">{product.totalPrice.toFixed(2)} €</p>
                        <p className="text-[12px] text-on-surface-variant">IVA incluido</p>
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center p-6 opacity-50">
                    <span className="material-symbols-outlined text-[48px] mb-2">search_off</span>
                    <p>No se encontraron sugerencias para "{searchQuery}"</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
