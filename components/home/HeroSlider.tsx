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
    image: "/images/hero_light_cafe.png",
    badgeClass: "text-[#F97316] font-bold text-lg",
    titleClass: "text-[#111827]",
    subtitleClass: "text-gray-600",
    ctaClass: "bg-[#F97316] text-white hover:bg-[#EA580C]",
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
    image: "/images/hero_light_retail.png",
    badgeClass: "text-[#F97316] font-bold text-lg",
    titleClass: "text-[#111827]",
    subtitleClass: "text-gray-600",
    ctaClass: "bg-[#F97316] text-white hover:bg-[#EA580C]",
  },
  {
    id: 3,
    badge: "Innovación y Diseño",
    title: "SISTEMA TPV\nALL-IN-ONE",
    subtitle: "Controla comandas, cobros y stock con fluidez.\nDiseño minimalista que encaja en cualquier espacio.",
    oldPrice: "1.200€",
    newPrice: "899€",
    cta: "DESCUBRIR EQUIPOS",
    link: "/category/terminales",
    image: "/images/hero_light_studio.png",
    badgeClass: "text-[#F97316] font-bold text-lg",
    titleClass: "text-[#111827]",
    subtitleClass: "text-gray-600",
    ctaClass: "bg-[#111827] text-white hover:bg-gray-800",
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
            className="w-full min-w-full h-full flex-shrink-0 flex flex-col-reverse md:flex-row bg-white"
          >
            {/* Text Content (Left) */}
            <div className="w-full md:w-1/2 h-full flex flex-col justify-center p-6 md:p-12 lg:p-16 relative z-10">
              <div className="space-y-3 md:space-y-5 w-full">
                <span className={slide.badgeClass}>{slide.badge}</span>
                <h2 className={`text-[32px] md:text-[48px] lg:text-[56px] font-black leading-[1.05] tracking-tight whitespace-pre-line ${slide.titleClass}`}>
                  {slide.title}
                </h2>
                <p className={`text-sm md:text-lg whitespace-pre-line font-medium ${slide.subtitleClass || "text-gray-600"}`}>
                  {slide.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-4 md:gap-6 pt-2">
                  {slide.newPrice && (
                    <div className="flex flex-col">
                      {slide.oldPrice && (
                        <span className="text-xs md:text-sm line-through text-gray-400">{slide.oldPrice}</span>
                      )}
                      <span className="text-3xl md:text-4xl font-black text-[#F97316] tracking-tighter">
                        {slide.newPrice}
                      </span>
                    </div>
                  )}

                  <Link
                    href={slide.link}
                    className={`px-6 md:px-8 py-3 rounded-full font-bold shadow-md transition-transform hover:scale-105 inline-flex items-center justify-center ${slide.ctaClass}`}
                  >
                    {slide.cta}
                  </Link>
                </div>
              </div>
            </div>

            {/* Image Content (Right) */}
            <div className="w-full md:w-1/2 h-full relative">
              <img 
                src={slide.image} 
                alt="Slide Background" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Fade out edge for smooth transition on desktop */}
              <div className="hidden md:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10"></div>
              {/* Fade out edge for smooth transition on mobile (bottom) */}
              <div className="block md:hidden absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-white to-transparent z-10"></div>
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
                ? "w-10 bg-[#F97316]"
                : "w-3 bg-gray-300 hover:bg-gray-400"
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Arrows (Optional, show on hover) */}
      <button
        onClick={() => setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1))}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 text-[#111827] backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white text-[#111827] shadow-md z-20 border border-gray-200"
      >
        <span className="material-symbols-outlined text-2xl" translate="no">chevron_left</span>
      </button>
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % SLIDES.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 text-[#111827] backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white text-[#111827] shadow-md z-20 border border-gray-200"
      >
        <span className="material-symbols-outlined text-2xl" translate="no">chevron_right</span>
      </button>
    </div>

    {/* Value Proposition Strip */}
    <div className="w-full bg-white mt-8 rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
        <div className="flex items-center justify-center gap-4 py-6 px-4">
          <div className="w-12 h-12 rounded-full border border-[#F97316]/30 flex items-center justify-center bg-[#F97316]/10">
            <span className="material-symbols-outlined text-[#F97316] text-2xl" translate="no">local_shipping</span>
          </div>
          <div>
            <h4 className="text-[#111827] font-bold text-sm">Free Shipping on Orders Over 50€</h4>
          </div>
        </div>
        <div className="flex items-center justify-center gap-4 py-6 px-4">
          <div className="w-12 h-12 rounded-full border border-[#F97316]/30 flex items-center justify-center bg-[#F97316]/10">
            <span className="material-symbols-outlined text-[#F97316] text-2xl" translate="no">currency_exchange</span>
          </div>
          <div>
            <h4 className="text-[#111827] font-bold text-sm">30-Day Money Back Guarantee</h4>
          </div>
        </div>
        <div className="flex items-center justify-center gap-4 py-6 px-4">
          <div className="w-12 h-12 rounded-full border border-[#F97316]/30 flex items-center justify-center bg-[#F97316]/10">
            <span className="material-symbols-outlined text-[#F97316] text-2xl" translate="no">support_agent</span>
          </div>
          <div>
            <h4 className="text-[#111827] font-bold text-sm">24/7 Customer Support</h4>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
