"use client";

import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";

export default function Header({ dict, lang }: { dict: any, lang: string }) {
  const items = useCartStore((state) => state.items);
  const cartCount = items.reduce((acc: number, item: any) => acc + item.quantity, 0);
  const router = useRouter();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Mega Menu State
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const switchLanguage = () => {
    const newLang = lang === 'en' ? 'es' : 'en';
    document.cookie = `NEXT_LOCALE=${newLang}; path=/; max-age=31536000`;
    router.refresh();
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          display: inline-flex;
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}} />

      {/* Top Bar (Marquee) */}
      <div className="bg-[#000000] text-white font-medium text-xs py-2 overflow-hidden flex items-center border-b border-gray-200">
        <div className="w-full whitespace-nowrap animate-marquee flex space-x-12">
          <span className="flex items-center"><span className="text-[14px] mr-1 text-[#F97316]">•</span> Envío gratuito 24/72h</span>
          <span className="flex items-center"><span className="text-[14px] mr-1 text-[#F97316]">•</span> 30 Días Garantía de Devolución</span>
          <span className="flex items-center"><span className="text-[14px] mr-1 text-[#F97316]">•</span> Soporte 24/7 para Clientes</span>
          <span className="flex items-center"><span className="text-[14px] mr-1 text-[#F97316]">•</span> +1,400 pedidos entregados con éxito</span>
          {/* Duplicate for smooth infinite scroll illusion on wide screens */}
          <span className="flex items-center"><span className="text-[14px] mr-1 text-[#F97316]">•</span> Envío gratuito 24/72h</span>
          <span className="flex items-center"><span className="text-[14px] mr-1 text-[#F97316]">•</span> 30 Días Garantía de Devolución</span>
        </div>
      </div>

      <header className="bg-white/90 backdrop-blur-xl sticky top-0 z-40 shadow-md flex flex-col transition-colors duration-300 border-b border-gray-200">
        {/* Top Tier: Logo, Search, Actions */}
        <div className="container mx-auto px-4 lg:px-8 py-5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-4 max-w-[1280px]">
          
          {/* Logo */}
          <Link className="flex items-center gap-3 flex-shrink-0" href="/">
            {/* DW Icon */}
            <div className="flex items-center font-black text-[38px] md:text-[42px] leading-none">
              <span className="text-[#111827]">D</span>
              <span className="text-[#F97316]">W</span>
            </div>
            {/* Text Logo */}
            <div className="flex flex-col justify-center mt-1">
              <div className="text-[20px] md:text-[24px] font-black tracking-tight leading-none flex items-center gap-1.5">
                <span className="text-[#111827]">DIGITAL</span>
                <span className="text-[#F97316]">WORLD</span>
              </div>
              <div className="text-[8px] md:text-[10px] tracking-[0.25em] text-gray-500 font-bold mt-1 uppercase">
                Tech Store
              </div>
            </div>
          </Link>

          {/* Large Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-3xl mx-8 relative" ref={searchRef}>
            <div className="flex flex-1 items-center border border-gray-300 bg-gray-100 rounded-xl overflow-hidden shadow-sm focus-within:border-[#F97316] focus-within:ring-2 focus-within:ring-[#F97316]/20 transition-all z-50">
              <input 
                type="text" 
                placeholder="Buscar aquí en toda la tienda..." 
                className="flex-1 px-5 py-3 outline-none text-sm text-[#111827] bg-transparent font-medium placeholder:text-gray-500 placeholder:font-normal"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(e.target.value.length > 0);
                }}
                onFocus={() => {
                  if (searchQuery.length > 0) setIsSearchOpen(true);
                }}
              />
              {searchQuery && (
                <button onClick={() => {setSearchQuery(""); setIsSearchOpen(false)}} className="text-gray-500 hover:text-[#111827] px-2 flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined text-[20px]" translate="no">close</span>
                </button>
              )}
              <button className="bg-[#F97316] text-[#111827] px-6 py-3 hover:bg-[#EA580C] transition-colors flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" translate="no">search</span>
              </button>
            </div>
            
            {/* Autocomplete Dropdown */}
            {isSearchOpen && (
              <div className="absolute top-full left-0 right-0 mt-3 bg-gray-100 rounded-2xl shadow-xl border border-gray-300 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-2">
                  <div className="px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-widest border-b border-gray-700 mb-2">Productos Sugeridos</div>
                  
                  {/* Mock Result 1 */}
                  <Link href="/producto/pack-tpv-completo" onClick={() => setIsSearchOpen(false)} className="flex items-center gap-4 p-3 hover:bg-gray-200 rounded-xl transition-colors group">
                    <div className="w-14 h-14 bg-white border border-gray-300 rounded-lg flex items-center justify-center p-1 shadow-sm">
                      <img src="/images/pos_bundle.png" alt="Pack TPV" className="w-full h-full object-contain mix-blend-multiply" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-[#111827] group-hover:text-[#F97316] transition-colors">Pack TPV Completo 15" Táctil + Impresora + Cajón</h4>
                      <div className="text-[11px] font-medium text-gray-500 mt-0.5">En Categoría: Packs TPV</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-black text-[#111827]">399,00€</div>
                    </div>
                  </Link>

                  {/* Mock Result 2 */}
                  <Link href="/producto/lector-codigos-inalambrico" onClick={() => setIsSearchOpen(false)} className="flex items-center gap-4 p-3 hover:bg-gray-200 rounded-xl transition-colors group mt-1">
                    <div className="w-14 h-14 bg-white border border-gray-300 rounded-lg flex items-center justify-center p-1 shadow-sm">
                      <img src="/images/barcode_scanner.png" alt="Lector" className="w-full h-full object-contain mix-blend-multiply" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-[#111827] group-hover:text-[#F97316] transition-colors">Lector de Códigos de Barras Inalámbrico 2D</h4>
                      <div className="text-[11px] font-medium text-gray-500 mt-0.5">En Categoría: Lectores</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-black text-[#111827]">119,00€</div>
                    </div>
                  </Link>
                  
                  {/* Mock Result 3 */}
                  <Link href="/producto/software-tpv-hosteleria" onClick={() => setIsSearchOpen(false)} className="flex items-center gap-4 p-3 hover:bg-gray-200 rounded-xl transition-colors group mt-1">
                    <div className="w-14 h-14 bg-white border border-gray-300 rounded-lg flex items-center justify-center p-1 shadow-sm">
                      <img src="/images/pos_software_pro.png" alt="Software" className="w-full h-full object-contain mix-blend-multiply" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-[#111827] group-hover:text-[#F97316] transition-colors">Licencia Software TPV Hostelería Pro | Pago Único</h4>
                      <div className="text-[11px] font-medium text-gray-500 mt-0.5">En Categoría: Software</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-black text-[#111827]">299,00€</div>
                    </div>
                  </Link>
                </div>
                
                <div className="bg-gray-200 p-4 text-center border-t border-gray-700">
                  <Link href={`/buscar?q=${searchQuery}`} onClick={() => setIsSearchOpen(false)} className="text-sm font-bold text-[#F97316] hover:text-[#111827] transition-colors flex items-center justify-center gap-1">
                    Ver todos los resultados para "{searchQuery}" <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-6 xl:space-x-8 text-[#111827] flex-shrink-0">
            {/* Phone */}
            <div className="hidden xl:flex items-center">
              <span className="material-symbols-outlined text-[36px] text-[#F97316] mr-3" translate="no">call</span>
              <div className="flex flex-col">
                <span className="text-[#111827] font-black leading-none text-xl whitespace-nowrap">910 12 11 41</span>
                <span className="text-[11px] text-gray-500 whitespace-nowrap mt-1">L-V: 9:00 - 18:30h</span>
              </div>
            </div>
            
            {/* My Account */}
            <div className="hidden lg:flex items-center gap-3 relative border-l border-gray-200 pl-6 xl:pl-8" ref={dropdownRef}>
              <span className="material-symbols-outlined text-[32px] text-[#F97316]" translate="no">person</span>
              <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="hover:text-[#F97316] transition-colors flex flex-col text-left">
                <span className="text-[11px] text-gray-500 uppercase tracking-wider font-bold mb-0.5">Mi Cuenta</span>
                <span className="text-sm font-bold flex items-center gap-1 leading-none text-[#111827]">
                  Entrar / Registro <span className="material-symbols-outlined text-[18px]">expand_more</span>
                </span>
              </button>
              {isProfileOpen && (
                <div className="absolute right-0 top-full mt-4 w-48 bg-white rounded-lg border border-outline-variant/50 shadow-lg py-2 z-50">
                  <Link className="flex items-center gap-3 px-4 py-2 text-sm text-[#0F172A] font-bold hover:bg-[#F8FAFC] transition-colors whitespace-nowrap" href="/mi-cuenta">Mi Cuenta</Link>
                  <Link className="flex items-center gap-3 px-4 py-2 text-sm text-[#0F172A] font-bold hover:bg-[#F8FAFC] transition-colors whitespace-nowrap" href="/mi-cuenta/pedidos">Mis Pedidos</Link>
                </div>
              )}
            </div>

            {/* Cart */}
            <Link href="/carrito" className="flex items-center gap-3 hover:text-[#F97316] transition-colors border-l border-gray-200 pl-6 xl:pl-8">
              <div className="relative">
                <span className="material-symbols-outlined text-[36px]" translate="no">shopping_cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-2 bg-[#F97316] text-[#111827] text-[11px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#111827]">
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="hidden lg:flex flex-col">
                <span className="text-[11px] text-gray-500 uppercase tracking-wider font-bold mb-0.5">Mi Cesta</span>
                <span className="text-sm font-bold text-[#111827]">0,00 €</span>
              </div>
            </Link>

            {/* Mobile Menu Toggle */}
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden text-[#111827] hover:text-[#F97316] transition-colors flex items-center">
              <span className="material-symbols-outlined text-[32px]" translate="no">menu</span>
            </button>
          </div>
        </div>

        {/* Bottom Tier: Navigation Row */}
        <div 
          className="hidden lg:block border-t border-gray-200 bg-gray-100/90 w-full relative group/nav"
          onMouseLeave={() => setActiveMenu(null)}
        >
          <div className="container mx-auto px-4 lg:px-8 max-w-[1280px] relative">
            <nav className="flex items-center justify-between text-[14px] font-bold text-[#111827] w-full relative">
              
              <div className="flex items-center h-[56px]">
                <button 
                  onMouseEnter={() => setActiveMenu('categories')}
                  className={`flex items-center gap-2 h-full px-5 transition-colors mr-4 ${activeMenu === 'categories' ? 'bg-[#EA580C] text-[#111827]' : 'bg-[#F97316] text-[#111827] hover:bg-[#EA580C]'}`}
                >
                  <span className="material-symbols-outlined" translate="no">menu</span>
                  TODAS LAS CATEGORÍAS
                </button>
                
                <div className="flex items-center h-full">
                  <Link href="/brand/apple" className="h-full flex items-center px-4 hover:text-[#F97316] transition-colors uppercase tracking-wide">Packs TPV</Link>
                  <Link href="/brand/samsung" className="h-full flex items-center px-4 hover:text-[#F97316] transition-colors uppercase tracking-wide">Terminales</Link>
                  <Link href="/brand/lenovo" className="h-full flex items-center px-4 hover:text-[#F97316] transition-colors uppercase tracking-wide">Software</Link>
                  <Link href="/brand/hp" className="h-full flex items-center px-4 hover:text-[#F97316] transition-colors uppercase tracking-wide text-red-500 gap-1">
                    <span className="material-symbols-outlined text-[18px]">sell</span> Outlet
                  </Link>
                </div>
              </div>

              {/* Main Nav Links on Right */}
              <div className="flex items-center h-[56px]">
                <Link 
                  className={`h-full flex items-center transition-colors px-4 border-l border-gray-200 ${activeMenu === 'sistemas' ? 'text-[#F97316] bg-gray-200' : 'hover:text-[#F97316]'}`} 
                  href="/category/sistemas"
                  onMouseEnter={() => setActiveMenu('sistemas')}
                >Sistemas TPV</Link>
                
                <Link 
                  className={`h-full flex items-center transition-colors px-4 border-l border-gray-200 relative ${activeMenu === 'packs' ? 'text-[#F97316] bg-gray-200' : 'hover:text-[#F97316]'}`} 
                  href="/category/packs"
                  onMouseEnter={() => setActiveMenu('packs')}
                >
                  Packs Ahorro 
                  <span className="absolute top-2 right-1 bg-[#EF4444] text-[#111827] text-[9px] px-1 py-0.5 rounded shadow-sm leading-none">NUEVO</span>
                </Link>
                
                <Link 
                  className={`h-full flex items-center transition-colors px-4 border-l border-gray-200 ${activeMenu === 'terminales' ? 'text-[#F97316] bg-gray-200' : 'hover:text-[#F97316]'}`} 
                  href="/category/terminales"
                  onMouseEnter={() => setActiveMenu('terminales')}
                >Terminales</Link>
                
                <Link 
                  className={`h-full flex items-center transition-colors px-4 border-l border-gray-200 ${activeMenu === 'software' ? 'text-[#F97316] bg-gray-200' : 'hover:text-[#F97316]'}`} 
                  href="/category/software"
                  onMouseEnter={() => setActiveMenu('software')}
                >Software TPV</Link>
                
                <Link 
                  className={`h-full flex items-center transition-colors px-4 border-l border-gray-200 ${activeMenu === 'impresoras' ? 'text-[#F97316] bg-gray-200' : 'hover:text-[#F97316]'}`} 
                  href="/category/impresoras"
                  onMouseEnter={() => setActiveMenu('impresoras')}
                >Impresoras</Link>
                
                <Link 
                  className={`h-full flex items-center transition-colors px-4 border-l border-gray-200 ${activeMenu === 'mas' ? 'text-[#F97316] bg-gray-200' : 'hover:text-[#F97316]'}`} 
                  href="/category/mas"
                  onMouseEnter={() => setActiveMenu('mas')}
                >
                  Más productos <span className="material-symbols-outlined text-[18px] ml-1" translate="no">keyboard_arrow_down</span>
                </Link>
              </div>
            </nav>

            {/* Mega Menus Overlay */}
            <div 
              className={`absolute top-full left-0 w-full bg-white border border-outline-variant/30 shadow-2xl rounded-b-2xl overflow-hidden transition-all duration-300 transform origin-top text-left z-50 ${activeMenu && activeMenu !== 'none' ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible h-0'}`}
            >
              {/* Dynamic Content Based on activeMenu */}
              
              {/* === TODAS LAS CATEGORÍAS MENU === */}
              {activeMenu === 'categories' && (
                <div className="flex animate-in fade-in slide-in-from-top-4 duration-300">
                  <div className="w-1/3 bg-[#F8FAFC] p-8 border-r border-outline-variant/30 whitespace-normal">
                    <h3 className="text-[#F97316] font-black mb-6 uppercase tracking-wider text-sm">Lo más buscado</h3>
                    <Link href="/category/ofertas" className="flex items-center gap-4 mb-4 hover:bg-white p-3 rounded-xl transition-all shadow-sm border border-transparent hover:border-outline-variant/30 group">
                      <div className="w-16 h-16 bg-white rounded-lg p-1 shadow-sm border border-outline-variant/20 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                        <img src="/images/pos_bundle.png" alt="Packs TPV" className="w-full h-full object-contain mix-blend-multiply" />
                      </div>
                      <div>
                        <span className="text-[#0F172A] font-bold text-[15px] block group-hover:text-[#F97316] transition-colors">Packs TPV Completos</span>
                        <span className="text-on-surface-variant text-xs font-medium">Ahorra hasta un 20%</span>
                      </div>
                    </Link>
                    <Link href="/category/reacondicionados" className="flex items-center gap-4 hover:bg-white p-3 rounded-xl transition-all shadow-sm border border-transparent hover:border-outline-variant/30 group">
                      <div className="w-16 h-16 bg-white rounded-lg p-1 shadow-sm border border-outline-variant/20 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                        <img src="/images/terminal_15.png" alt="Reacondicionados" className="w-full h-full object-contain mix-blend-multiply" />
                      </div>
                      <div>
                        <span className="text-[#0F172A] font-bold text-[15px] block group-hover:text-[#F97316] transition-colors">Reacondicionados</span>
                        <span className="text-on-surface-variant text-xs font-medium">Calidad Garantizada</span>
                      </div>
                    </Link>
                  </div>
                  <div className="w-2/3 p-8 grid grid-cols-2 gap-x-8 gap-y-6 whitespace-normal">
                    {/* Items for Todas las Categorías */}
                    <Link href="/category/terminales" className="flex items-start gap-4 hover:bg-[#F8FAFC] p-3 rounded-xl transition-colors group">
                      <div className="w-12 h-12 bg-white border border-outline-variant/30 rounded-xl flex items-center justify-center flex-shrink-0 text-[#0F172A] group-hover:text-[#F97316] shadow-sm">
                        <span className="material-symbols-outlined" translate="no">monitor</span>
                      </div>
                      <div>
                        <span className="text-[#0F172A] font-bold text-[15px] block mb-1 group-hover:text-[#F97316]">Terminales TPV</span>
                        <span className="text-gray-500 text-xs font-medium">Pantallas táctiles, All-in-One y compactos.</span>
                      </div>
                    </Link>
                    <Link href="/category/impresoras" className="flex items-start gap-4 hover:bg-[#F8FAFC] p-3 rounded-xl transition-colors group">
                      <div className="w-12 h-12 bg-white border border-outline-variant/30 rounded-xl flex items-center justify-center flex-shrink-0 text-[#0F172A] group-hover:text-[#F97316] shadow-sm">
                        <span className="material-symbols-outlined" translate="no">print</span>
                      </div>
                      <div>
                        <span className="text-[#0F172A] font-bold text-[15px] block mb-1 group-hover:text-[#F97316]">Impresoras</span>
                        <span className="text-gray-500 text-xs font-medium">Térmicas, matriciales y etiquetas.</span>
                      </div>
                    </Link>
                    <Link href="/category/lectores" className="flex items-start gap-4 hover:bg-[#F8FAFC] p-3 rounded-xl transition-colors group">
                      <div className="w-12 h-12 bg-white border border-outline-variant/30 rounded-xl flex items-center justify-center flex-shrink-0 text-[#0F172A] group-hover:text-[#F97316] shadow-sm">
                        <span className="material-symbols-outlined" translate="no">qr_code_scanner</span>
                      </div>
                      <div>
                        <span className="text-[#0F172A] font-bold text-[15px] block mb-1 group-hover:text-[#F97316]">Lectores Código</span>
                        <span className="text-gray-500 text-xs font-medium">Láser, 1D, 2D e inalámbricos.</span>
                      </div>
                    </Link>
                    <Link href="/category/cajones" className="flex items-start gap-4 hover:bg-[#F8FAFC] p-3 rounded-xl transition-colors group">
                      <div className="w-12 h-12 bg-white border border-outline-variant/30 rounded-xl flex items-center justify-center flex-shrink-0 text-[#0F172A] group-hover:text-[#F97316] shadow-sm">
                        <span className="material-symbols-outlined" translate="no">point_of_sale</span>
                      </div>
                      <div>
                        <span className="text-[#0F172A] font-bold text-[15px] block mb-1 group-hover:text-[#F97316]">Cajones Portamonedas</span>
                        <span className="text-gray-500 text-xs font-medium">Apertura manual y automática.</span>
                      </div>
                    </Link>
                    <Link href="/category/software" className="flex items-start gap-4 hover:bg-[#F8FAFC] p-3 rounded-xl transition-colors group">
                      <div className="w-12 h-12 bg-white border border-outline-variant/30 rounded-xl flex items-center justify-center flex-shrink-0 text-[#0F172A] group-hover:text-[#F97316] shadow-sm">
                        <span className="material-symbols-outlined" translate="no">app_shortcut</span>
                      </div>
                      <div>
                        <span className="text-[#0F172A] font-bold text-[15px] block mb-1 group-hover:text-[#F97316]">Software TPV</span>
                        <span className="text-gray-500 text-xs font-medium">Licencias para Retail y Hostelería.</span>
                      </div>
                    </Link>
                    <Link href="/category/balanzas" className="flex items-start gap-4 hover:bg-[#F8FAFC] p-3 rounded-xl transition-colors group">
                      <div className="w-12 h-12 bg-white border border-outline-variant/30 rounded-xl flex items-center justify-center flex-shrink-0 text-[#0F172A] group-hover:text-[#F97316] shadow-sm">
                        <span className="material-symbols-outlined" translate="no">scale</span>
                      </div>
                      <div>
                        <span className="text-[#0F172A] font-bold text-[15px] block mb-1 group-hover:text-[#F97316]">Balanzas</span>
                        <span className="text-gray-500 text-xs font-medium">Básculas comerciales y precisión.</span>
                      </div>
                    </Link>
                  </div>
                </div>
              )}

              {/* === SISTEMAS TPV === */}
              {activeMenu === 'sistemas' && (
                <div className="flex animate-in fade-in slide-in-from-top-4 duration-300 p-8 gap-8">
                  <div className="w-1/3 group">
                    <Link href="/category/sistemas" className="block overflow-hidden rounded-2xl bg-gray-50 border border-gray-200">
                      <div className="h-48 p-4 flex items-center justify-center bg-white">
                        <img src="/images/pos_bundle.png" alt="Sistemas Completos" className="h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-4 bg-gray-50 border-t border-gray-200 text-center">
                        <h4 className="font-bold text-[#0F172A] group-hover:text-[#F97316] transition-colors">Sistemas Completos</h4>
                        <p className="text-xs text-gray-500 mt-1">Soluciones llave en mano para tu negocio</p>
                      </div>
                    </Link>
                  </div>
                  <div className="w-2/3 grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-black text-[#0F172A] border-b-2 border-[#F97316] pb-2 mb-4 inline-block">Por Sector</h4>
                      <ul className="space-y-3">
                        <li><Link href="/category/hosteleria" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">restaurant</span> TPV Hostelería y Restauración</Link></li>
                        <li><Link href="/category/retail" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">storefront</span> TPV Retail y Tiendas</Link></li>
                        <li><Link href="/category/supermercados" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">shopping_cart</span> TPV Supermercados</Link></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-black text-[#0F172A] border-b-2 border-[#F97316] pb-2 mb-4 inline-block">Destacados</h4>
                      <ul className="space-y-3">
                        <li><Link href="/product/1" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Sistema TPV + Software Incluido</Link></li>
                        <li><Link href="/product/2" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Sistemas Kiosko Auto-pedido</Link></li>
                        <li><Link href="/product/3" className="text-[#F97316] hover:underline font-bold transition-colors">Ver todas las ofertas en Sistemas →</Link></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* === PACKS AHORRO === */}
              {activeMenu === 'packs' && (
                <div className="flex animate-in fade-in slide-in-from-top-4 duration-300 p-8 gap-8">
                  <div className="w-1/3 group">
                    <Link href="/category/packs" className="block overflow-hidden rounded-2xl bg-gray-50 border border-gray-200">
                      <div className="h-48 p-4 flex items-center justify-center bg-white">
                        <img src="/images/pos_bundle.png" alt="Packs Ahorro" className="h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-4 bg-gray-50 border-t border-gray-200 text-center">
                        <h4 className="font-bold text-[#0F172A] group-hover:text-[#F97316] transition-colors">Packs Especiales</h4>
                        <p className="text-xs text-gray-500 mt-1">Ahorra comprando el kit completo</p>
                      </div>
                    </Link>
                  </div>
                  <div className="w-2/3 grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-black text-[#0F172A] border-b-2 border-[#F97316] pb-2 mb-4 inline-block">Tipos de Packs</h4>
                      <ul className="space-y-3">
                        <li><Link href="/category/packs" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Pack Básico (TPV + Impresora)</Link></li>
                        <li><Link href="/category/packs" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Pack Avanzado (+ Cajón y Lector)</Link></li>
                        <li><Link href="/category/packs" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Pack Balanza (TPV + Balanza)</Link></li>
                      </ul>
                    </div>
                    <div>
                      <div className="bg-[#F8FAFC] p-5 rounded-xl border border-gray-200">
                        <span className="bg-[#EF4444] text-[#111827] text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Oferta Limitada</span>
                        <h5 className="font-black text-[#0F172A] text-lg mt-3">Pack TPV Hostelería Pro</h5>
                        <p className="text-sm text-gray-500 mt-2 mb-3">Incluye terminal 15", impresora térmica, cajón automático y licencia anual.</p>
                        <Link href="/product/pack-pro" className="text-[#F97316] font-bold hover:underline">Comprar por 599€ →</Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* === TERMINALES === */}
              {activeMenu === 'terminales' && (
                <div className="flex animate-in fade-in slide-in-from-top-4 duration-300 p-8 gap-8">
                  <div className="w-1/3 group">
                    <Link href="/category/terminales" className="block overflow-hidden rounded-2xl bg-gray-50 border border-gray-200">
                      <div className="h-48 p-4 flex items-center justify-center bg-white relative">
                        <div className="absolute inset-0 bg-[#F97316]/5 blur-2xl rounded-full"></div>
                        <img src="/images/terminal_15.png" alt="Terminales" className="h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 relative z-10" />
                      </div>
                      <div className="p-4 bg-gray-50 border-t border-gray-200 text-center relative z-10">
                        <h4 className="font-bold text-[#0F172A] group-hover:text-[#F97316] transition-colors">Terminales Táctiles</h4>
                        <p className="text-xs text-gray-500 mt-1">El corazón de tu punto de venta</p>
                      </div>
                    </Link>
                  </div>
                  <div className="w-2/3 grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-black text-[#0F172A] border-b-2 border-[#F97316] pb-2 mb-4 inline-block">Formatos</h4>
                      <ul className="space-y-3">
                        <li><Link href="/category/terminales" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Pantalla Táctil 15" / 17"</Link></li>
                        <li><Link href="/category/terminales" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Sistemas All-in-One (Todo en uno)</Link></li>
                        <li><Link href="/category/terminales" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Terminales Compactos / Mini PC</Link></li>
                        <li><Link href="/category/terminales" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Monitores Táctiles Independientes</Link></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-black text-[#0F172A] border-b-2 border-[#F97316] pb-2 mb-4 inline-block">Sistemas Operativos</h4>
                      <ul className="space-y-3">
                        <li><Link href="/category/terminales" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Terminales Windows</Link></li>
                        <li><Link href="/category/terminales" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Terminales Android</Link></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* === SOFTWARE === */}
              {activeMenu === 'software' && (
                <div className="flex animate-in fade-in slide-in-from-top-4 duration-300 p-8 gap-8">
                  <div className="w-1/3 group">
                    <Link href="/category/software" className="block overflow-hidden rounded-2xl bg-gray-50 border border-gray-200">
                      <div className="h-48 p-4 flex items-center justify-center bg-white">
                        <img src="/images/pos_software.png" alt="Software TPV" className="h-[80%] object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 drop-shadow-md" />
                      </div>
                      <div className="p-4 bg-gray-50 border-t border-gray-200 text-center">
                        <h4 className="font-bold text-[#0F172A] group-hover:text-[#F97316] transition-colors">Software Profesional</h4>
                        <p className="text-xs text-gray-500 mt-1">Controla ventas, stock y facturación</p>
                      </div>
                    </Link>
                  </div>
                  <div className="w-2/3 grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-black text-[#0F172A] border-b-2 border-[#F97316] pb-2 mb-4 inline-block">Por Industria</h4>
                      <ul className="space-y-3">
                        <li><Link href="/category/software" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">restaurant_menu</span> Hostelería y Restauración</Link></li>
                        <li><Link href="/category/software" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">shopping_bag</span> Comercio y Retail</Link></li>
                        <li><Link href="/category/software" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">content_cut</span> Peluquerías y Estética</Link></li>
                        <li><Link href="/category/software" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">local_shipping</span> Almacén y Logística</Link></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-black text-[#0F172A] border-b-2 border-[#F97316] pb-2 mb-4 inline-block">Complementos</h4>
                      <ul className="space-y-3">
                        <li><Link href="/category/software" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Módulo Comanderas</Link></li>
                        <li><Link href="/category/software" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Integración ERP / Contabilidad</Link></li>
                        <li><Link href="/category/software" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Soporte y Mantenimiento Anual</Link></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* === IMPRESORAS === */}
              {activeMenu === 'impresoras' && (
                <div className="flex animate-in fade-in slide-in-from-top-4 duration-300 p-8 gap-8">
                  <div className="w-1/3 group">
                    <Link href="/category/impresoras" className="block overflow-hidden rounded-2xl bg-gray-50 border border-gray-200">
                      <div className="h-48 p-4 flex items-center justify-center bg-white">
                        <img src="/images/thermal_printer.png" alt="Impresoras" className="h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-4 bg-gray-50 border-t border-gray-200 text-center">
                        <h4 className="font-bold text-[#0F172A] group-hover:text-[#F97316] transition-colors">Impresoras Térmicas</h4>
                        <p className="text-xs text-gray-500 mt-1">Alta velocidad para tickets y comandas</p>
                      </div>
                    </Link>
                  </div>
                  <div className="w-2/3 grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-black text-[#0F172A] border-b-2 border-[#F97316] pb-2 mb-4 inline-block">Tecnología de Impresión</h4>
                      <ul className="space-y-3">
                        <li><Link href="/category/impresoras" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Térmicas de Tickets (80mm / 58mm)</Link></li>
                        <li><Link href="/category/impresoras" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Impresoras de Etiquetas y Códigos</Link></li>
                        <li><Link href="/category/impresoras" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Matriciales (Para cocinas)</Link></li>
                        <li><Link href="/category/impresoras" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors">Impresoras Portátiles Bluetooth</Link></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-black text-[#0F172A] border-b-2 border-[#F97316] pb-2 mb-4 inline-block">Consumibles</h4>
                      <ul className="space-y-3">
                        <li><Link href="/category/consumibles" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">receipt_long</span> Rollos de Papel Térmico</Link></li>
                        <li><Link href="/category/consumibles" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">sell</span> Etiquetas Adhesivas</Link></li>
                        <li><Link href="/category/consumibles" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">ink_pen</span> Cintas Matriciales (Ribbons)</Link></li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* === MÁS PRODUCTOS === */}
              {activeMenu === 'mas' && (
                <div className="flex animate-in fade-in slide-in-from-top-4 duration-300 p-8 gap-8">
                  <div className="w-1/3 group">
                    <Link href="/category/lectores" className="block overflow-hidden rounded-2xl bg-gray-50 border border-gray-200">
                      <div className="h-48 p-4 flex items-center justify-center bg-white">
                        <img src="/images/barcode_scanner.png" alt="Accesorios" className="h-[90%] object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-4 bg-gray-50 border-t border-gray-200 text-center">
                        <h4 className="font-bold text-[#0F172A] group-hover:text-[#F97316] transition-colors">Lectores de Códigos</h4>
                        <p className="text-xs text-gray-500 mt-1">Escáneres 1D, 2D e inalámbricos</p>
                      </div>
                    </Link>
                  </div>
                  <div className="w-2/3 grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-black text-[#0F172A] border-b-2 border-[#F97316] pb-2 mb-4 inline-block">Periféricos</h4>
                      <ul className="space-y-3">
                        <li><Link href="/category/lectores" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">qr_code_scanner</span> Lectores de Código de Barras</Link></li>
                        <li><Link href="/category/cajones" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">point_of_sale</span> Cajones Portamonedas</Link></li>
                        <li><Link href="/category/balanzas" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">scale</span> Balanzas y Básculas</Link></li>
                        <li><Link href="/category/pda" className="text-gray-600 hover:text-[#F97316] font-medium transition-colors flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">phone_iphone</span> PDAs y Comanderas</Link></li>
                      </ul>
                    </div>
                    <div>
                      <div className="group">
                        <Link href="/category/cajones" className="block overflow-hidden rounded-2xl bg-gray-50 border border-gray-200">
                          <div className="h-28 p-2 flex items-center justify-center bg-white">
                            <img src="/images/cash_drawer.png" alt="Cajones" className="h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
                          </div>
                          <div className="p-3 bg-gray-50 border-t border-gray-200 text-center">
                            <h4 className="font-bold text-[13px] text-[#0F172A] group-hover:text-[#F97316] transition-colors">Cajones Inteligentes</h4>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-[#0F172A]/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="relative w-4/5 max-w-[320px] bg-white h-full shadow-xl flex flex-col animate-in slide-in-from-left duration-300">
            <div className="flex justify-between items-center p-4 border-b border-outline-variant/30">
              <span className="text-[18px] font-extrabold text-[#0F172A]">Menú</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-[#0F172A] hover:text-[#0EA5E9] transition-colors">
                <span className="material-symbols-outlined" translate="no">close</span>
              </button>
            </div>
            <div className="flex-grow overflow-y-auto py-4">
              <Link href="/category/terminales" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-3 text-[16px] text-[#0F172A] font-bold uppercase hover:bg-surface-container-low transition-colors">Terminales TPV</Link>
              <Link href="/category/impresoras" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-3 text-[16px] text-[#0F172A] font-bold uppercase hover:bg-surface-container-low transition-colors">Impresoras</Link>
              <Link href="/category/lectores" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-3 text-[16px] text-[#0F172A] font-bold uppercase hover:bg-surface-container-low transition-colors">Lectores</Link>
              <Link href="/category/cajones" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-3 text-[16px] text-[#0F172A] font-bold uppercase hover:bg-surface-container-low transition-colors">Cajones</Link>
              <Link href="/category/software" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-3 text-[16px] text-[#0F172A] font-bold uppercase hover:bg-surface-container-low transition-colors">Software</Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
