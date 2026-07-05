"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { DUMMY_PRODUCTS, getProducts, Product } from "@/lib/api";
import { useCartStore } from "@/store/useCartStore";
import Pagination from "@/components/Pagination";

const CATEGORIES = [
  { name: "Terminales TPV", slug: "terminales", image: "/images/terminal_15.png" },
  { name: "Impresoras", slug: "impresoras", image: "/images/thermal_printer.png" },
  { name: "Scanners", slug: "lectores", image: "/images/barcode_scanner.png" },
  { name: "Cajones Portamonedas", slug: "cajones", image: "/images/cash_drawer.png" },
  { name: "Software", slug: "software", image: "/images/pos_software.png" },
  { name: "Accesorios", slug: "accesorios", image: "/images/commercial_scale.png" }
];

export default function HomePageContent({ dict }: { dict: any }) {
  const router = useRouter();
  const addItem = useCartStore(state => state.addItem);

  const bestSellers = DUMMY_PRODUCTS.slice(0, 4);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  const [page, setPage] = useState(1);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const limit = 3; // Lowered to 3 so we can see pagination with dummy data

  useEffect(() => {
    const fetchProducts = async () => {
      const offset = (page - 1) * limit;
      const { data, total } = await getProducts(limit, offset);
      setAllProducts(data);
      setTotal(total);
    };
    fetchProducts();
  }, [page]);

  const totalPages = Math.ceil(total / limit);

  const handleBuyNow = (product: any) => {
    addItem({ ...product, quantity: 1 });
    router.push('/carrito');
  };

  const handleAddToCart = (product: any, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({ ...product, quantity: 1 });
    // You could add a toast notification here
  };

  return (
    <main className="flex-grow w-full px-[16px] md:px-[48px] max-w-[1280px] mx-auto py-[40px] space-y-[64px]">
      
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center gap-[40px] bg-surface-container-lowest rounded-xl p-[24px] md:p-[40px] border border-outline-variant/30">
        <div className="flex-1 space-y-6">
          <span className="inline-block px-3 py-1 bg-primary-container text-on-primary-container text-[14px] leading-[20px] rounded-full font-semibold tracking-wide">
            Nueva Generación 2024
          </span>
          <h1 className="text-[32px] md:text-[48px] leading-[40px] md:leading-[56px] font-bold text-primary tracking-tight">
            {dict.home?.hero_title || "Terminales TPV Avanzados"}
          </h1>
          <p className="text-[18px] leading-[28px] text-on-surface-variant max-w-[36rem]">
            {dict.home?.hero_desc || "Equipamiento B2B diseñado para la máxima fiabilidad en entornos de alta demanda. Procesamiento rápido, diseño industrial y soporte prioritario."}
          </p>
          <div className="flex gap-4 pt-2">
            <Link href="/category/terminales" className="bg-secondary text-on-secondary px-6 py-3 rounded-lg text-[16px] font-bold hover:bg-secondary/90 transition-colors shadow-sm inline-flex justify-center items-center">
              Comprar Ahora
            </Link>
            <Link href="#all-products" className="border border-primary text-primary px-6 py-3 rounded-lg text-[16px] font-medium hover:bg-primary-fixed-dim/10 transition-colors inline-flex justify-center items-center">
              Ver Catálogo
            </Link>
          </div>
        </div>
        <div className="flex-1 w-full relative">
          <div className="aspect-video rounded-lg overflow-hidden bg-surface-container border border-outline-variant/20 shadow-[0px_4px_12px_rgba(15,23,42,0.08)]">
            <img 
              className="w-full h-full object-cover" 
              alt="A sleek, modern dual-screen Point of Sale terminal" 
              src="/images/hero-pos.jpg"
            />
          </div>
        </div>
      </section>

      {/* Category Carousel */}
      <section>
        <h2 className="text-[24px] md:text-[32px] font-bold text-primary mb-6">Comprar por Categoría</h2>
        <div className="flex overflow-x-auto gap-8 pb-4 hide-scrollbar snap-x snap-mandatory">
          {CATEGORIES.map((cat, idx) => (
            <Link key={idx} href={`/category/${cat.slug}`} className="flex flex-col items-center gap-3 min-w-[120px] snap-start group">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-transparent group-hover:border-secondary transition-colors duration-300">
                <img alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={cat.image} />
              </div>
              <span className="text-[16px] font-medium text-on-surface text-center group-hover:text-secondary transition-colors">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section>
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-[24px] md:text-[32px] font-bold text-primary">Más Vendidos</h2>
          <Link href="#all-products" className="text-secondary font-medium hover:underline flex items-center gap-1">
            Ver Todos <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </Link>
        </div>
        <div className="relative group">
          <button onClick={scrollLeft} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 w-12 h-12 bg-surface-container-lowest border border-outline-variant shadow-md rounded-full hover:bg-surface-container transition-colors text-on-surface flex items-center justify-center xl:opacity-0 xl:group-hover:opacity-100">
            <span className="material-symbols-outlined" translate="no">chevron_left</span>
          </button>
          
          <button onClick={scrollRight} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 w-12 h-12 bg-surface-container-lowest border border-outline-variant shadow-md rounded-full hover:bg-surface-container transition-colors text-on-surface flex items-center justify-center xl:opacity-0 xl:group-hover:opacity-100">
            <span className="material-symbols-outlined" translate="no">chevron_right</span>
          </button>

          <div ref={scrollRef} className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {bestSellers.map((product) => (
              <div key={product.id} className="min-w-[280px] w-[280px] sm:min-w-[320px] snap-start bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 flex flex-col flex-shrink-0 group/card border border-transparent hover:border-outline-variant/30">
                <Link href={`/product/${product.id}`} className="aspect-square bg-surface-container-lowest relative p-6 flex items-center justify-center">
                  <img alt={product.name} className="object-contain mix-blend-multiply group-hover/card:scale-110 transition-transform duration-500 w-full h-full" src={product.imageUrl} />
                </Link>
                <div className="p-6 flex flex-col flex-grow bg-surface-container-lowest">
                  <Link href={`/product/${product.id}`}>
                    <h3 className="text-[18px] font-bold text-on-surface mb-2 hover:text-secondary transition-colors line-clamp-2">{product.name}</h3>
                  </Link>
                  <p className="text-[13px] text-on-surface-variant mb-6 flex-grow line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-[24px] font-extrabold text-primary">{product.totalPrice.toFixed(2)} €</span>
                    <button onClick={() => handleBuyNow(product)} className="bg-secondary text-on-secondary w-10 h-10 rounded-full flex items-center justify-center hover:bg-secondary/90 hover:scale-105 transition-all shadow-md z-10" title="Comprar">
                      <span className="material-symbols-outlined text-[20px]" translate="no">shopping_cart</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Products Listing */}
      <section id="all-products">
        <h2 className="text-[24px] md:text-[32px] font-bold text-primary mb-6">Todos los Productos</h2>
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Filters Sidebar */}
          <aside className="w-full md:w-64 flex-shrink-0 space-y-6">
            <div>
              <h3 className="text-[18px] font-bold mb-3 border-b border-outline-variant/50 pb-2">Categorías</h3>
              <ul className="space-y-2">
                {CATEGORIES.map((cat, idx) => (
                  <li key={idx}>
                    <label className="flex items-center gap-2 text-[16px] text-on-surface-variant hover:text-primary cursor-pointer">
                      <input type="checkbox" className="rounded border-outline-variant text-secondary focus:ring-secondary w-4 h-4" />
                      {cat.name}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[18px] font-bold mb-3 border-b border-outline-variant/50 pb-2">Rango de Precio</h3>
              <div className="flex items-center gap-2">
                <input type="number" placeholder="Min" className="w-full px-2 py-1.5 border border-outline-variant rounded text-[16px] focus:outline-none focus:border-secondary" />
                <span>-</span>
                <input type="number" placeholder="Max" className="w-full px-2 py-1.5 border border-outline-variant rounded text-[16px] focus:outline-none focus:border-secondary" />
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-grow flex flex-col gap-8">
            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allProducts.map((product) => (
              <div key={`all-${product.id}`} className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 flex flex-col group/card border border-transparent hover:border-outline-variant/30">
                <Link href={`/product/${product.id}`} className="aspect-square bg-surface-container-lowest relative p-6 flex items-center justify-center">
                  <img alt={product.name} className="object-contain mix-blend-multiply group-hover/card:scale-110 transition-transform duration-500 w-full h-full" src={product.imageUrl} />
                </Link>
                <div className="p-6 flex flex-col flex-grow bg-surface-container-lowest">
                  <Link href={`/product/${product.id}`}>
                    <h3 className="text-[18px] font-bold text-on-surface mb-2 hover:text-secondary transition-colors line-clamp-2">{product.name}</h3>
                  </Link>
                  <p className="text-[13px] text-on-surface-variant mb-6 flex-grow line-clamp-2">{product.description}</p>
                  <div className="flex flex-col gap-4 mt-auto">
                    <span className="text-[24px] font-extrabold text-primary">{product.totalPrice.toFixed(2)} €</span>
                    <div className="flex items-center gap-3 w-full">
                      <button 
                        onClick={(e) => handleAddToCart(product, e)} 
                        className="w-12 h-12 flex-shrink-0 bg-surface-container border border-outline-variant/50 text-secondary rounded-full hover:bg-secondary hover:text-on-secondary hover:border-secondary transition-all shadow-sm flex items-center justify-center group/btn" 
                        title="Añadir al carrito"
                      >
                        <span className="material-symbols-outlined text-[20px] group-hover/btn:scale-110 transition-transform" translate="no">add_shopping_cart</span>
                      </button>
                      <button 
                        onClick={() => handleBuyNow(product)} 
                        className="flex-grow bg-secondary text-on-secondary py-3 rounded-full text-[14px] font-bold hover:bg-secondary/90 transition-colors shadow-md hover:shadow-lg"
                      >
                        Comprar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {allProducts.length > 0 && (
            <Pagination 
              currentPage={page} 
              totalPages={totalPages} 
              useLinks={false} 
              onPageChange={(p) => setPage(p)} 
            />
          )}

          </div>

        </div>
      </section>

      {/* Location Map */}
      <section className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-outline-variant/30">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h2 className="text-[24px] md:text-[32px] font-bold text-primary">Dónde Estamos</h2>
            <p className="text-on-surface-variant mt-1">Visítanos en nuestra sede en el corazón de Barcelona.</p>
          </div>
          <div className="flex items-center gap-2 text-secondary font-medium">
            <span className="material-symbols-outlined" translate="no">location_on</span>
            Barcelona, España
          </div>
        </div>
        <div className="w-full h-[400px] rounded-xl overflow-hidden bg-surface-container">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2993.435728867332!2d2.1648083156681023!3d41.3850638792644!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a4a2f811550c6b%3A0xcb1eb728562d9fb!2sBarcelona%2C%20Spain!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

    </main>
  );
}
