"use client";

import { useState } from "react";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";

export default function ProductDetailsContent({ product, relatedProducts }: { product: any, relatedProducts: any[] }) {
  const [activeTab, setActiveTab] = useState("description");
  const [quantity, setQuantity] = useState(1);
  const addToCart = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      iva: product.iva,
      totalPrice: product.totalPrice,
      imageUrl: product.imageUrl,
      quantity: quantity
    });
    alert(`Añadido al carrito: ${product.name} (x${quantity})`);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };
  const increaseQuantity = () => setQuantity(quantity + 1);

  // Use the same image for thumbnails for dummy purpose
  const thumbnails = [
    product.imageUrl,
    "https://lh3.googleusercontent.com/aida-public/AB6AXuA-ZlMic1TzURr9K323VV-rf4bhpncRZ2Ajn_WY05ilmEzdEvSXKTKsK3A6ts1wryc0s4A9krc23IMPnWSkbpydM6WKX0an9p-oxCjMPjgWuP5qbE_BH7xm94aNMSB_E6SsHOabeNMDYIWNNdvs9w03BvzD_PWIhg3UNW-QI_fsWGjzkzQZg11bxqy5OAojGeu21eARbidA2YwM20wUREQpr-WB5Bu0gHYXN5wOxFSmeATGIuNgRmKnQDBs2m4v3xwH7aP4NUouL9k",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBmAAc96oVM_SWu8rdgCEBhiE79eCio-ve9QVzl0NqaZEu3-Onby2S1TJLRIecmFllZRFr8yWzD1ictzcF24TkPVRyWWO236RPYe4_zzOkFG8DiDgOopRdUrw_HD1TzLFBUzNr8xNjz_3KvO2Vd0_ywN1Waoew3B4EaDLsPCaePFm6Fj99bQt970nkJ_mx391tTP5WaNsoAlm-vPYwAeqQGkLgruPoC_CZvPxal1BLe3VTiVjl-J5NPWGdhApbGtjrf2NRvfDYPpeo",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDOQ4N5SeukfP3N5mwXLUr2_738sAaflDaE9EWP0fW8j--9QzVzyh404m_8iS_tmt956a2uuMTLfr52Ci45ZFyXOI2k7G5bpFvSf7s8sUjTnyLgIgT-qQVDpDW5exvyeAyTQwQnUfl7C6rYq1Na175Vo8qIbYhgRMhMb4ths3D0Fzuvbd6B3s1Ac_RGQ3Gc8skmL2ol00jI_YBv4-Wfr_0i9xLh9KPSyijiseTn7p2WZMirZF9FXCYi3ev-r7gwIGJszTRv6IIND_0"
  ];
  const [activeImage, setActiveImage] = useState(thumbnails[0]);

  return (
    <main className="flex-grow w-full max-w-[1280px] mx-auto px-[16px] md:px-[48px] py-[40px]">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-[8px] text-[12px] leading-[16px] text-gray-500 mb-[40px] overflow-x-auto whitespace-nowrap">
        <Link className="hover:text-[#F97316] transition-colors" href="/">Inicio</Link>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <Link className="hover:text-[#F97316] transition-colors capitalize" href={`/category/${product.categorySlug}`}>{product.categorySlug}</Link>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <span className="text-[#111827] font-medium">{product.name}</span>
      </nav>

      {/* Product Hero Section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-[24px] mb-[64px]">
        {/* Left: Image Gallery (Bento-style layout for modern feel) */}
        <div className="md:col-span-7 flex flex-col gap-[16px]">
          {/* Main Image */}
          <div className="w-full aspect-square md:aspect-[4/3] bg-white rounded-xl border border-gray-200 overflow-hidden relative group p-8 flex items-center justify-center">
            <img 
              className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105" 
              src={activeImage} 
              alt={product.name}
            />
          </div>
          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-[16px]">
            {thumbnails.map((thumb, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImage(thumb)}
                className={`aspect-square bg-white rounded-lg border-2 ${activeImage === thumb ? 'border-[#F97316]' : 'border-gray-200 hover:border-outline opacity-70 hover:opacity-100'} transition-colors overflow-hidden p-2 flex items-center justify-center`}
              >
                <img className="w-full h-full object-contain mix-blend-multiply" src={thumb} alt="Thumbnail" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Product Details */}
        <div className="md:col-span-5 flex flex-col pt-[16px] md:pt-0">
          <span className="text-[14px] leading-[20px] text-[#F97316] font-bold uppercase tracking-wide mb-[4px]">{product.brand}</span>
          <h1 className="text-[24px] md:text-[32px] font-black text-[#0F172A] mb-[16px] leading-tight">{product.name}</h1>
          
          <div className="flex items-center gap-[8px] mb-[24px]">
            <div className="flex text-[#F59E0B]">
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined">star_half</span>
            </div>
            <a className="text-[14px] text-blue-600 hover:underline cursor-pointer" onClick={() => setActiveTab('reviews')}>4.8 (24 reseñas)</a>
            <span className="text-outline mx-[8px]">•</span>
            <span className="text-[14px] text-gray-500">SKU: {product.id.toUpperCase()}</span>
          </div>
          
          <div className="mb-[24px]">
            <p className="text-[28px] font-black text-[#0F172A]">{product.totalPrice.toFixed(2)}€</p>
            <p className="text-[12px] text-gray-500">IVA incluido ({product.price.toFixed(2)}€ sin IVA)</p>
          </div>

          {/* Status Badges */}
          <div className="flex flex-wrap gap-[16px] mb-[40px]">
            <div className="inline-flex items-center gap-[8px] px-[16px] py-[8px] bg-primary-fixed text-on-primary-fixed rounded-full text-[14px] font-medium border border-primary-fixed-dim">
              <span className="material-symbols-outlined text-[16px]">check_circle</span>
              En stock
            </div>
            <div className="inline-flex items-center gap-[8px] px-[16px] py-[8px] bg-gray-50-high text-[#111827] rounded-full text-[14px] font-medium border border-gray-200">
              <span className="material-symbols-outlined text-[16px]">local_shipping</span>
              Envío mañana
            </div>
          </div>

          {/* Configurator */}
          <div className="bg-white border border-gray-200 rounded-xl p-[24px] mb-[40px]">
            <label className="block text-[14px] font-medium text-[#111827] mb-[8px]">Cantidad</label>
            <div className="flex items-center border border-gray-200 rounded-lg w-fit mb-[24px]">
              <button onClick={decreaseQuantity} className="px-[16px] py-[12px] hover:bg-gray-100 transition-colors text-gray-500 rounded-l-lg">
                <span className="material-symbols-outlined">remove</span>
              </button>
              <input 
                className="w-16 h-12 text-center border-0 focus:ring-0 text-[16px] p-0 m-0 bg-transparent font-medium" 
                min="1" 
                type="number" 
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              />
              <button onClick={increaseQuantity} className="px-[16px] py-[12px] hover:bg-gray-100 transition-colors text-gray-500 rounded-r-lg">
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>
            <div className="flex flex-col gap-[16px]">
              <button onClick={handleAddToCart} className="w-full h-12 bg-[#F97316] text-white font-bold text-[14px] rounded-lg hover:bg-[#EA580C] transition-colors flex items-center justify-center gap-[8px] shadow-sm">
                <span className="material-symbols-outlined">shopping_bag</span>
                Comprar ahora
              </button>
              <button onClick={handleAddToCart} className="w-full h-12 bg-white text-[#0F172A] border border-gray-200 font-bold text-[14px] rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-[8px] shadow-sm">
                Añadir a la cesta
              </button>
            </div>
          </div>

          {/* Contact Expert / Need Help */}
          <div className="bg-[#F9FAFB] border border-gray-200 rounded-xl p-[24px] mb-[24px] flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-gray-50 border border-gray-200">
                <img src="/images/support_agent.png" alt="Support Agent" className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-[16px] font-black text-[#0F172A]">¿Necesitas ayuda?</h3>
                <p className="text-[14px] text-gray-500">Contacta con nuestro experto</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-2">
              <a href="#" className="flex items-center justify-center gap-2 py-2 px-4 bg-[#25D366] text-white rounded-lg text-[14px] font-bold hover:bg-[#20b958] transition-colors">
                <span className="material-symbols-outlined text-[18px]">chat</span>
                WhatsApp
              </a>
              <a href="tel:+34900000000" className="flex items-center justify-center gap-2 py-2 px-4 border border-gray-200 text-[#111827] rounded-lg text-[14px] font-bold bg-white shadow-sm hover:bg-gray-100 transition-colors">
                <span className="material-symbols-outlined text-[18px]">call</span>
                Llamar
              </a>
            </div>
          </div>

          {/* Trust Points */}
          <div className="flex flex-col gap-[16px] text-[14px] text-gray-500 mb-[32px]">
            <div className="flex items-center gap-[16px]">
              <span className="material-symbols-outlined text-outline">verified</span>
              Garantía de 2 años incluida
            </div>
            <div className="flex items-center gap-[16px]">
              <span className="material-symbols-outlined text-outline">local_shipping</span>
              Envío gratuito en 24/48h
            </div>
            <div className="flex items-center gap-[16px]">
              <span className="material-symbols-outlined text-outline">assignment_return</span>
              Devoluciones en 14 días
            </div>
          </div>

          {/* Frequently Bought Together (Mini Related Products) */}
          <div className="border-t border-gray-200 pt-[24px]">
            <h3 className="text-[16px] font-black text-[#0F172A] mb-[16px]">Frecuentemente comprados juntos</h3>
            <div className="flex flex-col gap-[12px]">
              {relatedProducts.slice(0, 3).map((prod) => (
                <Link key={`mini-${prod.id}`} href={`/product/${prod.slug}`} className="flex items-center gap-[12px] group">
                  <div className="w-16 h-16 rounded-md border border-gray-200 bg-white overflow-hidden flex-shrink-0 flex items-center justify-center p-1">
                    <img className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform" src={prod.imageUrl} alt={prod.name} />
                  </div>
                  <div className="flex flex-col flex-grow">
                    <span className="text-[12px] font-bold text-[#0F172A] line-clamp-2 group-hover:text-[#F97316] transition-colors">{prod.name}</span>
                    <span className="text-[14px] font-black text-[#0F172A] mt-1">{prod.totalPrice.toFixed(2)}€</span>
                  </div>
                  <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#F97316] hover:text-[#F97316] transition-colors flex-shrink-0">
                    <span className="material-symbols-outlined text-[16px]">add</span>
                  </button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Details Tabs */}
      <div className="mb-[64px]">
        <div className="border-b border-gray-200 flex overflow-x-auto whitespace-nowrap hide-scrollbar mb-[24px]">
          <button 
            onClick={() => setActiveTab('description')}
            className={`px-[24px] py-[12px] text-[14px] font-bold transition-colors ${activeTab === 'description' ? 'text-[#F97316] border-b-2 border-[#F97316]' : 'text-gray-500 hover:text-[#111827]'}`}
          >
            Descripción
          </button>
          <button 
            onClick={() => setActiveTab('specs')}
            className={`px-[24px] py-[12px] text-[14px] font-bold transition-colors ${activeTab === 'specs' ? 'text-[#F97316] border-b-2 border-[#F97316]' : 'text-gray-500 hover:text-[#111827]'}`}
          >
            Especificaciones técnicas
          </button>
          <button 
            onClick={() => setActiveTab('reviews')}
            className={`px-[24px] py-[12px] text-[14px] font-bold transition-colors ${activeTab === 'reviews' ? 'text-[#F97316] border-b-2 border-[#F97316]' : 'text-gray-500 hover:text-[#111827]'}`}
          >
            Reviews (24)
          </button>
        </div>
        
        <div className="max-w-none text-[16px] leading-[24px] text-[#111827]">
          {activeTab === 'description' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[40px]">
              <div>
                <h3 className="text-[24px] font-black mb-[16px] text-[#0F172A]">Rendimiento industrial para tu negocio</h3>
                <p className="mb-[24px]">{product.description}</p>
                <p>Equipado con los mejores componentes para asegurar que tu software de gestión funcione sin interrupciones durante los picos de trabajo.</p>
              </div>
              <div>
                <ul className="space-y-[16px]">
                  {product.features?.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-[16px]">
                      <span className="material-symbols-outlined text-[#F97316] mt-1">check</span>
                      <span><strong>Característica destacada:</strong> {feature}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-[16px]">
                    <span className="material-symbols-outlined text-[#F97316] mt-1">check</span>
                    <span><strong>Marca garantizada:</strong> Equipo original de la marca {product.brand}.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
          {activeTab === 'specs' && (
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full text-left text-[14px]">
                <tbody>
                  {product.features?.map((feature: string, idx: number) => (
                    <tr key={idx} className="border-b border-gray-200 last:border-0 hover:bg-[#F9FAFB] transition-colors">
                      <th className="py-4 px-6 font-black text-[#0F172A] w-1/3 bg-white border-r border-gray-200">Característica {idx + 1}</th>
                      <td className="py-4 px-6 text-gray-500">{feature}</td>
                    </tr>
                  ))}
                  <tr className="border-b border-gray-200 hover:bg-[#F9FAFB] transition-colors">
                    <th className="py-4 px-6 font-black text-[#0F172A] bg-white border-r border-gray-200">Fabricante</th>
                    <td className="py-4 px-6 text-gray-500">{product.brand}</td>
                  </tr>
                  <tr className="border-b border-gray-200 hover:bg-[#F9FAFB] transition-colors">
                    <th className="py-4 px-6 font-black text-[#0F172A] bg-white border-r border-gray-200">SKU</th>
                    <td className="py-4 px-6 text-gray-500">{product.id.toUpperCase()}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
          {activeTab === 'reviews' && (
            <div className="flex flex-col gap-6">
              <h3 className="text-[24px] font-black text-[#0F172A] mb-2">Reseñas detalladas</h3>
              <div className="border-b border-gray-200 pb-6">
                <div className="flex items-center gap-2 mb-2 text-[#F59E0B]">
                  <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                </div>
                <h4 className="font-bold text-[#0F172A]">Excelente máquina, muy robusta</h4>
                <p className="text-gray-500 text-[14px] mt-2">Compramos este equipo para nuestro restaurante y ha superado las expectativas. La pantalla responde súper rápido y no se calienta nada. Lo recomendaría a cualquier negocio que necesite rapidez.</p>
                <div className="text-[12px] text-outline mt-2">Por Carlos M. - Hace 2 semanas</div>
              </div>
              <div className="border-b border-gray-200 pb-6">
                <div className="flex items-center gap-2 mb-2 text-[#F59E0B]">
                  <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="material-symbols-outlined text-[18px]">star_half</span>
                </div>
                <h4 className="font-bold text-[#0F172A]">Buena relación calidad-precio</h4>
                <p className="text-gray-500 text-[14px] mt-2">El equipo es tal cual se describe. Llegó al día siguiente de pedirlo. La única pega es que pesa un poco más de lo esperado, pero una vez instalado en el mostrador no es un problema.</p>
                <div className="text-[12px] text-outline mt-2">Por Laura G. - Hace 1 mes</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Customer Feedback Summary Section */}
      <section className="mb-[64px] bg-white border border-gray-200 rounded-xl p-[32px] md:p-[48px] shadow-sm">
        <h2 className="text-[24px] font-black text-[#0F172A] mb-[32px] text-center">Opiniones de clientes</h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-[48px] md:gap-[80px]">
          {/* Average Score */}
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center text-[#F59E0B] mb-2">
              <span className="material-symbols-outlined text-[32px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined text-[32px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined text-[32px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined text-[32px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined text-[32px]">star_half</span>
            </div>
            <p className="text-[48px] font-black text-[#0F172A] leading-none">4.8</p>
            <p className="text-[14px] text-gray-500 mt-2">Basado en 24 opiniones</p>
          </div>
          
          {/* Rating Bars */}
          <div className="w-full max-w-[300px] flex flex-col gap-3">
            {[
              { stars: 5, pct: 80, count: 19 },
              { stars: 4, pct: 15, count: 4 },
              { stars: 3, pct: 5, count: 1 },
              { stars: 2, pct: 0, count: 0 },
              { stars: 1, pct: 0, count: 0 }
            ].map((row) => (
              <div key={row.stars} className="flex items-center gap-3 text-[14px]">
                <div className="flex items-center gap-1 w-12 text-gray-500 font-medium">
                  {row.stars} <span className="material-symbols-outlined text-[14px] text-[#F59E0B]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                </div>
                <div className="flex-grow h-2 bg-gray-50-high rounded-full overflow-hidden">
                  <div className="h-full bg-[#F59E0B] rounded-full" style={{ width: `${row.pct}%` }}></div>
                </div>
                <div className="w-8 text-right text-gray-500">{row.count}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-[32px] text-center">
          <button className="px-[24px] py-[12px] bg-[#F97316] text-white font-bold rounded-lg hover:bg-[#EA580C] transition-colors shadow-sm">
            Leer todas las opiniones
          </button>
        </div>
      </section>

      {/* Full Width Values Banner */}
      <section className="mb-[64px] relative rounded-2xl overflow-hidden shadow-md">
        <div className="absolute inset-0 z-0">
          <img src="/images/store_banner.png" alt="Interior de la tienda" className="w-full h-full object-cover" />
          {/* Gradient Overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent"></div>
        </div>
        <div className="relative z-10 px-[32px] md:px-[64px] py-[64px] md:py-[96px] text-white flex flex-col items-start w-full max-w-[800px]">
          <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
            <span className="material-symbols-outlined text-[20px]">storefront</span>
            <span className="font-bold tracking-widest uppercase text-[12px]">Digital World Ecommerce</span>
          </div>
          <h2 className="text-[40px] md:text-[64px] font-bold leading-[1.1] mb-[16px] uppercase tracking-tight">
            Cercanía<br />Calidad<br />Sostenibilidad
          </h2>
          <div className="flex items-center gap-2 mt-4 text-[16px] md:text-[18px] opacity-90">
            <span className="material-symbols-outlined">location_on</span>
            Envíos a toda la península
            <span className="mx-2">•</span>
            <span className="material-symbols-outlined">verified</span>
            Expertos en Retail
          </div>
        </div>
      </section>

      {/* Quality Banner */}
      <div className="w-full rounded-2xl overflow-hidden mb-[40px] relative">
        <img src="/images/store_banner.png" alt="POS Solutions Store" className="w-full h-64 md:h-80 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111827]/90 to-transparent flex flex-col justify-center p-8 md:p-16">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/30 text-white px-4 py-1.5 rounded-full text-xs font-bold w-fit mb-6">
            <span className="material-symbols-outlined text-[16px]">storefront</span>
            RETAIL, NOW Y ESTÁNDAR
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">
            CERCANÍA<br/>CALIDAD<br/>SOSTENIBILIDAD
          </h2>
          <div className="flex items-center gap-6 text-white text-sm font-medium">
            <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">local_shipping</span> Envíos a toda la península</span>
            <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[16px]">verified_user</span> Expertos en Retail</span>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mb-[64px]">
        <h2 className="text-[24px] font-black text-[#0F172A] mb-[24px]">Productos relacionados</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-[24px]">
          {relatedProducts.map((prod) => (
            <div key={prod.id} className="bg-white border border-gray-200 rounded-xl p-[16px] flex flex-col group hover:shadow-lg transition-shadow duration-300">
              <Link href={`/product/${prod.slug}`} className="block aspect-square bg-gray-50 mb-[16px] rounded-lg overflow-hidden p-4">
                <img className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300" src={prod.imageUrl} alt={prod.name} />
              </Link>
              <span className="text-[12px] text-gray-500 mb-[8px] uppercase font-medium">{prod.categorySlug}</span>
              <Link href={`/product/${prod.slug}`}>
                <h3 className="text-[14px] font-bold text-[#0F172A] mb-[8px] line-clamp-2 hover:text-[#F97316] transition-colors">{prod.name}</h3>
              </Link>
              <p className="text-[16px] font-black text-[#0F172A] mt-auto">{prod.totalPrice.toFixed(2)}€</p>
              <Link href={`/product/${prod.slug}`} className="mt-[16px] w-full py-[8px] bg-[#F97316] text-white rounded font-bold text-[14px] hover:bg-[#EA580C] transition-colors text-center block">
                Ver detalles
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
