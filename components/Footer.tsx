"use client";

import Link from "next/link";
import { useDictionary } from "@/components/DictionaryProvider";

export default function Footer() {
  const dict = useDictionary();

  return (
    <>
      <footer className="bg-[#030712] pt-16 pb-8 border-t border-gray-300 mt-auto text-gray-600">
        <div className="container mx-auto px-4 lg:px-8 max-w-[1280px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            
            {/* Newsletter */}
            <div>
              <Link className="inline-block mb-6 flex items-center gap-3" href="/">
                {/* DW Icon */}
                <div className="flex items-center font-black text-[34px] md:text-[38px] leading-none">
                  <span className="text-[#111827]">D</span>
                  <span className="text-[#F97316]">W</span>
                </div>
                {/* Text Logo */}
                <div className="flex flex-col justify-center mt-1">
                  <div className="text-[18px] md:text-[22px] font-black tracking-tight leading-none flex items-center gap-1.5">
                    <span className="text-[#111827]">DIGITAL</span>
                    <span className="text-[#F97316]">WORLD</span>
                  </div>
                  <div className="text-[7px] md:text-[9px] tracking-[0.25em] text-gray-500 font-bold mt-1 uppercase">
                    Soluciones TPV
                  </div>
                </div>
              </Link>
              <h3 className="font-bold text-[#111827] mb-2 uppercase text-[16px]">CONSIGUE 10€ DE DESCUENTO</h3>
              <p className="text-sm text-gray-600 mb-4">¡Suscríbete a nuestra newsletter!</p>
              <div className="relative max-w-sm">
                <input 
                  className="w-full border border-gray-700 rounded-lg py-2 pl-3 pr-10 focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316] text-sm bg-[#F3F4F6] text-[#111827]" 
                  placeholder="Tu correo electrónico" 
                  type="email"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600 hover:text-[#F97316] bg-gray-800 rounded-full w-7 h-7 flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined text-[16px]" translate="no">chevron_right</span>
                </button>
              </div>
            </div>

            {/* Links Column 1 */}
            <div>
              <ul className="space-y-3 text-sm text-gray-600">
                <li><Link className="hover:text-[#F97316] transition-colors" href="/legal-notice">Aviso Legal</Link></li>
                <li><Link className="hover:text-[#F97316] transition-colors" href="/privacy-policy">Política de Privacidad</Link></li>
                <li><Link className="hover:text-[#F97316] transition-colors" href="/return-policy">Política de devoluciones</Link></li>
                <li><Link className="hover:text-[#F97316] transition-colors" href="/terms-of-service">Términos del servicio</Link></li>
                <li><Link className="hover:text-[#F97316] transition-colors" href="/shipping">Política de garantía y envío</Link></li>
              </ul>
            </div>

            {/* Links Column 2 */}
            <div>
              <ul className="space-y-3 text-sm text-gray-600">
                <li><Link className="hover:text-[#F97316] transition-colors" href="/">Inicio</Link></li>
                <li><Link className="hover:text-[#F97316] transition-colors" href="/quienes-somos">Sobre Nosotros</Link></li>
                <li><Link className="hover:text-[#F97316] transition-colors" href="/servicio-tecnico">Servicio técnico</Link></li>
                <li><Link className="hover:text-[#F97316] transition-colors" href="/contacto">Contacto</Link></li>
                <li><Link className="hover:text-[#F97316] transition-colors" href="/faq">FAQ</Link></li>
                <li><Link className="hover:text-[#F97316] transition-colors" href="/blog">BLOG</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <ul className="space-y-4 text-sm text-gray-600">
                <li className="font-medium text-[#111827] text-[16px]">675 89 94 88</li>
                <li><a className="hover:text-[#F97316] transition-colors" href="mailto:info@inforkraft.es">info@inforkraft.es</a></li>
                <li className="leading-relaxed opacity-80">Si tienes alguna duda, no dudes en ponerte en contacto con nosotros.</li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="flex flex-col md:flex-row justify-between md:justify-end items-center pt-8 border-t border-gray-300">
            {/* Payment Methods */}
            <div className="flex space-x-2">
              <div className="w-10 h-6 bg-blue-800 rounded flex items-center justify-center text-[#111827] text-[10px] font-bold shadow-sm">AMEX</div>
              <div className="w-10 h-6 bg-blue-400 rounded flex items-center justify-center text-[#111827] text-[10px] font-bold shadow-sm">PAY</div>
              <div className="w-10 h-6 bg-gray-200 rounded flex items-center justify-center text-gray-800 text-[10px] font-bold shadow-sm border border-outline-variant/20">G Pay</div>
              <div className="w-10 h-6 bg-red-600 rounded flex items-center justify-center text-[#111827] text-[10px] font-bold shadow-sm">MC</div>
              <div className="w-10 h-6 bg-blue-900 rounded flex items-center justify-center text-[#111827] text-[10px] font-bold shadow-sm">VISA</div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
