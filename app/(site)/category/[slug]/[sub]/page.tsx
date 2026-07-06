import { getProductsByCategory } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import { getDictionary } from "@/lib/dictionary";
import { cookies, headers } from "next/headers";

export default async function SubCategoryPage({ params }: { params: Promise<{ slug: string, sub: string }> }) {
  const { slug, sub } = await params;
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

  const products = (await getProductsByCategory(slug)).data.filter(p => p.subCategorySlug === sub);
  const dict = await getDictionary(lang);
  
  return (
    <div className="flex-grow w-full max-w-7xl mx-auto px-4 md:px-12 py-10 flex flex-col gap-6">
      
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-gray-500 text-xs">
        <Link href="/" className="hover:text-secondary transition-colors">{dict.category.home}</Link>
        <span>&gt;</span>
        <Link href={`/category/${slug}`} className="hover:text-secondary transition-colors capitalize">{slug}</Link>
        <span>&gt;</span>
        <span className="font-bold text-primary capitalize">{sub}</span>
      </nav>

      {/* Page Header */}
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl md:text-3xl font-bold text-primary capitalize">{dict.category.equipment_for}{sub}</h1>
        <p className="text-gray-600 max-w-3xl">{dict.category.desc_prefix}{sub}{dict.category.desc_suffix}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-4 items-start">
        {/* Sidebar */}
        <div className="md:col-span-3">
          <Sidebar currentCategory={slug} currentSub={sub} />
        </div>
        
        <div className="md:col-span-9 flex flex-col gap-6">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded border border-gray-200">
            <span className="text-sm text-gray-600">{dict.category.showing} <strong>{products.length}</strong> {dict.category.products}</span>
            <div className="flex items-center gap-2 text-sm">
              <label htmlFor="sort" className="text-gray-600">{dict.category.sort_by}</label>
              <select id="sort" className="border border-gray-300 rounded px-2 py-1 outline-none focus:border-secondary">
                <option>{dict.category.sort_relevance}</option>
                <option>{dict.category.sort_price_asc}</option>
                <option>{dict.category.sort_price_desc}</option>
              </select>
            </div>
          </div>
          
          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.length > 0 ? (
              products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center text-gray-500">
                {dict.category.no_sub_products}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}