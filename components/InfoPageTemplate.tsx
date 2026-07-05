"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface InfoPageTemplateProps {
  title: string;
  children: React.ReactNode;
}

export default function InfoPageTemplate({ title, children }: InfoPageTemplateProps) {
  const pathname = usePathname();

  const links = [
    { name: "TicketBAI", href: "/ticketbai" },
    { name: "Return Policy", href: "/return-policy" },
    { name: "Shipping Information", href: "/shipping" },
    { name: "Payment Methods", href: "/payment-methods" },
    { name: "FAQ", href: "/faq" },
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Cookie Policy", href: "/cookie-policy" },
    { name: "Legal Notice", href: "/legal-notice" },
  ];

  return (
    <div className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-12 py-12">
      <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 sticky top-24">
            <h3 className="text-[18px] font-bold text-primary mb-4 pb-2 border-b border-outline-variant/50">Information</h3>
            <ul className="flex flex-col gap-2">
              {links.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link 
                      href={link.href}
                      className={`block px-4 py-2 rounded-lg text-[15px] font-medium transition-colors ${
                        isActive 
                          ? "bg-secondary/10 text-secondary" 
                          : "text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-grow min-w-0">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 md:p-12 shadow-sm">
            <h1 className="text-[32px] md:text-[40px] font-bold text-primary mb-8">{title}</h1>
            <div className="prose prose-slate max-w-none text-on-surface-variant">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
