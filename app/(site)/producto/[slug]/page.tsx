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
    <div className="flex-grow w-full max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop py-lg">
      {/* Breadcrumbs */}
      <div className="text-label-sm font-label-sm text-on-surface-variant mb-md flex items-center gap-xs">
        <Link href="/" className="hover:text-secondary transition-colors">{dict.product.home || "Inicio"}</Link>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <Link href={`/category/${product.categorySlug}`} className="hover:text-secondary transition-colors capitalize">{product.categorySlug}</Link>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <span className="text-on-background font-medium capitalize">{product.name}</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        
        {/* Product Gallery (Left Column) */}
        <div className="md:col-span-7 flex flex-col gap-sm">
          {/* Main Image */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden w-full aspect-square md:aspect-[4/3] flex items-center justify-center p-md">
            <img 
              src={product.imageUrl || "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800"} 
              alt={product.name} 
              className="w-full h-full object-contain mix-blend-multiply" 
            />
          </div>
          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-sm">
            {[1,2,3,4].map((i) => (
              <button key={i} className="bg-surface-container-lowest border border-outline-variant hover:border-secondary transition-colors rounded-lg overflow-hidden aspect-square p-xs flex items-center justify-center cursor-pointer">
                <img src={product.imageUrl} alt="thumbnail" className="w-full h-full object-cover mix-blend-multiply opacity-80 hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        </div>
        
        {/* Product Info & Action (Right Column) */}
        <div className="md:col-span-5 flex flex-col pt-sm md:pt-0">
          {/* Title & SKU */}
          <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline-lg-mobile md:font-headline-lg text-on-background mb-xs">{product.name}</h1>
          <div className="flex items-center gap-sm mb-md">
            <span className="text-label-sm font-label-sm text-on-surface-variant">{dict.product.sku} {product.id.toUpperCase()}</span>
            <span className="flex items-center gap-base text-label-sm font-label-sm text-[#16a34a] bg-[#dcfce7] px-2 py-1 rounded-full">
              <span className="material-symbols-outlined text-[16px]">check_circle</span>
              {dict.product.in_stock || "En Stock"}
            </span>
          </div>
          
          {/* Price */}
          <div className="mb-lg border-b border-outline-variant pb-md">
            <div className="text-price-lg font-price-lg text-primary">{product.totalPrice.toFixed(2)} €</div>
            <div className="text-caption font-caption text-on-surface-variant">IVA incluido</div>
          </div>
          
          {/* Description */}
          <div className="mb-lg">
            <p className="text-body-md font-body-md text-on-surface-variant mb-md">
              {product.description}
            </p>
            
            {/* Specs Table */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden">
              <table className="w-full text-left text-body-md font-body-md">
                <tbody>
                  {product.features.map((feature: string, idx: number) => (
                    <tr key={idx} className="border-b border-outline-variant last:border-0">
                      <th className="py-sm px-md font-medium text-on-background w-1/3 bg-surface-container-low">{dict.product.feature} {idx + 1}</th>
                      <td className="py-sm px-md text-on-surface-variant">{feature}</td>
                    </tr>
                  ))}
                  <tr className="border-b border-outline-variant last:border-0">
                    <th className="py-sm px-md font-medium text-on-background bg-surface-container-low">{dict.product.brand}</th>
                    <td className="py-sm px-md text-on-surface-variant">{product.brand}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Purchase Actions */}
          <AddToCartForm product={product} />
          
          {/* Trust Badges */}
          <div className="bg-surface-container-low rounded-lg p-md flex flex-col gap-sm border border-outline-variant mt-sm">
            <div className="flex items-center gap-sm text-label-sm font-label-sm text-on-background">
              <span className="material-symbols-outlined text-primary">local_shipping</span>
              <span>{dict.product.free_shipping || "Envío gratuito en Península (24/48h)"}</span>
            </div>
            <div className="flex items-center gap-sm text-label-sm font-label-sm text-on-background">
              <span className="material-symbols-outlined text-primary">verified_user</span>
              <span>{dict.product.warranty || "3 años de garantía in-situ"}</span>
            </div>
            <div className="flex items-center gap-sm text-label-sm font-label-sm text-on-background">
              <span className="material-symbols-outlined text-primary">support_agent</span>
              <span>Soporte técnico telefónico incluido</span>
            </div>
            <div className="mt-xs pt-sm border-t border-outline-variant flex items-center gap-sm opacity-60 grayscale">
              <span className="material-symbols-outlined text-[28px]">credit_card</span>
              <span className="material-symbols-outlined text-[28px]">account_balance</span>
              <span className="text-caption font-caption font-bold">BIZUM</span>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}