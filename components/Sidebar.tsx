import Link from "next/link";

export default function Sidebar({ currentCategory, currentSub }: { currentCategory: string, currentSub?: string }) {
  const categories = [
    { name: "POS Terminals", slug: "terminales" },
    { name: "Thermal Printers", slug: "impresoras" },
    { name: "Barcode Scanners", slug: "lectores" },
    { name: "Cash Drawers", slug: "accesorios" },
    { name: "POS Software", slug: "software" },
  ];

  return (
    <>
      <div className="flex items-center justify-between border-b border-outline-variant pb-xs">
        <h2 className="font-headline-md text-headline-md text-primary" style={{ fontSize: '18px', lineHeight: '24px' }}>Filtros</h2>
        <button className="font-label-sm text-label-sm text-tertiary-fixed-dim hover:underline">Limpiar</button>
      </div>
      
      {/* Categories */}
      <div className="flex flex-col gap-xs">
        <h3 className="font-label-sm text-label-sm text-on-surface font-bold">Categorías</h3>
        <ul className="flex flex-col gap-2">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link 
                href={`/category/${c.slug}`}
                className={`font-body-md text-body-md transition-colors ${currentCategory === c.slug ? 'font-bold text-secondary' : 'text-on-surface-variant hover:text-on-surface'}`}
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      
      {/* Filter Group: Marca */}
      <div className="flex flex-col gap-xs pt-sm border-t border-outline-variant">
        <h3 className="font-label-sm text-label-sm text-on-surface font-bold">Marca</h3>
        <label className="flex items-center gap-2 cursor-pointer group">
          <input className="rounded border-outline-variant text-secondary focus:ring-secondary cursor-pointer" type="checkbox"/>
          <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-surface transition-colors">Epson</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer group">
          <input className="rounded border-outline-variant text-secondary focus:ring-secondary cursor-pointer" type="checkbox"/>
          <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-surface transition-colors">Posiflex</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer group">
          <input className="rounded border-outline-variant text-secondary focus:ring-secondary cursor-pointer" type="checkbox"/>
          <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-surface transition-colors">Seypos</span>
        </label>
      </div>

      {/* Filter Group: Precio */}
      <div className="flex flex-col gap-xs pt-sm border-t border-outline-variant">
        <h3 className="font-label-sm text-label-sm text-on-surface font-bold">Precio Rango</h3>
        <div className="flex items-center gap-2">
          <input type="number" placeholder="Min" className="w-full h-10 rounded border-outline-variant text-body-md focus:border-secondary focus:ring-1 focus:ring-secondary px-2" />
          <span className="text-on-surface-variant">-</span>
          <input type="number" placeholder="Max" className="w-full h-10 rounded border-outline-variant text-body-md focus:border-secondary focus:ring-1 focus:ring-secondary px-2" />
        </div>
      </div>
    </>
  );
}
