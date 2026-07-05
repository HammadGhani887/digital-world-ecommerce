"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AccountSidebar() {
  const pathname = usePathname();
  const menuItems = [
    { label: 'Panel de Control', href: '/mi-cuenta', icon: 'dashboard' },
    { label: 'Mis Pedidos y Hardware', href: '/mi-cuenta/pedidos', icon: 'receipt_long' },
    { label: 'Gestión de Garantías', href: '/mi-cuenta/garantias', icon: 'verified' },
    { label: 'Licencias de Software', href: '/mi-cuenta/licencias', icon: 'vpn_key' },
    { label: 'Formación', href: '/mi-cuenta/formacion', icon: 'school' },
    { label: 'Mantenimiento', href: '/mi-cuenta/mantenimiento', icon: 'build' },
    { label: 'Suscripción', href: '/mi-cuenta/suscripcion', icon: 'card_membership' },
    { label: 'Soporte', href: '/support', icon: 'support_agent' },
  ];

  return (
    <aside className="w-64 min-h-screen p-sm bg-surface-container-lowest border-r border-outline-variant text-on-surface flex flex-col gap-md">
      <div className="font-headline-md text-headline-md text-primary font-bold px-xs py-2 flex items-center gap-xs">
        <span className="material-symbols-outlined text-secondary">account_circle</span>
        Mi Cuenta
      </div>
      <nav className="flex flex-col gap-1">
        {menuItems.map((item, idx) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={idx} 
              href={item.href} 
              className={`flex items-center gap-sm px-sm py-2 rounded-lg font-label-sm text-label-sm transition-all ${
                isActive 
                  ? 'bg-secondary text-on-secondary shadow-sm font-semibold' 
                  : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
