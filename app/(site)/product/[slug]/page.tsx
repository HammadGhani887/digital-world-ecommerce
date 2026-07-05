import Link from "next/link";
import { getProductBySlug, DUMMY_PRODUCTS } from "@/lib/api";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dictionary";
import { cookies, headers } from "next/headers";
import ProductDetailsContent from "@/components/product/ProductDetailsContent";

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

  // Get 4 dummy related products (exclude current)
  const relatedProducts = DUMMY_PRODUCTS.filter(p => p.id !== product.id).slice(0, 4);

  return <ProductDetailsContent product={product} relatedProducts={relatedProducts} />;
}