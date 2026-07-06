"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const SLIDES = [
  {
    id: 1,
    badge: "¡Tecnología Premium!",
    title: "EL TERMINAL MÁS\nAVANZADO",
    subtitle: "Terminal TPV de Doble Pantalla · 32GB Ram\nSincronización Cloud en tiempo real\n✓ Instalación Express   ✓ 2 años de garantía",
    oldPrice: "Antes 899€",
    newPrice: "699€",
    cta: "VER OFERTA ➔",
    link: "/category/terminales",
    image: "/images/hero_pos_premium.png",
    badgeClass: "text-[#22C55E] font-bold text-lg", // Vibrant Green
    titleClass: "text-white drop-shadow-md", // White title
    ctaClass: "bg-[#22C55E] text-white hover:bg-[#16A34A]", // Green CTA
  },
  {
    id: 2,
    badge: "Eficiencia y Rapidez",
    title: "RETAIL\nSIN LÍMITES",
    subtitle: "Cajones portamonedas automáticos y lectores 2D.\nEl hardware más robusto para tu comercio.",
    oldPrice: "Antes 299€",
    newPrice: "199€",
    cta: "VER PERIFÉRICOS ➔",
    link: "/category/lectores",
    image: "/images/hero_accessories_premium.png",
    badgeClass: "text-[#22C55E] font-bold text-lg drop-shadow-md", // Vibrant Green
    titleClass: "text-white drop-shadow-md", // White title
    ctaClass: "bg-[#22C55E] text-white hover:bg-[#16A34A]", // Green CTA
  },
  {
    id: 3,
    badge: "Innovación para Hostelería",
    title: "SISTEMA TPV\nALL-IN-ONE",
    subtitle: "Controla comandas, cobros y mesas con fluidez.\nPantalla táctil capacitiva resistente a salpicaduras.",
    oldPrice: "1.200€",
    newPrice: "899€",
    cta: "DESCUBRIR EQUIPOS",
    link: "/category/terminales",
    image: "/images/hero_banner_3.png",
    badgeClass: "text-[#22C55E] font-bold text-lg drop-shadow-md", // Vibrant Green
    titleClass: "text-white drop-shadow-md", // White
    ctaClass: "bg-white text-[#111827] hover:bg-gray-100", // White button
  }
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Autoplay
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <>
    <div className="relative w-full rounded-2xl overflow-hidden shadow-lg group h-[500px] md:h-[450px]">
      {/* Slides Container */}
      <div
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className="w-full h-full flex-shrink-0 relative flex flex-col justify-center p-6 md:p-16"
          >
            {/* Background Image */}
            <img 
              src={slide.image} 
              alt="Slide Background" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Dark overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#111827]/90 via-[#111827]/60 to-transparent"></div>

            {/* Text Content */}
            <div className="relative z-10 max-w-2xl space-y-4 md:space-y-6">
              

              <h2 className={`text-4xl md:text-6xl font-black leading-tight whitespace-pre-line ${slide.titleClass}`}>
                {slide.title}
              </h2>

              <p className="text-base md:text-lg text-white/90 whitespace-pre-line drop-shadow-sm font-medium">
                {slide.subtitle}
              </p>

              <div className="flex items-center gap-6 pt-4">
                {slide.newPrice && (
                  <div className="flex flex-col">
                    {slide.oldPrice && (
                      <span className="text-sm line-through text-white/70">{slide.oldPrice}</span>
                    )}
                    <span className="text-4xl font-black text-[#22C55E] tracking-tighter drop-shadow-md">
                      {slide.newPrice}
                    </span>
                  </div>
                )}

                <Link
                  href={slide.link}
                  className={`px-8 py-3 rounded-full font-bold shadow-lg transition-transform hover:scale-105 inline-flex items-center justify-center ${slide.ctaClass}`}
                >
                  {slide.cta}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-20">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2.5 rounded-full transition-all duration-300 shadow-md ${currentSlide === index
                ? "w-10 bg-[#22C55E]"
                : "w-3 bg-white/50 hover:bg-white"
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Arrows (Optional, show on hover) */}
      <button
        onClick={() => setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1))}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#111827]/50 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#111827] shadow-md z-20 border border-white/10"
      >
        <span className="material-symbols-outlined text-2xl" translate="no">chevron_left</span>
      </button>
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % SLIDES.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#111827]/50 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#111827] shadow-md z-20 border border-white/10"
      >
        <span className="material-symbols-outlined text-2xl" translate="no">chevron_right</span>
      </button>
    </div>

    {/* Value Proposition Strip */}
    <div className="w-full bg-[#111827] mt-8 rounded-xl shadow-sm border border-gray-800 overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-800">
        <div className="flex items-center justify-center gap-4 py-6 px-4">
          <div className="w-12 h-12 rounded-full border border-[#22C55E]/30 flex items-center justify-center bg-[#22C55E]/10">
            <span className="material-symbols-outlined text-[#22C55E] text-2xl" translate="no">local_shipping</span>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm">Free Shipping on Orders Over 50€</h4>
          </div>
        </div>
        <div className="flex items-center justify-center gap-4 py-6 px-4">
          <div className="w-12 h-12 rounded-full border border-[#22C55E]/30 flex items-center justify-center bg-[#22C55E]/10">
            <span className="material-symbols-outlined text-[#22C55E] text-2xl" translate="no">currency_exchange</span>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm">30-Day Money Back Guarantee</h4>
          </div>
        </div>
        <div className="flex items-center justify-center gap-4 py-6 px-4">
          <div className="w-12 h-12 rounded-full border border-[#22C55E]/30 flex items-center justify-center bg-[#22C55E]/10">
            <span className="material-symbols-outlined text-[#22C55E] text-2xl" translate="no">support_agent</span>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm">24/7 Customer Support</h4>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
