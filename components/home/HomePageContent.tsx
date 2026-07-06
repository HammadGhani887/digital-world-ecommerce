"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useRef } from "react";
import HeroSlider from "@/components/home/HeroSlider";

export default function HomePageContent({ dict }: { dict: any }) {
  const router = useRouter();
  const latestRef = useRef<HTMLDivElement>(null);
  const bestSellersRef = useRef<HTMLDivElement>(null);
  const categoryRef = useRef<HTMLDivElement>(null);

  const scroll = (ref: React.RefObject<HTMLDivElement | null>, amount: number) => {
    if (ref.current) {
      ref.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  return (
    <main className="flex-grow w-full bg-[#F8FAFC]">
      
      {/* Hero Section */}
      <div className="container mx-auto px-4 lg:px-8 py-6 max-w-[1280px]">
        <HeroSlider />
      </div>

      {/* Category Icons Strip (Premium Scrollable) */}
      <div className="container mx-auto px-4 lg:px-8 py-4 max-w-[1280px]">
        <div className="relative group bg-white rounded-2xl shadow-sm border border-outline-variant/30 px-2 py-2">
          <button onClick={() => scroll(categoryRef, -300)} className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-outline-variant/30 shadow-md rounded-full text-[#0F172A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="material-symbols-outlined" translate="no">chevron_left</span>
          </button>
          
          <button onClick={() => scroll(categoryRef, 300)} className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-outline-variant/30 shadow-md rounded-full text-[#0F172A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="material-symbols-outlined" translate="no">chevron_right</span>
          </button>

          <div ref={categoryRef} className="flex overflow-x-auto items-center hide-scrollbar snap-x snap-mandatory">
            
            <Link href="/category/packs" className="flex flex-col items-center justify-center gap-3 group min-w-[130px] snap-start hover:bg-[#F8FAFC] transition-colors rounded-xl py-4">
              <span className="material-symbols-outlined text-[36px] font-light text-[#F97316] group-hover:-translate-y-1 transition-transform" translate="no">point_of_sale</span>
              <span className="text-sm font-bold text-[#0F172A]">Packs TPV</span>
            </Link>
            <div className="w-px h-16 bg-outline-variant/30 flex-shrink-0"></div>
            
            <Link href="/category/terminales" className="flex flex-col items-center justify-center gap-3 group min-w-[130px] snap-start hover:bg-[#F8FAFC] transition-colors rounded-xl py-4">
              <span className="material-symbols-outlined text-[36px] font-light text-[#F97316] group-hover:-translate-y-1 transition-transform" translate="no">monitor</span>
              <span className="text-sm font-bold text-[#0F172A]">Terminales</span>
            </Link>
            <div className="w-px h-16 bg-outline-variant/30 flex-shrink-0"></div>
            
            <Link href="/category/lectores" className="flex flex-col items-center justify-center gap-3 group min-w-[130px] snap-start hover:bg-[#F8FAFC] transition-colors rounded-xl py-4">
              <span className="material-symbols-outlined text-[36px] font-light text-[#F97316] group-hover:-translate-y-1 transition-transform" translate="no">qr_code_scanner</span>
              <span className="text-sm font-bold text-[#0F172A]">Lectores</span>
            </Link>
            <div className="w-px h-16 bg-outline-variant/30 flex-shrink-0"></div>

            <Link href="/category/software" className="flex flex-col items-center justify-center gap-3 group min-w-[130px] snap-start hover:bg-[#F8FAFC] transition-colors rounded-xl py-4">
              <span className="material-symbols-outlined text-[36px] font-light text-[#F97316] group-hover:-translate-y-1 transition-transform" translate="no">app_shortcut</span>
              <span className="text-sm font-bold text-[#0F172A]">Software TPV</span>
            </Link>
            <div className="w-px h-16 bg-outline-variant/30 flex-shrink-0"></div>

            <Link href="/category/balanzas" className="flex flex-col items-center justify-center gap-3 group min-w-[130px] snap-start hover:bg-[#F8FAFC] transition-colors rounded-xl py-4">
              <span className="material-symbols-outlined text-[36px] font-light text-[#F97316] group-hover:-translate-y-1 transition-transform" translate="no">scale</span>
              <span className="text-sm font-bold text-[#0F172A]">Balanzas</span>
            </Link>
            <div className="w-px h-16 bg-outline-variant/30 flex-shrink-0"></div>

            <Link href="/category/cajones" className="flex flex-col items-center justify-center gap-3 group min-w-[130px] snap-start hover:bg-[#F8FAFC] transition-colors rounded-xl py-4">
              <span className="material-symbols-outlined text-[36px] font-light text-[#F97316] group-hover:-translate-y-1 transition-transform" translate="no">payments</span>
              <span className="text-sm font-bold text-[#0F172A]">Cajones</span>
            </Link>
            <div className="w-px h-16 bg-outline-variant/30 flex-shrink-0"></div>

            <Link href="/category/impresoras" className="flex flex-col items-center justify-center gap-3 group min-w-[130px] snap-start hover:bg-[#F8FAFC] transition-colors rounded-xl py-4">
              <span className="material-symbols-outlined text-[36px] font-light text-[#F97316] group-hover:-translate-y-1 transition-transform" translate="no">print</span>
              <span className="text-sm font-bold text-[#0F172A]">Impresoras</span>
            </Link>
            <div className="w-px h-16 bg-outline-variant/30 flex-shrink-0"></div>

            <Link href="/category/kioscos" className="flex flex-col items-center justify-center gap-3 group min-w-[130px] snap-start hover:bg-[#F8FAFC] transition-colors rounded-xl py-4">
              <span className="material-symbols-outlined text-[36px] font-light text-[#F97316] group-hover:-translate-y-1 transition-transform" translate="no">touch_app</span>
              <span className="text-sm font-bold text-[#0F172A]">Kioscos</span>
            </Link>
            <div className="w-px h-16 bg-outline-variant/30 flex-shrink-0"></div>

            <Link href="/category/consumibles" className="flex flex-col items-center justify-center gap-3 group min-w-[130px] snap-start hover:bg-[#F8FAFC] transition-colors rounded-xl py-4">
              <span className="material-symbols-outlined text-[36px] font-light text-[#F97316] group-hover:-translate-y-1 transition-transform" translate="no">receipt_long</span>
              <span className="text-sm font-bold text-[#0F172A]">Consumibles</span>
            </Link>
            <div className="w-px h-16 bg-outline-variant/30 flex-shrink-0"></div>

            <Link href="/category/accesorios" className="flex flex-col items-center justify-center gap-3 group min-w-[130px] snap-start hover:bg-[#F8FAFC] transition-colors rounded-xl py-4">
              <span className="material-symbols-outlined text-[36px] font-light text-[#F97316] group-hover:-translate-y-1 transition-transform" translate="no">cable</span>
              <span className="text-sm font-bold text-[#0F172A]">Accesorios</span>
            </Link>

          </div>
        </div>
      </div>



      {/* LatestNews Section */}
      <section className="container mx-auto px-4 lg:px-8 py-12 max-w-[1280px]">
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <p className="text-sm text-[#334155] mb-2">Las últimas novedades en terminales, recién llegados para ti.</p>
            <h2 className="text-2xl font-bold text-[#0F172A] uppercase tracking-wide">LO ÚLTIMO EN TPV</h2>
          </div>
          <Link className="text-sm font-bold text-[#0F172A] hover:text-[#0EA5E9] flex items-center bg-white border border-outline-variant/30 py-2 px-4 rounded-full transition-colors shadow-sm" href="/category/novedades">
            Ver todas las ofertas <span className="material-symbols-outlined ml-1 text-[16px]" translate="no">chevron_right</span>
          </Link>
        </div>

        {/* Product Carousel */}
        <div className="relative group">
          <button onClick={() => scroll(latestRef, -300)} className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-outline-variant/30 shadow-md rounded-full text-[#0F172A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="material-symbols-outlined" translate="no">chevron_left</span>
          </button>
          
          <button onClick={() => scroll(latestRef, 300)} className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-outline-variant/30 shadow-md rounded-full text-[#0F172A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="material-symbols-outlined" translate="no">chevron_right</span>
          </button>

          <div ref={latestRef} className="flex overflow-x-auto space-x-6 pb-4 hide-scrollbar snap-x snap-mandatory">
            
            {/* Product Card 1 */}
            <div className="min-w-[280px] w-[280px] snap-start bg-white rounded-2xl p-4 relative flex flex-col border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer">
              <span className="absolute top-4 left-4 bg-[#F97316] text-[#111827] text-[10px] font-bold px-2 py-1 rounded z-10">Más vendido</span>
              <div className="h-48 w-full mb-4 bg-white rounded-xl flex items-center justify-center p-4">
                <img alt="Pack TPV Completo" className="object-contain h-full w-full mix-blend-multiply" src="/images/pos_bundle.png"/>
              </div>
              <div className="flex-grow flex flex-col justify-between text-center">
                <h3 className="text-sm font-bold text-[#0F172A] mb-2 line-clamp-2 group-hover:text-[#F97316] transition-colors">Pack TPV Completo 15" Táctil + Impresora + Cajón</h3>
                <div>
                  <div className="flex justify-center items-center space-x-2 mb-1">
                    <span className="text-[#0F172A] font-black text-[22px]">399,00€</span>
                    <span className="text-on-surface-variant line-through text-xs">599,00€</span>
                  </div>
                  <div className="text-xs text-[#F59E0B] flex items-center justify-center">
                    <span>5.0</span> <span className="material-symbols-outlined text-[12px] ml-1" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  </div>
                </div>
                <button className="w-full bg-[#F97316] text-[#111827] font-bold py-2.5 rounded-lg mt-4 hover:bg-[#EA580C] hover:shadow-[0_0_15px_rgba(34,197,94,0.6)] transition-all duration-300">Shop Now</button>
              </div>
            </div>

            {/* Product Card 2 (Exhausted) */}
            <div className="min-w-[280px] w-[280px] snap-start bg-white rounded-2xl p-4 relative flex flex-col border border-outline-variant/30 opacity-75">
              <span className="absolute top-4 left-4 bg-gray-300 text-gray-700 text-[10px] font-bold px-2 py-1 rounded z-10">Agotado</span>
              <div className="h-48 w-full mb-4 bg-white rounded-xl flex items-center justify-center p-4 relative">
                <img alt="TPV Compacto" className="object-contain h-full w-full grayscale mix-blend-multiply" src="/images/compact_pos.png"/>
              </div>
              <div className="flex-grow flex flex-col justify-between text-center">
                <h3 className="text-sm font-bold text-[#0F172A] mb-2 line-clamp-2 group-hover:text-[#F97316] transition-colors">TPV Compacto All-in-One 11" | Intel J1900 | 4GB RAM | 64GB SSD</h3>
                <div>
                  <div className="flex justify-center items-center space-x-2 mb-1">
                    <span className="text-[#0F172A] font-black text-[22px]">249,00€</span>
                    <span className="text-on-surface-variant line-through text-xs">349,00€</span>
                  </div>
                </div>
                <button className="w-full bg-[#F97316] text-[#111827] font-bold py-2.5 rounded-lg mt-4 hover:bg-[#EA580C] hover:shadow-[0_0_15px_rgba(34,197,94,0.6)] transition-all duration-300">Shop Now</button>
              </div>
            </div>

            {/* Product Card 3 */}
            <div className="min-w-[280px] w-[280px] snap-start bg-white rounded-2xl p-4 relative flex flex-col border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer">
              <div className="absolute top-4 left-4 flex flex-col gap-1 z-10">
                <span className="bg-[#EF4444] text-[#111827] text-[10px] font-bold px-2 py-1 rounded inline-block w-fit">Ahorra 40,00€</span>
              </div>
              <div className="h-48 w-full mb-4 bg-white rounded-xl flex items-center justify-center p-4">
                <img alt="Impresora Térmica Epson" className="object-contain h-full w-full mix-blend-multiply" src="/images/thermal_printer.png"/>
              </div>
              <div className="flex-grow flex flex-col justify-between text-center">
                <h3 className="text-sm font-bold text-[#0F172A] mb-2 line-clamp-2 group-hover:text-[#F97316] transition-colors">Impresora Térmica de Tickets 80mm | Corte Automático | USB + Ethernet</h3>
                <div>
                  <div className="flex justify-center items-center space-x-2 mb-1">
                    <span className="text-[#0F172A] font-black text-[22px]">89,00€</span>
                    <span className="text-on-surface-variant line-through text-xs">129,00€</span>
                  </div>
                </div>
                <button className="w-full bg-[#F97316] text-[#111827] font-bold py-2.5 rounded-lg mt-4 hover:bg-[#EA580C] hover:shadow-[0_0_15px_rgba(34,197,94,0.6)] transition-all duration-300">Shop Now</button>
              </div>
            </div>

            {/* Product Card 4 */}
            <div className="min-w-[280px] w-[280px] snap-start bg-white rounded-2xl p-4 relative flex flex-col border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer">
              <span className="absolute top-4 left-4 bg-[#F97316] text-[#111827] text-[10px] font-bold px-2 py-1 rounded z-10">Nuevo</span>
              <div className="h-48 w-full mb-4 bg-white rounded-xl flex items-center justify-center p-4">
                <img alt="Lector de Códigos Zebra" className="object-contain h-full w-full mix-blend-multiply" src="/images/barcode_scanner.png"/>
              </div>
              <div className="flex-grow flex flex-col justify-between text-center">
                <h3 className="text-sm font-bold text-[#0F172A] mb-2 line-clamp-2 group-hover:text-[#F97316] transition-colors">Lector de Códigos de Barras Inalámbrico 2D con Base de Carga</h3>
                <div>
                  <div className="flex justify-center items-center space-x-2 mb-1">
                    <span className="text-[#0F172A] font-black text-[22px]">119,00€</span>
                    <span className="text-on-surface-variant line-through text-xs">159,00€</span>
                  </div>
                </div>
                <button className="w-full bg-[#F97316] text-[#111827] font-bold py-2.5 rounded-lg mt-4 hover:bg-[#EA580C] hover:shadow-[0_0_15px_rgba(34,197,94,0.6)] transition-all duration-300">Shop Now</button>
              </div>
            </div>

            {/* Product Card 5 */}
            <div className="min-w-[280px] w-[280px] snap-start bg-white rounded-2xl p-4 relative flex flex-col border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer">
              <span className="absolute top-4 left-4 bg-[#F97316] text-[#111827] text-[10px] font-bold px-2 py-1 rounded z-10">Nuevo</span>
              <div className="h-48 w-full mb-4 bg-white rounded-xl flex items-center justify-center p-4">
                <img alt="Monitor Secundario" className="object-contain h-full w-full mix-blend-multiply" src="/images/terminal_15.png"/>
              </div>
              <div className="flex-grow flex flex-col justify-between text-center">
                <h3 className="text-sm font-bold text-[#0F172A] mb-2 line-clamp-2 group-hover:text-[#F97316] transition-colors">Monitor Secundario 10.1" para Cliente | Ideal para Publicidad</h3>
                <div>
                  <div className="flex justify-center items-center space-x-2 mb-1">
                    <span className="text-[#0F172A] font-black text-[22px]">145,00€</span>
                  </div>
                  <div className="text-xs text-[#F59E0B] flex items-center justify-center">
                    <span>4.9</span> <span className="material-symbols-outlined text-[12px] ml-1" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  </div>
                </div>
                <button className="w-full bg-[#F97316] text-[#111827] font-bold py-2.5 rounded-lg mt-4 hover:bg-[#EA580C] hover:shadow-[0_0_15px_rgba(34,197,94,0.6)] transition-all duration-300">Shop Now</button>
              </div>
            </div>

            {/* Product Card 6 */}
            <div className="min-w-[280px] w-[280px] snap-start bg-white rounded-2xl p-4 relative flex flex-col border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer">
              <span className="absolute top-4 left-4 bg-[#F97316] text-[#111827] text-[10px] font-bold px-2 py-1 rounded z-10">Software</span>
              <div className="h-48 w-full mb-4 bg-white rounded-xl flex items-center justify-center p-4">
                <img alt="Software TPV Hostelería" className="object-contain h-full w-full mix-blend-multiply" src="/images/promo_productivity_banner.png"/>
              </div>
              <div className="flex-grow flex flex-col justify-between text-center">
                <h3 className="text-sm font-bold text-[#0F172A] mb-2 line-clamp-2 group-hover:text-[#F97316] transition-colors">Licencia Software TPV Hostelería Pro | Pago Único</h3>
                <div>
                  <div className="flex justify-center items-center space-x-2 mb-1">
                    <span className="text-[#0F172A] font-black text-[22px]">299,00€</span>
                  </div>
                </div>
                <button className="w-full bg-[#F97316] text-[#111827] font-bold py-2.5 rounded-lg mt-4 hover:bg-[#EA580C] hover:shadow-[0_0_15px_rgba(34,197,94,0.6)] transition-all duration-300">Shop Now</button>
              </div>
            </div>

            {/* Product Card 7 */}
            <div className="min-w-[280px] w-[280px] snap-start bg-white rounded-2xl p-4 relative flex flex-col border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer">
              <span className="absolute top-4 left-4 bg-[#0EA5E9] text-[#111827] text-[10px] font-bold px-2 py-1 rounded z-10">Logística</span>
              <div className="h-48 w-full mb-4 bg-white rounded-xl flex items-center justify-center p-4">
                <img alt="Logistics Solutions" className="object-contain h-full w-full mix-blend-multiply" src="/images/promo_checkout_premium.png"/>
              </div>
              <div className="flex-grow flex flex-col justify-between text-center">
                <h3 className="text-sm font-bold text-[#0F172A] mb-2 line-clamp-2 group-hover:text-[#F97316] transition-colors">Soluciones de Logística Avanzada | PDA Rugerizada Almacén</h3>
                <div>
                  <div className="flex justify-center items-center space-x-2 mb-1">
                    <span className="text-[#0F172A] font-black text-[22px]">549,00€</span>
                  </div>
                  <div className="text-xs text-[#F59E0B] flex items-center justify-center">
                    <span>5.0</span> <span className="material-symbols-outlined text-[12px] ml-1" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  </div>
                </div>
                <button className="w-full bg-[#F97316] text-[#111827] font-bold py-2.5 rounded-lg mt-4 hover:bg-[#EA580C] hover:shadow-[0_0_15px_rgba(34,197,94,0.6)] transition-all duration-300">Shop Now</button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Promotional Banners Row */}
      <section className="container mx-auto px-4 lg:px-8 py-8 max-w-[1280px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/financiacion" className="bg-white rounded-2xl p-6 flex flex-col justify-between border border-outline-variant/30 shadow-sm hover:shadow-md transition-all group overflow-hidden relative min-h-[160px]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -mr-10 -mt-10 opacity-50 group-hover:scale-110 transition-transform"></div>
            <div className="relative z-10">
              <span className="material-symbols-outlined text-[32px] text-[#F97316] mb-4" translate="no">credit_score</span>
              <h3 className="font-black text-[#0F172A] text-lg mb-2">Pago a plazos en 3, 6 o 12 meses</h3>
              <p className="text-xs text-on-surface-variant mb-4">Financia tu equipamiento de forma rápida, segura y 100% online con SeQura.</p>
              <span className="text-sm font-bold text-[#F97316] group-hover:underline">Saber más ➔</span>
            </div>
          </Link>
          
          <Link href="/category/software" className="bg-white border-gray-200 text-[#111827] rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all group overflow-hidden relative min-h-[160px]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 opacity-50 group-hover:scale-110 transition-transform"></div>
            <div className="relative z-10">
              <span className="material-symbols-outlined text-[32px] text-[#F97316] mb-4" translate="no">developer_board</span>
              <h3 className="font-bold text-[#111827] text-lg mb-2">Software TPV Profesional</h3>
              <p className="text-xs text-[#111827]/70 mb-4">Avanzado, fácil de usar y con control total de tu negocio. Para Hostelería y Retail.</p>
              <span className="text-sm font-bold text-[#F97316] group-hover:underline">Descubrir ➔</span>
            </div>
          </Link>
          
          <Link href="/servicios" className="bg-white rounded-2xl p-6 flex flex-col justify-between border border-outline-variant/30 shadow-sm hover:shadow-md transition-all group overflow-hidden relative min-h-[160px]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -mr-10 -mt-10 opacity-50 group-hover:scale-110 transition-transform"></div>
            <div className="relative z-10">
              <span className="material-symbols-outlined text-[32px] text-[#F97316] mb-4" translate="no">engineering</span>
              <h3 className="font-black text-[#0F172A] text-lg mb-2">Servicio de Instalación TPV</h3>
              <p className="text-xs text-on-surface-variant mb-4">Si tu negocio lo necesita, un técnico cualificado se desplazará para dejar todo listo.</p>
              <span className="text-sm font-bold text-[#F97316] group-hover:underline">Ver detalles ➔</span>
            </div>
          </Link>
        </div>
      </section>


      {/* Promo Banner: Boost Your Productivity */}
      <section className="container mx-auto px-4 lg:px-8 py-16 max-w-[1280px]">
        <div className="w-full bg-white border-gray-200 rounded-[2.5rem] p-8 md:p-16 grid grid-cols-1 md:grid-cols-2 items-center gap-12 shadow-lg relative overflow-hidden group border border-outline-variant/10">
          {/* Subtle Background Glow */}
          <div className="absolute -left-[20%] -top-[50%] w-[70%] h-[200%] bg-[#F97316]/10 blur-[120px] rounded-full pointer-events-none group-hover:bg-[#F97316]/20 transition-all duration-700"></div>
          
          <div className="relative z-10 w-full text-center md:text-left flex flex-col justify-center">
            <span className="inline-block py-1.5 px-5 rounded-full bg-[#F97316]/10 text-[#F97316] text-xs font-black uppercase tracking-widest mb-6 border border-[#F97316]/20">Equipamiento Premium</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#111827] mb-6 leading-[1.1] tracking-tight">
              Boost Your <br className="hidden md:block" />
              <span className="text-[#F97316]">Productivity</span>
            </h2>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed font-medium w-full lg:w-[90%] mx-auto md:mx-0">
              Equip your workspace with our premium selection of advanced peripherals. From high-speed 2D scanners to intelligent POS accessories, we provide the ultimate tools to streamline your operations.
            </p>
            <Link href="/category/accesorios" className="inline-flex items-center justify-center bg-[#F97316] text-[#111827] font-bold text-[15px] py-4 px-10 rounded-xl hover:bg-[#EA580C] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(249,115,22,0.4)]">
              Descubrir Colección
              <span className="material-symbols-outlined ml-2 text-[20px]" translate="no">arrow_forward</span>
            </Link>
          </div>
          
          <div className="relative z-10 w-full flex justify-center md:justify-end items-center">
            <div className="relative">
              {/* Image Glow */}
              <div className="absolute inset-0 bg-[#F97316]/20 blur-[80px] rounded-full transform group-hover:scale-110 transition-all duration-700"></div>
              <img src="/images/premium_pos_accessories.png" alt="Premium POS Accessories" className="w-full max-w-[400px] md:max-w-[500px] lg:max-w-[600px] object-contain relative z-10 drop-shadow-[0_30px_50px_rgba(0,0,0,0.15)] transform group-hover:scale-105 group-hover:-translate-y-4 transition-all duration-700 ease-out" />
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="container mx-auto px-4 lg:px-8 py-12 max-w-[1280px]">
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <p className="text-sm text-[#334155] mb-2">Los equipos más elegidos por comercios de toda España.</p>
            <h2 className="text-2xl font-bold text-[#0F172A] uppercase tracking-wide">LOS MÁS VENDIDOS</h2>
          </div>
          <Link className="text-sm font-bold text-[#0F172A] hover:text-[#0EA5E9] flex items-center bg-white border border-outline-variant/30 py-2 px-4 rounded-full transition-colors shadow-sm" href="/category/mas-vendidos">
            Ver disponibles <span className="material-symbols-outlined ml-1 text-[16px]" translate="no">chevron_right</span>
          </Link>
        </div>

        {/* Product Carousel - Best Sellers */}
        <div className="relative group">
          <button onClick={() => scroll(bestSellersRef, -300)} className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-outline-variant/30 shadow-md rounded-full text-[#0F172A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="material-symbols-outlined" translate="no">chevron_left</span>
          </button>
          
          <button onClick={() => scroll(bestSellersRef, 300)} className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-outline-variant/30 shadow-md rounded-full text-[#0F172A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="material-symbols-outlined" translate="no">chevron_right</span>
          </button>

          <div ref={bestSellersRef} className="flex overflow-x-auto space-x-6 pb-4 hide-scrollbar snap-x snap-mandatory">
            
            {/* Card 1 */}
            <div className="min-w-[280px] w-[280px] snap-start bg-white rounded-2xl p-4 relative flex flex-col border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer">
              <div className="absolute top-4 left-4 flex flex-col gap-1 z-10">
                <span className="bg-[#EF4444] text-[#111827] text-[10px] font-bold px-2 py-1 rounded inline-block w-fit">Ahorra 150,00€</span>
              </div>
              <div className="h-48 w-full mb-4 bg-white rounded-xl flex items-center justify-center p-4">
                <img alt="Cajón Portamonedas" className="object-contain h-full w-full mix-blend-multiply" src="/images/cash_drawer.png"/>
              </div>
              <div className="flex-grow flex flex-col justify-between text-center">
                <h3 className="text-sm font-bold text-[#0F172A] mb-2 line-clamp-2 group-hover:text-[#F97316] transition-colors">Cajón Portamonedas Metálico Automático 41x41 Negro</h3>
                <div>
                  <div className="flex justify-center items-center space-x-2 mb-1">
                    <span className="text-[#0F172A] font-black text-[22px]">35,00€</span>
                    <span className="text-on-surface-variant line-through text-xs">65,00€</span>
                  </div>
                  <div className="text-xs text-[#F59E0B] flex items-center justify-center">
                    <span>5.0</span> <span className="material-symbols-outlined text-[12px] ml-1" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  </div>
                </div>
                <button className="w-full bg-[#F97316] text-[#111827] font-bold py-2.5 rounded-lg mt-4 hover:bg-[#EA580C] hover:shadow-[0_0_15px_rgba(34,197,94,0.6)] transition-all duration-300">Shop Now</button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="min-w-[280px] w-[280px] snap-start bg-white rounded-2xl p-4 relative flex flex-col border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer">
              <div className="absolute top-4 left-4 flex flex-col gap-1 z-10">
                <span className="bg-[#F59E0B] text-[#111827] text-[10px] font-bold px-2 py-1 rounded inline-block w-fit">Reacondicionado Grado A</span>
                <span className="bg-[#0EA5E9] text-[#111827] text-[10px] font-bold px-2 py-1 rounded inline-block w-fit">Táctil</span>
              </div>
              <div className="h-48 w-full mb-4 bg-white rounded-xl flex items-center justify-center p-4">
                <img alt="Terminal TPV 15" className="object-contain h-full w-full mix-blend-multiply" src="/images/terminal_15.png"/>
              </div>
              <div className="flex-grow flex flex-col justify-between text-center">
                <h3 className="text-sm font-bold text-[#0F172A] mb-2 line-clamp-2 group-hover:text-[#F97316] transition-colors">Terminal TPV 15" Capacitivo | Intel Core i3 | 8GB RAM | 256GB SSD</h3>
                <div>
                  <div className="flex justify-center items-center space-x-2 mb-1">
                    <span className="text-[#0F172A] font-black text-[22px]">199,00€</span>
                    <span className="text-on-surface-variant line-through text-xs">499,00€</span>
                  </div>
                  <div className="text-xs text-[#F59E0B] flex items-center justify-center">
                    <span>5.0</span> <span className="material-symbols-outlined text-[12px] ml-1" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  </div>
                </div>
                <button className="w-full bg-[#F97316] text-[#111827] font-bold py-2.5 rounded-lg mt-4 hover:bg-[#EA580C] hover:shadow-[0_0_15px_rgba(34,197,94,0.6)] transition-all duration-300">Shop Now</button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="min-w-[280px] w-[280px] snap-start bg-white rounded-2xl p-4 relative flex flex-col border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer">
              <span className="absolute top-4 left-4 bg-[#EF4444] text-[#111827] text-[10px] font-bold px-2 py-1 rounded z-10">Ahorra 800,00€</span>
              <div className="h-48 w-full mb-4 bg-white rounded-xl flex items-center justify-center p-4">
                <img alt="Kiosco Autopedido" className="object-contain h-full w-full mix-blend-multiply" src="/images/kiosk_24.png"/>
              </div>
              <div className="flex-grow flex flex-col justify-between text-center">
                <h3 className="text-sm font-bold text-[#0F172A] mb-2 line-clamp-2 group-hover:text-[#F97316] transition-colors">Kiosco de Autopedido 24" con Soporte de Pie y Datáfono Integrado</h3>
                <div>
                  <div className="flex justify-center items-center space-x-2 mb-1">
                    <span className="text-[#0F172A] font-black text-[22px]">899,00€</span>
                    <span className="text-on-surface-variant line-through text-xs">1.699,00€</span>
                  </div>
                  <div className="text-xs text-[#F59E0B] flex items-center justify-center">
                    <span>4.8</span> <span className="material-symbols-outlined text-[12px] ml-1" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  </div>
                </div>
                <button className="w-full bg-[#F97316] text-[#111827] font-bold py-2.5 rounded-lg mt-4 hover:bg-[#EA580C] hover:shadow-[0_0_15px_rgba(34,197,94,0.6)] transition-all duration-300">Shop Now</button>
              </div>
            </div>

            {/* Card 4 */}
            <div className="min-w-[280px] w-[280px] snap-start bg-white rounded-2xl p-4 relative flex flex-col border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer">
              <span className="absolute top-4 left-4 bg-[#F59E0B] text-[#111827] text-[10px] font-bold px-2 py-1 rounded z-10">Outlet</span>
              <div className="h-48 w-full mb-4 bg-white rounded-xl flex items-center justify-center p-4">
                <img alt="Balanza Comercial" className="object-contain h-full w-full mix-blend-multiply" src="/images/commercial_scale.png"/>
              </div>
              <div className="flex-grow flex flex-col justify-between text-center">
                <h3 className="text-sm font-bold text-[#0F172A] mb-2 line-clamp-2 group-hover:text-[#F97316] transition-colors">Balanza Comercial Reacondicionada con Impresora de Etiquetas</h3>
                <div>
                  <div className="flex justify-center items-center space-x-2 mb-1">
                    <span className="text-[#0F172A] font-black text-[22px]">159,00€</span>
                    <span className="text-on-surface-variant line-through text-xs">299,00€</span>
                  </div>
                </div>
                <button className="w-full bg-[#F97316] text-[#111827] font-bold py-2.5 rounded-lg mt-4 hover:bg-[#EA580C] hover:shadow-[0_0_15px_rgba(34,197,94,0.6)] transition-all duration-300">Shop Now</button>
              </div>
            </div>

            {/* Card 5 */}
            <div className="min-w-[280px] w-[280px] snap-start bg-white rounded-2xl p-4 relative flex flex-col border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer">
              <span className="absolute top-4 left-4 bg-[#0EA5E9] text-[#111827] text-[10px] font-bold px-2 py-1 rounded z-10">Más vendido</span>
              <div className="h-48 w-full mb-4 bg-white rounded-xl flex items-center justify-center p-4">
                <img alt="Pack 50 Rollos" className="object-contain h-full w-full mix-blend-multiply" src="/images/thermal_printer.png"/>
              </div>
              <div className="flex-grow flex flex-col justify-between text-center">
                <h3 className="text-sm font-bold text-[#0F172A] mb-2 line-clamp-2 group-hover:text-[#F97316] transition-colors">Caja 50 Rollos Papel Térmico 80x80mm Libre de BPA</h3>
                <div>
                  <div className="flex justify-center items-center space-x-2 mb-1">
                    <span className="text-[#0F172A] font-black text-[22px]">45,00€</span>
                  </div>
                  <div className="text-xs text-[#F59E0B] flex items-center justify-center">
                    <span>4.9</span> <span className="material-symbols-outlined text-[12px] ml-1" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  </div>
                </div>
                <button className="w-full bg-[#F97316] text-[#111827] font-bold py-2.5 rounded-lg mt-4 hover:bg-[#EA580C] hover:shadow-[0_0_15px_rgba(34,197,94,0.6)] transition-all duration-300">Shop Now</button>
              </div>
            </div>

            {/* Card 6 */}
            <div className="min-w-[280px] w-[280px] snap-start bg-white rounded-2xl p-4 relative flex flex-col border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer">
              <span className="absolute top-4 left-4 bg-[#EF4444] text-[#111827] text-[10px] font-bold px-2 py-1 rounded z-10">Ahorra 50,00€</span>
              <div className="h-48 w-full mb-4 bg-white rounded-xl flex items-center justify-center p-4">
                <img alt="Pack TPV Retail" className="object-contain h-full w-full mix-blend-multiply" src="/images/pos_bundle.png"/>
              </div>
              <div className="flex-grow flex flex-col justify-between text-center">
                <h3 className="text-sm font-bold text-[#0F172A] mb-2 line-clamp-2 group-hover:text-[#F97316] transition-colors">Pack TPV Retail + Lector Código de Barras + Cajón Automático</h3>
                <div>
                  <div className="flex justify-center items-center space-x-2 mb-1">
                    <span className="text-[#0F172A] font-black text-[22px]">449,00€</span>
                    <span className="text-on-surface-variant line-through text-xs">499,00€</span>
                  </div>
                </div>
                <button className="w-full bg-[#F97316] text-[#111827] font-bold py-2.5 rounded-lg mt-4 hover:bg-[#EA580C] hover:shadow-[0_0_15px_rgba(34,197,94,0.6)] transition-all duration-300">Shop Now</button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FindYourIdealProduct Section */}
      <section className="container mx-auto px-4 lg:px-8 py-12 max-w-[1280px]">
        <h2 className="text-2xl font-bold text-[#111827] uppercase tracking-wide mb-8">ENCUENTRA TU PRODUCTO IDEAL</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[300px]">
          {/* Studying Banner */}
          <Link className="relative rounded-2xl overflow-hidden group block h-full shadow-md" href="/category/comercio">
            <img alt="Para Comercio" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="/images/banner_retail.png"/>
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center transition-colors group-hover:bg-black/60">
              <h3 className="text-white drop-shadow-md text-3xl font-extrabold uppercase tracking-wider group-hover:underline underline-offset-8 decoration-4 decoration-[#F97316]">RETAIL Y COMERCIO</h3>
            </div>
          </Link>
          {/* Work Banner */}
          <Link className="relative rounded-2xl overflow-hidden group block h-full shadow-md" href="/category/hosteleria">
            <img alt="Para Hostelería" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="/images/banner_hospitality.png"/>
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center transition-colors group-hover:bg-black/60">
              <h3 className="text-white drop-shadow-md text-3xl font-extrabold uppercase tracking-wider group-hover:underline underline-offset-8 decoration-4 decoration-[#F97316]">PARA HOSTELERÍA</h3>
            </div>
          </Link>
        </div>
      </section>

      {/* Trust & Authority Block */}
      <section className="container mx-auto px-4 lg:px-8 py-12 max-w-[1280px]">
        <div className="bg-[#111827] border border-[#F97316]/20 rounded-2xl p-8 md:p-12 shadow-lg flex flex-col md:flex-row gap-8 items-center relative overflow-hidden">
          {/* Subtle glow effect in the background */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#F97316]/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="flex-shrink-0 relative z-10">
            <div className="w-20 h-20 bg-[#F97316] rounded-2xl flex items-center justify-center transform rotate-3 shadow-lg shadow-[#F97316]/20">
              <span className="material-symbols-outlined text-white text-[40px]" translate="no">verified</span>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-black text-white mb-4 relative z-10">Especialistas en Soluciones para Comercio, Logística y Almacenaje</h2>
            <p className="text-gray-300 mb-4 font-medium relative z-10">Contamos con una amplia experiencia y gran capacidad de adaptación e implantación de componentes en el punto de venta, la logística o la movilidad de su negocio u operarios.</p>
            <p className="text-gray-400 text-sm mb-6 relative z-10">Eligiendo el hardware TPV adecuado y el software apropiado junto a TPV Soluciones, dispondrás en tu negocio de una de las inversiones más fiables y avanzadas del sector profesional en cuanto a calidad de producto y servicio post-venta.</p>
            <Link href="/quienes-somos" className="text-[#F97316] font-bold text-sm uppercase tracking-wide hover:underline inline-flex items-center relative z-10">
              Leer más <span className="material-symbols-outlined ml-1 text-[16px]" translate="no">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Blog & Advice Cards */}
      <section className="container mx-auto px-4 lg:px-8 py-8 max-w-[1280px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30 group">
            <div className="h-48 bg-gray-200 overflow-hidden relative">
              <img src="/images/banner_hospitality.png" alt="Asesoramiento" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-6">
              <h3 className="font-bold text-[#0F172A] text-lg mb-3">Asesoramiento Profesional</h3>
              <p className="text-sm text-on-surface-variant mb-4 line-clamp-3">
                Si no tienes claro qué tipo de terminal necesitas o qué periféricos se adaptan mejor a tu negocio, contacta con nosotros. Nuestro equipo evaluará tus necesidades para que realices la compra correcta a largo plazo.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30 group">
            <div className="h-48 bg-gray-200 overflow-hidden relative">
              <img src="/images/banner_retail.png" alt="Marcas" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-6">
              <h3 className="font-bold text-[#0F172A] text-lg mb-3">Las Mejores Marcas en TPV</h3>
              <p className="text-sm text-on-surface-variant mb-4 line-clamp-3">
                Para asegurarnos de la durabilidad y correcto funcionamiento en todos tus terminales TPV y equipos de movilidad, en TPV Soluciones solo trabajamos con marcas top del sector, fiables y garantizadas.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30 group">
            <div className="h-48 bg-gray-200 overflow-hidden relative">
              <img src="/images/promo_productivity_banner.png" alt="Logística" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-6">
              <h3 className="font-bold text-[#0F172A] text-lg mb-3">Soluciones para Logística</h3>
              <p className="text-sm text-on-surface-variant mb-4 line-clamp-3">
                Disponemos de soluciones completas para logística y almacenaje, incluyendo PDAs industriales, impresoras de códigos de barras, y equipos de lectura de alta resistencia. Todo configurado a medida.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container mx-auto px-4 lg:px-8 py-12 border-t border-outline-variant/30 max-w-[1280px]">
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <p className="text-sm text-[#334155] mb-2">Resultados reales, opiniones reales.</p>
            <h2 className="text-2xl font-bold text-[#0F172A] uppercase tracking-wide">¿QUÉ DICEN NUESTROS CLIENTES?</h2>
          </div>
          <Link className="text-sm font-medium text-on-surface-variant hover:text-[#111827] flex items-center transition-colors" href="/reviews">
            Así nos valoran nuestros clientes <span className="material-symbols-outlined ml-2 text-[14px] bg-surface-container-high p-1 rounded-full" translate="no">chevron_right</span>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Testimonial 1 */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-[#111827] font-bold text-lg mr-3">G</div>
              <div>
                <div className="text-[#F59E0B] text-[12px] flex">
                  <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                </div>
                <p className="text-xs text-on-surface-variant">Reseñas de Google</p>
              </div>
            </div>
            <h4 className="font-bold text-[#111827] mb-2 text-sm">Gemma Ibáñez</h4>
            <p className="text-sm text-on-surface-variant flex-grow leading-relaxed">
              Muy recomendables por atención y servicio. Llevé mi TPV pensando que estaba para el arrastre y me lo dejaron como nuevo. Es genial contar con soporte experto que resuelve dudas. Muchas gracias.
            </p>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-[#111827] font-bold text-lg mr-3">A</div>
              <div>
                <div className="text-[#F59E0B] text-[12px] flex">
                  <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                </div>
                <p className="text-xs text-on-surface-variant">Reseñas de Google</p>
              </div>
            </div>
            <h4 className="font-bold text-[#111827] mb-2 text-sm">Susana Moreno</h4>
            <p className="text-sm text-on-surface-variant flex-grow leading-relaxed">
              Compramos todo el equipamiento para nuestro nuevo local y desde el primer momento el trato fue inmejorable y muy profesional. Todo llegó en perfecto estado y configurado. La relación calidad-precio es excelente.
            </p>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-surface-container-high rounded-full flex items-center justify-center text-on-surface-variant mr-3">
                <span className="material-symbols-outlined text-[20px]" translate="no">person</span>
              </div>
              <div>
                <div className="text-[#F59E0B] text-[12px] flex">
                  <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                  <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>
                </div>
                <p className="text-xs text-on-surface-variant">Reseñas de Google</p>
              </div>
            </div>
            <h4 className="font-bold text-[#111827] mb-2 text-sm">Rafael Bocero</h4>
            <p className="text-sm text-on-surface-variant flex-grow leading-relaxed">
              Compré un TPV reacondicionado y literalmente parece nuevo. Funciona perfectamente. Te asesoran muy bien y tienen los mejores precios del mercado. Les doy 5 estrellas por su servicio postventa.
            </p>
          </div>
        </div>
      </section>

      {/* VisitStore Section */}
      <section className="container mx-auto px-4 lg:px-8 py-12 mb-12 max-w-[1280px]">
        <div className="bg-[#E6EEF5] rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-sm border border-outline-variant/30">
          
          {/* Store Photo (Left) */}
          <div className="w-full md:w-1/2 relative min-h-[300px]">
            <img alt="Tienda" className="absolute inset-0 w-full h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none" src="/images/store_banner.png"/>
            
            {/* Circular Store Photo Inset */}
            <div className="absolute top-4 right-4 w-24 h-24 rounded-full border-4 border-white overflow-hidden shadow-lg">
              <img alt="Inside Store" className="w-full h-full object-cover" src="/images/store_inset.png"/>
            </div>
          </div>
          
          {/* Store Info & Map (Right) */}
          <div className="w-full md:w-1/2 p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-[#111827] uppercase leading-tight mb-4 flex items-end">
                VISITA NUESTRA<br/>TIENDA <span className="material-symbols-outlined text-[#F59E0B] text-[40px] md:text-[56px] ml-2" translate="no">location_on</span>
              </h2>
              <p className="text-lg text-[#111827] mb-6 font-medium">
                PLAÇA DEL VIRREI AMAT, 9<br/>
                08016, BARCELONA
              </p>
            </div>
            
            {/* Map Placeholder */}
            <div className="w-full h-48 bg-gray-200 rounded-xl overflow-hidden relative mt-auto border-4 border-white shadow-sm">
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
          </div>
        </div>
      </section>


      {/* Bottom Promo Cards */}
      <section className="container mx-auto px-4 lg:px-8 py-12 max-w-[1280px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          
          {/* New Arrivals Card */}
          <div className="w-full bg-white border-gray-200 rounded-3xl p-10 flex flex-col items-center text-center shadow-lg relative overflow-hidden group border border-outline-variant/10">
            {/* Subtle Glow */}
            <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-[#F97316]/10 blur-[80px] rounded-full pointer-events-none group-hover:bg-[#F97316]/20 transition-all duration-700"></div>
            
            <h3 className="text-3xl md:text-4xl font-black text-[#111827] mb-2 relative z-10 tracking-tight">Novedades</h3>
            <p className="text-gray-600 mb-8 relative z-10 text-sm font-medium">Descubre la última tecnología TPV</p>
            
            <div className="relative w-full flex justify-center mb-10 mt-auto">
              <div className="absolute inset-0 bg-[#F97316]/10 blur-[50px] rounded-full transform group-hover:scale-110 transition-all duration-700"></div>
              <img src="/images/promo_new_arrivals.png" alt="Novedades" className="w-full max-w-[250px] md:max-w-[300px] h-48 md:h-56 object-contain group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-700 relative z-10 drop-shadow-[0_20px_40px_rgba(0,0,0,0.15)]" />
            </div>
            
            <Link href="/category/novedades" className="w-full sm:w-auto bg-[#F97316] text-[#111827] font-bold text-[15px] py-4 px-12 rounded-xl hover:bg-[#EA580C] hover:shadow-[0_0_25px_rgba(249,115,22,0.4)] transition-all duration-300 relative z-10 hover:scale-105">
              Ver Novedades
            </Link>
          </div>

          {/* Best Sellers Card */}
          <div className="w-full bg-white border-gray-200 rounded-3xl p-10 flex flex-col items-center text-center shadow-lg relative overflow-hidden group border border-outline-variant/10">
            {/* Subtle Glow */}
            <div className="absolute bottom-[-20%] left-[-10%] w-64 h-64 bg-[#F97316]/10 blur-[80px] rounded-full pointer-events-none group-hover:bg-[#F97316]/20 transition-all duration-700"></div>
            
            <h3 className="text-3xl md:text-4xl font-black text-[#111827] mb-2 relative z-10 tracking-tight">Más Vendidos</h3>
            <p className="text-gray-600 mb-8 relative z-10 text-sm font-medium">Los equipos favoritos de nuestros clientes</p>
            
            <div className="relative w-full flex justify-center mb-10 mt-auto">
              <div className="absolute inset-0 bg-[#F97316]/10 blur-[50px] rounded-full transform group-hover:scale-110 transition-all duration-700"></div>
              <img src="/images/promo_best_sellers.png" alt="Más Vendidos" className="w-full max-w-[250px] md:max-w-[300px] h-48 md:h-56 object-contain group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-700 relative z-10 drop-shadow-[0_20px_40px_rgba(0,0,0,0.15)]" />
            </div>
            
            <Link href="/category/bestsellers" className="w-full sm:w-auto bg-[#F97316] text-[#111827] font-bold text-[15px] py-4 px-12 rounded-xl hover:bg-[#EA580C] hover:shadow-[0_0_25px_rgba(249,115,22,0.4)] transition-all duration-300 relative z-10 hover:scale-105">
              Comprar Ahora
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}
