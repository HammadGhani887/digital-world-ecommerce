"use client";

import Link from "next/link";
import { useDictionary } from "@/components/DictionaryProvider";

export default function Footer() {
  const dict = useDictionary();

  return (
    <>
    <footer className="w-full bg-surface-container-highest text-on-surface border-t border-outline-variant py-12 px-4 md:px-12 mt-auto">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
        {/* Brand & Desc */}
        <div className="col-span-1 lg:col-span-1 flex flex-col gap-4">
          <Link href="/" className="text-[24px] leading-[32px] font-bold text-primary flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>point_of_sale</span>
            TPV Soluciones
          </Link>
          <p className="text-[14px] text-on-surface-variant">
            {dict.footer?.desc || "Tu partner tecnológico para el punto de venta en España. Más de 14 años de experiencia."}
          </p>
          <div className="flex gap-2 mt-2 opacity-70">
             <span className="material-symbols-outlined text-[32px]">credit_card</span>
             <span className="material-symbols-outlined text-[32px]">account_balance</span>
             <span className="material-symbols-outlined text-[32px]">payments</span>
          </div>
        </div>
        
        {/* Company */}
        <div className="col-span-1 flex flex-col gap-3">
          <h4 className="text-[16px] font-bold text-on-surface mb-2">Empresa</h4>
          <Link href="/quienes-somos" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors">Sobre Nosotros</Link>
          <Link href="/blog" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors">Blog & Noticias</Link>
          <Link href="/contacto" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors">Contacto</Link>
          <Link href="/distribuidores" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors font-bold mt-2">Portal Distribuidores B2B</Link>
        </div>

        {/* Tools & Services */}
        <div className="col-span-1 flex flex-col gap-3">
          <h4 className="text-[16px] font-bold text-on-surface mb-2">Herramientas</h4>
          <Link href="/configurator" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors">Configurador Smart POS</Link>
          <Link href="/compare" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors">Comparador de Productos</Link>
          <Link href="/request-quote" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors">Solicitar Presupuesto</Link>
          <Link href="/book-appointment" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors">Reservar Técnico</Link>
          <Link href="/plans" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors">Planes de Suscripción</Link>
        </div>
        
        {/* Support & Policies */}
        <div className="col-span-1 flex flex-col gap-3">
          <h4 className="text-[16px] font-bold text-on-surface mb-2">Ayuda y Soporte</h4>
          <Link href="/support" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors">Centro de Soporte</Link>
          <Link href="/faq" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors">Preguntas Frecuentes</Link>
          <Link href="/shipping" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors">Envíos y Entregas</Link>
          <Link href="/return-policy" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors">Política de Devoluciones</Link>
          <Link href="/payment-methods" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors">Métodos de Pago</Link>
          <Link href="/financing" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors">Financiación (Sequra)</Link>
        </div>
        
        {/* Compliance & Legal */}
        <div className="col-span-1 flex flex-col gap-3">
          <h4 className="text-[16px] font-bold text-on-surface mb-2">Legal y Normativa</h4>
          <Link href="/verifactu" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors font-bold text-blue-700 dark:text-blue-400">VeriFactu 2026</Link>
          <Link href="/ticketbai" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors font-bold text-green-700 dark:text-green-400">TicketBAI</Link>
          <Link href="/legal-notice" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors mt-2">Aviso Legal</Link>
          <Link href="/privacy-policy" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors">Política de Privacidad</Link>
          <Link href="/cookie-policy" className="text-[14px] text-on-surface-variant hover:text-secondary transition-colors">Política de Cookies</Link>
        </div>
      </div>
      
      <div className="max-w-[1280px] mx-auto border-t border-outline-variant pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[12px] font-medium text-on-surface-variant text-center md:text-left">
          © {new Date().getFullYear()} TPV Soluciones S.L. {dict.footer?.rights || "Todos los derechos reservados. IVA incluido en todos los precios."}
        </p>
      </div>
    </footer>
    
    {/* Persistent WhatsApp FAB */}
    <Link href="#" aria-label="Contactar por WhatsApp" className="fixed bottom-[32px] right-[32px] w-[56px] h-[56px] bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0px_4px_16px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform duration-300 z-50">
      <svg className="w-[32px] h-[32px]" fill="currentColor" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.49.652.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"></path>
      </svg>
    </Link>
    </>
  );
}
