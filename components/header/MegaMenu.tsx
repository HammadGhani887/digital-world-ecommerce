"use client";

import { useState } from "react";
import Link from "next/link";
import { DUMMY_PRODUCTS } from "@/lib/api";

const CATEGORIES = [
  {
    id: "terminales",
    label: "TPVs",
    subcategories: [
      { name: "TPV Táctil Todo en Uno", href: "/category/terminales?type=tactil" },
      { name: "TPV Modulares", href: "/category/terminales?type=modular" },
      { name: "Kioscos de Autopedido", href: "/category/terminales?type=kiosco" },
      { name: "Monitores Táctiles", href: "/category/terminales?type=monitor" },
    ],
    featuredBrand: "Seypos"
  },
  {
    id: "impresoras",
    label: "Impresoras",
    subcategories: [
      { name: "Impresoras Térmicas de Tickets", href: "/category/impresoras?type=termica" },
      { name: "Impresoras de Etiquetas", href: "/category/impresoras?type=etiquetas" },
      { name: "Impresoras Matriciales (Cocina)", href: "/category/impresoras?type=matricial" },
      { name: "Consumibles y Rollos", href: "/category/impresoras?type=consumibles" },
    ],
    featuredBrand: "Epson"
  },
  {
    id: "lectores",
    label: "Scanners",
    subcategories: [
      { name: "Lectores 1D/2D Omnidireccionales", href: "/category/lectores?type=omnidireccional" },
      { name: "Lectores de Mano Inalámbricos", href: "/category/lectores?type=inalambrico" },
      { name: "Lectores Integrados en Mostrador", href: "/category/lectores?type=mostrador" },
    ],
    featuredBrand: "Datalogic"
  },
  {
    id: "software",
    label: "Software",
    subcategories: [
      { name: "Software TPV Hostelería", href: "/category/software?type=hosteleria" },
      { name: "Software TPV Comercio/Retail", href: "/category/software?type=retail" },
      { name: "Módulos VeriFactu / TicketBAI", href: "/verifactu" },
      { name: "Gestión de Almacén y Compras", href: "/category/software?type=almacen" },
    ],
    featuredBrand: "Ágora"
  }
];

export default function MegaMenu({ dict }: { dict: any }) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Derive products for the active category
  const featuredProducts = activeCategory 
    ? DUMMY_PRODUCTS.filter(p => p.categorySlug === activeCategory || p.id.includes(activeCategory.substring(0,3))).slice(0, 2)
    : [];

  return (
    <div 
      className="hidden lg:flex items-center h-full relative"
      onMouseLeave={() => setActiveCategory(null)}
    >
      <div className="flex items-center gap-[24px] h-full">
        {CATEGORIES.map((cat) => (
          <div 
            key={cat.id}
            className="h-full flex items-center"
            onMouseEnter={() => setActiveCategory(cat.id)}
          >
            <Link 
              href={`/category/${cat.id}`}
              className={`text-[14px] leading-[20px] font-medium transition-colors duration-200 py-2 border-b-2 ${activeCategory === cat.id ? 'text-primary border-primary' : 'text-on-surface-variant border-transparent hover:text-secondary'}`}
            >
              {cat.label}
            </Link>
          </div>
        ))}
        {/* Secondary Links condensed into Empresa dropdown */}
        <div className="h-full flex items-center border-l border-outline-variant/30 pl-[16px] ml-[8px] relative group">
          <div className="text-[14px] leading-[20px] font-medium text-on-surface-variant group-hover:text-secondary transition-colors duration-200 py-2 flex items-center gap-1 cursor-pointer">
            Empresa <span className="material-symbols-outlined text-[16px]">expand_more</span>
          </div>
          <div className="absolute top-full right-0 mt-0 w-48 bg-surface-container-lowest border border-outline-variant/50 rounded-b-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 flex flex-col z-50">
            <Link href="/quienes-somos" className="px-4 py-3 text-[14px] text-on-surface hover:bg-surface-container-low hover:text-secondary transition-colors border-b border-outline-variant/30">Sobre Nosotros</Link>
            <Link href="/blog" className="px-4 py-3 text-[14px] text-on-surface hover:bg-surface-container-low hover:text-secondary transition-colors border-b border-outline-variant/30">Blog</Link>
            <Link href="/contacto" className="px-4 py-3 text-[14px] text-on-surface hover:bg-surface-container-low hover:text-secondary transition-colors border-b border-outline-variant/30">Contacto</Link>
            <Link href="/distribuidores" className="px-4 py-3 text-[14px] font-bold text-secondary hover:bg-secondary/10 transition-colors">Portal B2B</Link>
          </div>
        </div>
      </div>

      {/* Mega Menu Dropdown */}
      {activeCategory && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] bg-surface-container-lowest rounded-b-xl shadow-[0px_20px_40px_rgba(15,23,42,0.1)] border border-t-0 border-outline-variant overflow-hidden flex flex-row animate-in fade-in slide-in-from-top-2 z-50">
          
          {/* Left Side: Subcategories */}
          <div className="w-1/3 bg-surface-container-low p-8 border-r border-outline-variant">
            <h4 className="text-[18px] font-bold text-primary mb-4 border-b border-outline-variant/30 pb-2">
              Explorar {CATEGORIES.find(c => c.id === activeCategory)?.label}
            </h4>
            <ul className="flex flex-col gap-3">
              {CATEGORIES.find(c => c.id === activeCategory)?.subcategories.map((sub, idx) => (
                <li key={idx}>
                  <Link 
                    href={sub.href} 
                    onClick={() => setActiveCategory(null)}
                    className="text-[14px] text-on-surface-variant hover:text-secondary hover:underline transition-colors block"
                  >
                    {sub.name}
                  </Link>
                </li>
              ))}
            </ul>
            
            <div className="mt-8 pt-4 border-t border-outline-variant/30">
              <Link href={`/brand/${CATEGORIES.find(c => c.id === activeCategory)?.featuredBrand.toLowerCase()}`} onClick={() => setActiveCategory(null)} className="text-[12px] font-bold uppercase tracking-wider text-secondary flex items-center gap-1 hover:underline">
                Ver Tienda {CATEGORIES.find(c => c.id === activeCategory)?.featuredBrand} <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </Link>
            </div>
          </div>

          {/* Right Side: Featured Products */}
          <div className="w-2/3 p-8">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-[16px] font-bold text-primary">Productos Destacados</h4>
              <Link href={`/category/${activeCategory}`} onClick={() => setActiveCategory(null)} className="text-[12px] font-bold text-secondary hover:underline">
                Ver Todo
              </Link>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {featuredProducts.length > 0 ? featuredProducts.map(product => (
                <Link key={product.id} href={`/product/${product.id}`} onClick={() => setActiveCategory(null)} className="group flex flex-col gap-3">
                  <div className="w-full aspect-square bg-surface-container rounded-lg border border-outline-variant p-4 flex items-center justify-center overflow-hidden">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div>
                    <h5 className="text-[14px] font-bold text-on-surface group-hover:text-secondary transition-colors line-clamp-2 leading-tight mb-1">{product.name}</h5>
                    <div className="flex justify-between items-end">
                      <span className="text-[12px] text-on-surface-variant font-medium uppercase">{product.brand}</span>
                      <span className="text-[14px] font-bold text-primary">{product.totalPrice.toFixed(2)} €</span>
                    </div>
                  </div>
                </Link>
              )) : (
                <div className="col-span-2 text-[14px] text-on-surface-variant">Cargando productos sugeridos...</div>
              )}
            </div>
          </div>
          
        </div>
      )}
    </div>
  );
}
