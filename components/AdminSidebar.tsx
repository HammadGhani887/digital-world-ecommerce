import Link from "next/link";

export default function AdminSidebar() {
  const menuItems = [
    { label: 'Dashboard', href: '/admin' },
    { label: 'Productos', href: '/admin/productos' },
    { label: 'Categorías', href: '/admin/categorias' },
    { label: 'Pedidos', href: '/admin/pedidos' },
    { label: 'Clientes', href: '/admin/clientes' },
    { label: 'Promociones', href: '/admin/promociones' },
    { label: 'Banners CMS', href: '/admin/banners' },
    { label: 'Blog', href: '/admin/blog' },
    { label: 'Reportes', href: '/admin/reportes' },
    { label: 'Configuración', href: '/admin/configuracion' },
    { label: 'B2B', href: '/admin/b2b' },
    { label: 'Tickets', href: '/admin/tickets' },
    { label: 'Presupuestos', href: '/admin/presupuestos' },
    { label: 'Citas', href: '/admin/citas' },
    { label: 'Suscripciones', href: '/admin/suscripciones' },
    { label: 'Garantías', href: '/admin/garantias' },
    { label: 'Centro de Ayuda', href: '/admin/centro-de-ayuda' },
    { label: 'Auditoría', href: '/admin/auditoria' },
  ];

  return (
    <aside className="w-64 min-h-screen p-4 bg-primary text-offwhite border-r border-gray-800">
      <div className="font-bold text-lg mb-6 px-2 text-secondary">Admin Panel</div>
      <nav className="space-y-1 h-[calc(100vh-100px)] overflow-y-auto">
        {menuItems.map((item, idx) => (
          <Link key={idx} href={item.href} className="block px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-gray-800 text-gray-300 hover:text-white">
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
