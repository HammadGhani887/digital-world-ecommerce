import Link from "next/link";
import { getProductBySlug } from "@/lib/api";
import { notFound } from "next/navigation";
import AddToCartForm from "@/components/AddToCartForm";
import { getDictionary } from "@/lib/dictionary";
import { cookies, headers } from "next/headers";

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cookieStore = await cookies();
  const langCookie = cookieStore.get('NEXT_LOCALE')?.value;
  const headersList = await headers();
  const acceptLanguage = headersList.get('accept-language');
  let lang: 'en' | 'es' = 'es';
  if (langCookie === 'en' || langCookie === 'es') {
    lang = langCookie;
  } else if (acceptLanguage && acceptLanguage.toLowerCase().startsWith('en')) {
    lang = 'en';
  }

  const product = await getProductBySlug(slug);
  const dict = await getDictionary(lang);
  
  if (!product) {
    notFound();
  }

  return (
    <div className="flex-grow w-full bg-[#F8FAFC]">
      <div className="container mx-auto px-4 lg:px-8 py-8 max-w-[1280px]">
        
        {/* Breadcrumbs */}
        <div className="text-sm font-medium text-on-surface-variant mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-[#0EA5E9] transition-colors">{dict.product.home || "Inicio"}</Link>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <Link href={`/category/${product.categorySlug}`} className="hover:text-[#0EA5E9] transition-colors capitalize">{product.categorySlug}</Link>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <span className="text-[#0F172A]">{product.name}</span>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Product Gallery (Left Column) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Main Image Card */}
            <div className="bg-white border border-outline-variant/20 rounded-2xl overflow-hidden w-full aspect-square md:aspect-[4/3] flex items-center justify-center p-8 shadow-sm">
              <img 
                src={product.imageUrl || "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800"} 
                alt={product.name} 
                className="w-full h-full object-contain mix-blend-multiply" 
              />
            </div>
            
            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <button key={i} className="bg-white border border-outline-variant/20 hover:border-[#0EA5E9] hover:shadow-md transition-all rounded-xl overflow-hidden aspect-square p-2 flex items-center justify-center cursor-pointer">
                  <img src={product.imageUrl} alt="thumbnail" className="w-full h-full object-cover mix-blend-multiply opacity-70 hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>

            {/* Description & Specs below image on desktop */}
            <div className="mt-8 bg-white rounded-2xl p-8 border border-outline-variant/10 shadow-sm">
              <h2 className="text-xl font-bold text-[#0F172A] mb-4 border-b border-outline-variant/30 pb-2">Descripción del Producto</h2>
              <p className="text-base text-on-surface-variant leading-relaxed mb-8">
                {product.description}
              </p>
              
              <h2 className="text-xl font-bold text-[#0F172A] mb-4 border-b border-outline-variant/30 pb-2">Especificaciones Técnicas</h2>
              <table className="w-full text-left text-sm">
                <tbody>
                  {product.features.map((feature: string, idx: number) => (
                    <tr key={idx} className="border-b border-outline-variant/20 last:border-0 hover:bg-[#F8FAFC] transition-colors">
                      <td className="py-3 px-4 font-medium text-[#0F172A] w-1/3 bg-gray-50/50 rounded-l-lg">{dict.product.feature} {idx + 1}</td>
                      <td className="py-3 px-4 text-on-surface-variant flex items-center gap-2">
                        <span className="material-symbols-outlined text-[18px] text-[#F59E0B]">check_circle</span>
                        {feature}
                      </td>
                    </tr>
                  ))}
                  <tr className="border-b border-outline-variant/20 last:border-0 hover:bg-[#F8FAFC] transition-colors">
                    <td className="py-3 px-4 font-medium text-[#0F172A] bg-gray-50/50 rounded-l-lg">{dict.product.brand}</td>
                    <td className="py-3 px-4 text-on-surface-variant flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-[#F59E0B]">stars</span>
                      {product.brand}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Product Info & Action (Right Column - Sticky) */}
          <div className="lg:col-span-5 flex flex-col lg:sticky lg:top-28">
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg border border-outline-variant/10 flex flex-col">
              
              {/* Brand & Stock */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9]">{product.brand}</span>
                <span className="flex items-center gap-1 text-xs font-bold text-[#10B981] bg-[#10B981]/10 px-3 py-1 rounded-full">
                  <span className="material-symbols-outlined text-[14px]">bolt</span>
                  {dict.product.in_stock || "Stock Disponible 24/48h"}
                </span>
              </div>
              
              {/* Title */}
              <h1 className="text-2xl md:text-3xl font-black text-[#0F172A] leading-tight mb-2">{product.name}</h1>
              
              {/* Reviews summary */}
              <div className="flex items-center gap-2 mb-6 text-sm">
                <div className="flex text-[#F59E0B]">
                  {[1,2,3,4,5].map(i => <span key={i} className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}} translate="no">star</span>)}
                </div>
                <span className="font-medium text-[#0F172A]">5.0</span>
                <span className="text-on-surface-variant underline cursor-pointer">(24 valoraciones)</span>
              </div>

              <div className="text-sm font-medium text-on-surface-variant mb-6 pb-6 border-b border-outline-variant/20">
                {dict.product.sku}: <span className="text-[#0F172A]">{product.id.toUpperCase()}</span>
              </div>
              
              {/* Price */}
              <div className="mb-8">
                <div className="flex items-end gap-3">
                  <div className="text-4xl font-black text-[#0F172A]">{product.totalPrice.toFixed(2)} €</div>
                  <div className="text-sm font-medium text-on-surface-variant mb-1 line-through">
                    {(product.totalPrice * 1.25).toFixed(2)} €
                  </div>
                </div>
                <div className="text-xs font-medium text-on-surface-variant mt-1">Impuestos e IVA incluidos. Envío calculado en el carrito.</div>
              </div>
              
              {/* Purchase Actions */}
              <AddToCartForm product={product} />
              
              {/* Trust Badges Premium */}
              <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-outline-variant/20">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0EA5E9]/10 flex items-center justify-center flex-shrink-0 text-[#0EA5E9]">
                    <span className="material-symbols-outlined text-[20px]">local_shipping</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0F172A] mb-0.5">Envío Gratis</h4>
                    <p className="text-[11px] text-on-surface-variant leading-tight">Envíos 24/48h a península</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0EA5E9]/10 flex items-center justify-center flex-shrink-0 text-[#0EA5E9]">
                    <span className="material-symbols-outlined text-[20px]">verified_user</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0F172A] mb-0.5">2 Años Garantía</h4>
                    <p className="text-[11px] text-on-surface-variant leading-tight">Garantía in-situ incluida</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 mt-2">
                  <div className="w-10 h-10 rounded-full bg-[#0EA5E9]/10 flex items-center justify-center flex-shrink-0 text-[#0EA5E9]">
                    <span className="material-symbols-outlined text-[20px]">support_agent</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0F172A] mb-0.5">Soporte Técnico</h4>
                    <p className="text-[11px] text-on-surface-variant leading-tight">Ayuda telefónica VIP</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 mt-2">
                  <div className="w-10 h-10 rounded-full bg-[#0EA5E9]/10 flex items-center justify-center flex-shrink-0 text-[#0EA5E9]">
                    <span className="material-symbols-outlined text-[20px]">lock</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0F172A] mb-0.5">Pago Seguro</h4>
                    <p className="text-[11px] text-on-surface-variant leading-tight">Tarjeta, Bizum o Transf.</p>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}