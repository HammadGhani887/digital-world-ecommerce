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
      <div className="bg-[#0F172A] text-white text-xs py-2 overflow-hidden flex items-center">
        <div className="w-full whitespace-nowrap animate-marquee flex space-x-12">
          <span className="flex items-center"><span className="text-[14px] mr-1 text-[#F59E0B]">•</span> Envío gratuito 24/72h</span>
          <span className="flex items-center"><span className="text-[14px] mr-1 text-[#F59E0B]">•</span> 2 años de garantía</span>
          <span className="flex items-center"><span className="text-[14px] mr-1 text-[#F59E0B]">•</span> Especialistas en reacondicionados - Barcelona</span>
          <span className="flex items-center"><span className="text-[14px] mr-1 text-[#F59E0B]">•</span> +1,400 pedidos entregados con éxito</span>
          {/* Duplicate for smooth infinite scroll illusion on wide screens */}
          <span className="flex items-center"><span className="text-[14px] mr-1 text-[#F59E0B]">•</span> Envío gratuito 24/72h</span>
          <span className="flex items-center"><span className="text-[14px] mr-1 text-[#F59E0B]">•</span> 2 años de garantía</span>
        </div>
      </div>

      <header className="bg-white/90 backdrop-blur-md sticky top-0 z-40 shadow-sm flex flex-col transition-colors duration-300">
        {/* Top Tier: Logo, Search, Actions */}
        <div className="container mx-auto px-4 lg:px-8 py-5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-4 max-w-[1280px]">
          
          {/* Logo */}
          <Link className="flex items-center gap-3 flex-shrink-0" href="/">
            {/* DW Icon */}
            <div className="flex items-center font-black text-[38px] md:text-[42px] leading-none">
              <span className="text-[#0F172A]">D</span>
              <span className="text-[#0EA5E9]">W</span>
            </div>
            {/* Text Logo */}
            <div className="flex flex-col justify-center mt-1">
              <div className="text-[20px] md:text-[24px] font-black tracking-tight leading-none flex items-center gap-1.5">
                <span className="text-[#0F172A]">DIGITAL</span>
                <span className="text-[#0EA5E9]">WORLD</span>
              </div>
              <div className="text-[8px] md:text-[10px] tracking-[0.25em] text-on-surface-variant font-bold mt-1 uppercase">
                Soluciones TPV
              </div>
            </div>
          </Link>

          {/* Large Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-3xl mx-8 relative" ref={searchRef}>
            <div className="flex flex-1 items-center border border-outline-variant/30 bg-white rounded-xl overflow-hidden shadow-sm focus-within:border-[#0EA5E9] focus-within:ring-2 focus-within:ring-[#0EA5E9]/20 transition-all z-50">
              <input 
                type="text" 
                placeholder="Buscar aquí en toda la tienda..." 
                className="flex-1 px-5 py-3 outline-none text-sm text-[#0F172A] bg-transparent font-medium placeholder:font-normal"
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
                <button onClick={() => {setSearchQuery(""); setIsSearchOpen(false)}} className="text-on-surface-variant hover:text-[#0F172A] px-2 flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined text-[20px]" translate="no">close</span>
                </button>
              )}
              <button className="bg-[#0EA5E9] text-white px-6 py-3 hover:bg-[#0284C7] transition-colors flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" translate="no">search</span>
              </button>
            </div>
            
            {/* Autocomplete Dropdown */}
            {isSearchOpen && (
              <div className="absolute top-full left-0 right-0 mt-3 bg-white rounded-2xl shadow-xl border border-outline-variant/20 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-2">
                  <div className="px-4 py-3 text-[11px] font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/10 mb-2">Productos Sugeridos</div>
                  
                  {/* Mock Result 1 */}
                  <Link href="/producto/pack-tpv-completo" onClick={() => setIsSearchOpen(false)} className="flex items-center gap-4 p-3 hover:bg-[#F8FAFC] rounded-xl transition-colors group">
                    <div className="w-14 h-14 bg-white border border-outline-variant/20 rounded-lg flex items-center justify-center p-1 shadow-sm">
                      <img src="/images/pos_bundle.png" alt="Pack TPV" className="w-full h-full object-contain mix-blend-multiply" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-[#0F172A] group-hover:text-[#0EA5E9] transition-colors">Pack TPV Completo 15" Táctil + Impresora + Cajón</h4>
                      <div className="text-[11px] font-medium text-on-surface-variant mt-0.5">En Categoría: Packs TPV</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-black text-[#0F172A]">399,00€</div>
                    </div>
                  </Link>

                  {/* Mock Result 2 */}
                  <Link href="/producto/lector-codigos-inalambrico" onClick={() => setIsSearchOpen(false)} className="flex items-center gap-4 p-3 hover:bg-[#F8FAFC] rounded-xl transition-colors group mt-1">
                    <div className="w-14 h-14 bg-white border border-outline-variant/20 rounded-lg flex items-center justify-center p-1 shadow-sm">
                      <img src="/images/barcode_scanner.png" alt="Lector" className="w-full h-full object-contain mix-blend-multiply" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-[#0F172A] group-hover:text-[#0EA5E9] transition-colors">Lector de Códigos de Barras Inalámbrico 2D</h4>
                      <div className="text-[11px] font-medium text-on-surface-variant mt-0.5">En Categoría: Lectores</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-black text-[#0F172A]">119,00€</div>
                    </div>
                  </Link>
                  
                  {/* Mock Result 3 */}
                  <Link href="/producto/software-tpv-hosteleria" onClick={() => setIsSearchOpen(false)} className="flex items-center gap-4 p-3 hover:bg-[#F8FAFC] rounded-xl transition-colors group mt-1">
                    <div className="w-14 h-14 bg-white border border-outline-variant/20 rounded-lg flex items-center justify-center p-1 shadow-sm">
                      <img src="/images/pos_software_pro.png" alt="Software" className="w-full h-full object-contain mix-blend-multiply" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-[#0F172A] group-hover:text-[#0EA5E9] transition-colors">Licencia Software TPV Hostelería Pro | Pago Único</h4>
                      <div className="text-[11px] font-medium text-on-surface-variant mt-0.5">En Categoría: Software</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-black text-[#0F172A]">299,00€</div>
                    </div>
                  </Link>
                </div>
                
                <div className="bg-[#F8FAFC] p-4 text-center border-t border-outline-variant/20">
                  <Link href={`/buscar?q=${searchQuery}`} onClick={() => setIsSearchOpen(false)} className="text-sm font-bold text-[#0EA5E9] hover:text-[#0F172A] transition-colors flex items-center justify-center gap-1">
                    Ver todos los resultados para "{searchQuery}" <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-6 xl:space-x-8 text-[#0F172A] flex-shrink-0">
            {/* Phone */}
            <div className="hidden xl:flex items-center">
              <span className="material-symbols-outlined text-[36px] text-[#0EA5E9] mr-3" translate="no">call</span>
              <div className="flex flex-col">
                <span className="text-[#0F172A] font-black leading-none text-xl whitespace-nowrap">910 12 11 41</span>
                <span className="text-[11px] text-on-surface-variant whitespace-nowrap mt-1">L-V: 9:00 - 18:30h</span>
              </div>
            </div>
            
            {/* My Account */}
            <div className="hidden lg:flex items-center gap-3 relative border-l border-outline-variant/30 pl-6 xl:pl-8" ref={dropdownRef}>
              <span className="material-symbols-outlined text-[32px] text-[#0EA5E9]" translate="no">person</span>
              <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="hover:text-[#0EA5E9] transition-colors flex flex-col text-left">
                <span className="text-[12px] font-black leading-tight whitespace-nowrap">MI</span>
                <span className="text-[12px] font-black leading-tight whitespace-nowrap">CUENTA</span>
              </button>
              {isProfileOpen && (
                <div className="absolute right-0 top-full mt-4 w-48 bg-white rounded-lg border border-outline-variant/50 shadow-lg py-2 z-50">
                  <Link className="flex items-center gap-3 px-4 py-2 text-sm text-[#0F172A] font-bold hover:bg-[#F8FAFC] transition-colors whitespace-nowrap" href="/mi-cuenta">Mi Cuenta</Link>
                  <Link className="flex items-center gap-3 px-4 py-2 text-sm text-[#0F172A] font-bold hover:bg-[#F8FAFC] transition-colors whitespace-nowrap" href="/mi-cuenta/pedidos">Mis Pedidos</Link>
                </div>
              )}
            </div>

            {/* Cart */}
            <Link href="/carrito" className="hover:border-[#0EA5E9] transition-colors relative flex items-center gap-3 border border-outline-variant/50 rounded pl-3 pr-4 py-2 lg:ml-2">
              <span className="material-symbols-outlined text-[28px] text-[#0EA5E9]" translate="no">shopping_cart</span>
              <span className="text-[14px] font-black whitespace-nowrap">CARRITO</span>
              <span className="absolute -top-2 -right-2 bg-[#F59E0B] text-white text-[11px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-md">
                {cartCount}
              </span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden text-[#0F172A] hover:text-[#0EA5E9] transition-colors flex items-center">
              <span className="material-symbols-outlined text-[32px]" translate="no">menu</span>
            </button>
          </div>
        </div>

        {/* Bottom Tier: Navigation Row */}
        <div className="hidden lg:block border-t border-outline-variant/30 bg-white/50 w-full">
          <div className="container mx-auto px-4 lg:px-8 max-w-[1280px]">
            <nav className="flex items-center justify-between text-[14px] font-bold text-[#0F172A] w-full">
              
              {/* Mega Menu Trigger */}
              <div 
                className="relative py-4 group cursor-pointer whitespace-nowrap flex-1 text-center border-r border-outline-variant/20 pr-4"
                onMouseEnter={() => setActiveMenu('productos')}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <span className="flex items-center justify-center text-[#0F172A] hover:text-[#0EA5E9] transition-colors">
                  <span className="hidden xl:inline">Todos los productos</span>
                  <span className="xl:hidden">Catálogo</span>
                  <span className="material-symbols-outlined text-[18px] ml-1 transition-transform group-hover:rotate-180" translate="no">keyboard_arrow_down</span>
                </span>

                {/* Mega Menu Dropdown */}
                <div 
                  className={`absolute top-full left-0 w-[800px] bg-white border border-outline-variant/30 shadow-2xl rounded-b-2xl rounded-tr-2xl overflow-hidden transition-all duration-300 transform origin-top text-left ${activeMenu === 'productos' ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}
                >
                  <div className="flex">
                    {/* Left Column (Highlight) */}
                    <div className="w-1/3 bg-[#F8FAFC] p-6 border-r border-outline-variant/30 whitespace-normal">
                      <h3 className="text-[#F59E0B] font-bold mb-4 uppercase tracking-wider text-xs">Lo más buscado</h3>
                      <Link href="/category/ofertas" className="block mb-4 hover:opacity-80 transition-opacity">
                        <div className="h-24 bg-white rounded-lg p-2 mb-2 shadow-sm border border-outline-variant/20 flex items-center justify-center">
                          <img src="/images/pos_bundle.png" alt="Packs TPV" className="h-full object-contain mix-blend-multiply" />
                        </div>
                        <span className="text-[#0F172A] font-bold text-sm block">Packs TPV Completos</span>
                        <span className="text-on-surface-variant text-xs font-normal">Ahorra hasta un 20%</span>
                      </Link>
                      <Link href="/category/reacondicionados" className="block hover:opacity-80 transition-opacity">
                        <div className="h-24 bg-white rounded-lg p-2 mb-2 shadow-sm border border-outline-variant/20 flex items-center justify-center">
                          <img src="/images/terminal_15.png" alt="Reacondicionados" className="h-full object-contain mix-blend-multiply" />
                        </div>
                        <span className="text-[#0F172A] font-bold text-sm block">Reacondicionados</span>
                        <span className="text-on-surface-variant text-xs font-normal">Calidad Garantizada</span>
                      </Link>
                    </div>

                    {/* Right Column (Categories Grid) */}
                    <div className="w-2/3 p-6 grid grid-cols-2 gap-6 whitespace-normal">
                      <Link href="/category/terminales" className="flex items-start gap-3 hover:bg-surface-container-low p-2 rounded-lg transition-colors">
                        <div className="w-12 h-12 bg-[#E6EEF5] rounded flex items-center justify-center flex-shrink-0 text-[#0EA5E9]">
                          <span className="material-symbols-outlined" translate="no">monitor</span>
                        </div>
                        <div>
                          <span className="text-[#0F172A] font-bold text-sm block mb-1">Terminales TPV</span>
                          <span className="text-on-surface-variant text-xs font-normal">Pantallas táctiles, All-in-One y compactos.</span>
                        </div>
                      </Link>
                      
                      <Link href="/category/impresoras" className="flex items-start gap-3 hover:bg-surface-container-low p-2 rounded-lg transition-colors">
                        <div className="w-12 h-12 bg-[#E6EEF5] rounded flex items-center justify-center flex-shrink-0 text-[#0EA5E9]">
                          <span className="material-symbols-outlined" translate="no">print</span>
                        </div>
                        <div>
                          <span className="text-[#0F172A] font-bold text-sm block mb-1">Impresoras</span>
                          <span className="text-on-surface-variant text-xs font-normal">Térmicas, matriciales y para etiquetas.</span>
                        </div>
                      </Link>
                      
                      <Link href="/category/lectores" className="flex items-start gap-3 hover:bg-surface-container-low p-2 rounded-lg transition-colors">
                        <div className="w-12 h-12 bg-[#E6EEF5] rounded flex items-center justify-center flex-shrink-0 text-[#0EA5E9]">
                          <span className="material-symbols-outlined" translate="no">qr_code_scanner</span>
                        </div>
                        <div>
                          <span className="text-[#0F172A] font-bold text-sm block mb-1">Lectores de Código</span>
                          <span className="text-on-surface-variant text-xs font-normal">Láser, 1D, 2D e inalámbricos.</span>
                        </div>
                      </Link>

                      <Link href="/category/cajones" className="flex items-start gap-3 hover:bg-surface-container-low p-2 rounded-lg transition-colors">
                        <div className="w-12 h-12 bg-[#E6EEF5] rounded flex items-center justify-center flex-shrink-0 text-[#0EA5E9]">
                          <span className="material-symbols-outlined" translate="no">point_of_sale</span>
                        </div>
                        <div>
                          <span className="text-[#0F172A] font-bold text-sm block mb-1">Cajones Portamonedas</span>
                          <span className="text-on-surface-variant text-xs font-normal">Metálicos, apertura manual y automática.</span>
                        </div>
                      </Link>

                      <Link href="/category/software" className="flex items-start gap-3 hover:bg-surface-container-low p-2 rounded-lg transition-colors">
                        <div className="w-12 h-12 bg-[#E6EEF5] rounded flex items-center justify-center flex-shrink-0 text-[#0EA5E9]">
                          <span className="material-symbols-outlined" translate="no">app_shortcut</span>
                        </div>
                        <div>
                          <span className="text-[#0F172A] font-bold text-sm block mb-1">Software TPV</span>
                          <span className="text-on-surface-variant text-xs font-normal">Licencias para Retail y Hostelería.</span>
                        </div>
                      </Link>
                      
                      <Link href="/category/balanzas" className="flex items-start gap-3 hover:bg-surface-container-low p-2 rounded-lg transition-colors">
                        <div className="w-12 h-12 bg-[#E6EEF5] rounded flex items-center justify-center flex-shrink-0 text-[#0EA5E9]">
                          <span className="material-symbols-outlined" translate="no">scale</span>
                        </div>
                        <div>
                          <span className="text-[#0F172A] font-bold text-sm block mb-1">Balanzas</span>
                          <span className="text-on-surface-variant text-xs font-normal">Básculas comerciales y precisión.</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <Link className="hover:text-[#0EA5E9] transition-colors flex items-center whitespace-nowrap flex-1 justify-center border-r border-outline-variant/20 px-4" href="/category/sistemas">Sistemas TPV</Link>
              <Link className="hover:text-[#0EA5E9] transition-colors flex items-center whitespace-nowrap flex-1 justify-center border-r border-outline-variant/20 px-4 relative" href="/category/packs">
                Packs Ahorro 
                <span className="absolute -top-3 right-4 bg-[#F59E0B] text-white text-[9px] px-1.5 py-0.5 rounded shadow-sm">NUEVO</span>
              </Link>
              <Link className="hover:text-[#0EA5E9] transition-colors flex items-center whitespace-nowrap flex-1 justify-center border-r border-outline-variant/20 px-4" href="/category/terminales">Terminales</Link>
              <Link className="hover:text-[#0EA5E9] transition-colors flex items-center whitespace-nowrap flex-1 justify-center border-r border-outline-variant/20 px-4" href="/category/software">Software TPV</Link>
              <Link className="hover:text-[#0EA5E9] transition-colors flex items-center whitespace-nowrap flex-1 justify-center border-r border-outline-variant/20 px-4" href="/category/impresoras">Impresoras</Link>
              <Link className="hover:text-[#0EA5E9] transition-colors flex items-center whitespace-nowrap flex-1 justify-center px-4" href="/category/mas">Más productos <span className="material-symbols-outlined text-[18px] ml-1" translate="no">keyboard_arrow_down</span></Link>
            </nav>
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
