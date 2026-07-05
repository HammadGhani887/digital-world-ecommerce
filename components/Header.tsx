"use client";

import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import SearchBar from "./header/SearchBar";
import MegaMenu from "./header/MegaMenu";

export default function Header({ dict, lang }: { dict: any, lang: string }) {
  const items = useCartStore((state) => state.items);
  const cartCount = items.reduce((acc: number, item: any) => acc + item.quantity, 0);
  const router = useRouter();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  return (
    <>
      {/* Top Bar for Announcements */}
      <div className="bg-primary text-on-primary w-full py-2 overflow-hidden relative border-b border-primary-fixed-dim/30">
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes marquee {
            0% { transform: translateX(100vw); }
            100% { transform: translateX(-100%); }
          }
          .animate-marquee {
            display: inline-block;
            white-space: nowrap;
            animation: marquee 25s linear infinite;
          }
          .animate-marquee:hover {
            animation-play-state: paused;
          }
        `}} />
        <div className="animate-marquee text-[12px] md:text-[14px] font-bold tracking-wide uppercase flex items-center gap-12">
          <span>Envío gratuito en pedidos superiores a 100€</span>
          <span>•</span>
          <span>Garantía de devolución de 14 días sin preguntas</span>
          <span>•</span>
          <span>Soporte técnico experto 24/7 para tu negocio</span>
          <span>•</span>
          <span>Nuevos TPVs Serie 7 ya disponibles</span>
        </div>
      </div>

      <nav className="bg-background border-b border-outline-variant w-full sticky top-0 z-40">
        <div className="flex justify-between items-center w-full px-[16px] md:px-margin-desktop max-w-[1280px] mx-auto h-[64px] gap-4">
          
          {/* Mobile Hamburger Menu Toggle */}
          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Menu" className="p-2 -ml-2 text-on-surface hover:text-secondary transition-colors">
              <span className="material-symbols-outlined text-[24px]" translate="no">menu</span>
            </button>
          </div>

          {/* Left Side: Brand & Search */}
          <div className="flex flex-1 lg:flex-none items-center gap-[40px]">
            {/* Brand Logo */}
            <Link className="text-[20px] md:text-[24px] leading-[32px] font-bold text-primary flex items-center gap-3 flex-shrink-0" href="/">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                <rect x="2" y="10" width="18" height="20" rx="4" fill="currentColor" />
                <rect x="12" y="2" width="18" height="18" rx="4" fill="#9d4300" />
                <path d="M12 10C12 5.58172 15.5817 2 20 2V20H2C2 15.5817 5.58172 12 10 12H12V10Z" fill="white" opacity="0.15"/>
              </svg>
              <span className="hidden sm:inline tracking-tight">TPV Soluciones</span>
            </Link>
            {/* Search Bar Component */}
            <div className="hidden md:block">
              <SearchBar dict={dict} />
            </div>
          </div>

          {/* Middle: Navigation Links Component */}
          <div className="hidden lg:block">
            <MegaMenu dict={dict} />
          </div>

          {/* Right Side: Trailing Icons & Dropdown Context */}
          <div className="flex items-center gap-[8px] md:gap-[16px] flex-shrink-0">
            <button onClick={switchLanguage} className="hidden lg:block text-xs font-bold uppercase text-on-surface-variant hover:text-secondary transition-colors">
              {lang === 'en' ? 'ES' : 'EN'}
            </button>
            
            {/* Mobile Search Icon Toggle */}
            <button className="md:hidden p-2 text-on-surface-variant hover:text-secondary transition-colors">
              <span className="material-symbols-outlined" translate="no">search</span>
            </button>

            <Link href="/carrito" aria-label="Carrito" className="p-2 text-on-surface-variant hover:text-secondary transition-colors duration-200 relative group flex items-center justify-center">
              <span className="material-symbols-outlined" translate="no">shopping_cart</span>
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-secondary rounded-full"></span>
              )}
            </Link>
            {/* Account Icon with Active Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button onClick={() => setIsProfileOpen(!isProfileOpen)} aria-expanded={isProfileOpen} aria-haspopup="true" className="p-2 text-secondary bg-secondary-container/10 rounded-full transition-colors duration-200 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 focus:ring-offset-background">
                <span className="material-symbols-outlined" translate="no" style={{ fontVariationSettings: "'FILL' 1" }}>account_circle</span>
              </button>
              {/* User Menu Dropdown (Expanded State) */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-surface-container-lowest rounded-lg border border-outline-variant/50 shadow-[0px_12px_32px_rgba(15,23,42,0.15)] py-2 z-50 origin-top-right animate-in fade-in slide-in-from-top-2 duration-200">
                  {/* User Info Header */}
                  <div className="px-4 py-3 border-b border-outline-variant/30 mb-1">
                    <p className="text-[14px] leading-[20px] text-on-surface font-bold">Admin Usuario</p>
                    <p className="text-[12px] leading-[16px] text-on-surface-variant truncate">admin@empresa.es</p>
                  </div>
                  {/* Menu Items */}
                  <Link className="flex items-center gap-3 px-4 py-2 text-[16px] leading-[24px] text-on-surface hover:bg-surface-container-low hover:text-secondary transition-colors" href="/mi-cuenta">
                    <span className="material-symbols-outlined text-outline text-[20px]">person</span>
                    Mi Cuenta
                  </Link>
                  <Link className="flex items-center gap-3 px-4 py-2 text-[16px] leading-[24px] text-on-surface hover:bg-surface-container-low hover:text-secondary transition-colors" href="/mi-cuenta/pedidos">
                    <span className="material-symbols-outlined text-outline text-[20px]">receipt_long</span>
                    Mis Pedidos
                  </Link>
                  <Link className="flex items-center gap-3 px-4 py-2 text-[16px] leading-[24px] text-on-surface hover:bg-surface-container-low hover:text-secondary transition-colors" href="/soporte">
                    <span className="material-symbols-outlined text-outline text-[20px]">support_agent</span>
                    Soporte Técnico
                  </Link>
                  <div className="h-px bg-outline-variant/30 my-1"></div>
                  <button className="flex w-full items-center gap-3 px-4 py-2 text-[16px] leading-[24px] text-error hover:bg-error-container/20 transition-colors">
                    <span className="material-symbols-outlined text-[20px]">logout</span>
                    Cerrar Sesión
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-primary/20 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="relative w-4/5 max-w-[320px] bg-surface-container-lowest h-full shadow-xl flex flex-col animate-in slide-in-from-left duration-300">
            <div className="flex justify-between items-center p-4 border-b border-outline-variant/30">
              <span className="text-[18px] font-bold text-primary">Menú</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-on-surface-variant hover:text-error transition-colors">
                <span className="material-symbols-outlined" translate="no">close</span>
              </button>
            </div>
            <div className="flex-grow overflow-y-auto py-4">
              <div className="px-4 pb-2 text-[12px] font-bold text-on-surface-variant uppercase tracking-wider">Categorías</div>
              <Link href="/category/terminales" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-3 text-[16px] text-on-surface hover:bg-surface-container-low transition-colors">TPVs</Link>
              <Link href="/category/impresoras" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-3 text-[16px] text-on-surface hover:bg-surface-container-low transition-colors">Impresoras</Link>
              <Link href="/category/lectores" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-3 text-[16px] text-on-surface hover:bg-surface-container-low transition-colors">Scanners</Link>
              <Link href="/category/software" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-3 text-[16px] text-on-surface hover:bg-surface-container-low transition-colors">Software</Link>

              <div className="mt-4 px-4 pb-2 text-[12px] font-bold text-on-surface-variant uppercase tracking-wider border-t border-outline-variant/30 pt-4">Empresa</div>
              <Link href="/quienes-somos" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-3 text-[16px] text-on-surface hover:bg-surface-container-low transition-colors">Sobre Nosotros</Link>
              <Link href="/blog" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-3 text-[16px] text-on-surface hover:bg-surface-container-low transition-colors">Blog</Link>
              <Link href="/contacto" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-3 text-[16px] text-on-surface hover:bg-surface-container-low transition-colors">Contacto</Link>
              <Link href="/distribuidores" onClick={() => setIsMobileMenuOpen(false)} className="block px-6 py-3 text-[16px] font-bold text-secondary hover:bg-secondary/10 transition-colors">Portal B2B</Link>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Layer to close dropdown */}
      {isProfileOpen && (
        <div aria-hidden="true" className="fixed inset-0 z-30 bg-transparent pointer-events-none" onClick={() => setIsProfileOpen(false)}></div>
      )}
    </>
  );
}
