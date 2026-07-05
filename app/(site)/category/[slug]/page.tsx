import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getProductsByCategory, Product } from "@/lib/api";
import { getDictionary } from "@/lib/dictionary";
import Sidebar from "@/components/Sidebar";

import Pagination from "@/components/Pagination";
import { cookies, headers } from "next/headers";

export default async function CategoryPage({ 
  params, 
  searchParams 
}: { 
  params: Promise<{ slug: string }>,
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}) {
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

  const resolvedSearchParams = await searchParams;
  const pageParam = resolvedSearchParams?.page;
  const currentPage = typeof pageParam === 'string' ? parseInt(pageParam, 10) : 1;
  const limit = 2; // Lowered to 2 so we can see pagination with dummy data
  const offset = (Math.max(1, currentPage) - 1) * limit;

  const { data: products, total } = await getProductsByCategory(slug, limit, offset);
  const totalPages = Math.ceil(total / limit);

  const dict = await getDictionary(lang);
  
  return (
    <main className="flex-grow w-full max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop py-lg flex flex-col gap-md">
      
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-on-surface-variant font-caption text-caption">
        <Link href="/" className="hover:text-secondary transition-colors">{dict.category.home}</Link>
        <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>chevron_right</span>
        <span className="font-bold text-on-surface capitalize">{slug}</span>
      </nav>

      {/* Page Header */}
      <div className="flex flex-col gap-sm">
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary capitalize">
          {dict.category.equipment_for}{slug}
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
          {dict.category.desc_prefix}{slug}{dict.category.desc_suffix}
        </p>
        
        {/* Sibling Categories Pills */}
        <div className="flex items-center gap-sm mt-xs overflow-x-auto hide-scrollbar py-2">
          <Link href={`/category/${slug}/restaurante`} className="whitespace-nowrap px-4 py-1.5 rounded-full border border-outline-variant text-on-surface hover:border-secondary hover:text-secondary transition-colors font-label-sm text-label-sm bg-surface-container-lowest">Restaurante</Link>
          <Link href={`/category/${slug}/comercio`} className="whitespace-nowrap px-4 py-1.5 rounded-full border border-outline-variant text-on-surface hover:border-secondary hover:text-secondary transition-colors font-label-sm text-label-sm bg-surface-container-lowest">Comercio</Link>
          <Link href={`/category/${slug}/quiosco`} className="whitespace-nowrap px-4 py-1.5 rounded-full border border-outline-variant text-on-surface hover:border-secondary hover:text-secondary transition-colors font-label-sm text-label-sm bg-surface-container-lowest">Quiosco</Link>
        </div>
      </div>

      {/* Layout Grid: Sidebar + Product Grid */}
      <div className="flex flex-col lg:flex-row gap-gutter mt-sm items-start">
        {/* Sidebar (Filters) */}
        <aside className="w-full lg:w-[280px] flex-shrink-0 flex flex-col gap-md bg-surface-container-lowest border border-outline-variant rounded p-sm md:p-md">
          <Sidebar currentCategory={slug} />
        </aside>
        
        {/* Product Grid Area */}
        <div className="flex-grow flex flex-col gap-md w-full">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-sm bg-surface-container-lowest p-sm rounded border border-outline-variant">
            <span className="font-body-md text-body-md text-on-surface-variant">{dict.category.showing} <strong>{total}</strong> {dict.category.products}</span>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="font-label-sm text-label-sm text-on-surface-variant">{dict.category.sort_by}</label>
              <select id="sort" className="h-10 rounded border-outline-variant text-body-md focus:border-secondary focus:ring-1 focus:ring-secondary bg-transparent pr-8">
                <option>{dict.category.sort_relevance}</option>
                <option>{dict.category.sort_price_asc}</option>
                <option>{dict.category.sort_price_desc}</option>
              </select>
            </div>
          </div>
          
          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-gutter">
            {products.length > 0 ? (
              products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center text-on-surface-variant">
                {dict.category.no_products}
              </div>
            )}
          </div>
          
          {/* Pagination */}
          {products.length > 0 && (
            <Pagination currentPage={currentPage} totalPages={totalPages} useLinks={true} />
          )}
        </div>
      </div>
    </main>
  );
}