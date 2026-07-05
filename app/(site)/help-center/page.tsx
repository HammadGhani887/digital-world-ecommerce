"use client";

import Link from "next/link";

const categories = [
  { id: 1, title: "Getting Started", icon: "rocket_launch", count: 12 },
  { id: 2, title: "Hardware Setup", icon: "devices", count: 24 },
  { id: 3, title: "Software & POS", icon: "point_of_sale", count: 18 },
  { id: 4, title: "Billing & Account", icon: "credit_card", count: 9 },
  { id: 5, title: "Troubleshooting", icon: "build", count: 35 },
  { id: 6, title: "API Integrations", icon: "api", count: 7 },
];

const popularArticles = [
  "How to configure your new Seypos Terminal",
  "Resolving 'Printer Not Found' errors",
  "Understanding TicketBAI compliance in Basque Country",
  "How to update your POS software to the latest version",
  "Setting up multi-store inventory management"
];

export default function HelpCenterPage() {
  return (
    <div className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-12 py-16 flex flex-col gap-12">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto flex flex-col gap-6">
        <h1 className="text-[40px] md:text-[56px] leading-tight font-bold text-primary">How can we help you?</h1>
        <p className="text-[18px] text-on-surface-variant">Search our knowledge base for guides, tutorials, and troubleshooting articles.</p>
        <div className="relative w-full max-w-2xl mx-auto mt-4">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[24px]">search</span>
          <input 
            type="text" 
            placeholder="Search for articles, keywords, or topics..." 
            className="w-full pl-12 pr-4 py-4 bg-surface-container-lowest border-2 border-outline-variant rounded-full focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all text-[16px] shadow-sm"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-secondary text-on-secondary px-6 py-2 rounded-full font-bold hover:bg-secondary/90 transition-colors">
            Search
          </button>
        </div>
      </div>

      {/* Categories Grid */}
      <div>
        <h2 className="text-[24px] font-bold text-primary mb-6">Browse by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link href="#" key={cat.id} className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 hover:shadow-md hover:border-secondary/50 transition-all group flex flex-col gap-4 items-start">
              <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[24px]">{cat.icon}</span>
              </div>
              <div>
                <h3 className="text-[18px] font-bold text-primary group-hover:text-secondary transition-colors">{cat.title}</h3>
                <p className="text-[14px] text-on-surface-variant mt-1">{cat.count} articles</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Popular Articles */}
      <div className="bg-surface-container-low rounded-2xl p-8 md:p-10 border border-outline-variant/50">
        <h2 className="text-[24px] font-bold text-primary mb-6 flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary">trending_up</span>
          Popular Articles
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {popularArticles.map((article, idx) => (
            <li key={idx}>
              <Link href="#" className="flex items-start gap-3 py-2 text-on-surface hover:text-secondary transition-colors group">
                <span className="material-symbols-outlined text-outline-variant group-hover:text-secondary text-[20px] mt-0.5">article</span>
                <span className="text-[16px] font-medium leading-tight">{article}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Contact Support CTA */}
      <div className="text-center mt-4">
        <p className="text-[16px] text-on-surface-variant mb-4">Can't find what you're looking for?</p>
        <Link href="/support" className="inline-flex items-center gap-2 bg-primary text-on-primary px-8 py-3 rounded-full font-bold hover:bg-primary/90 transition-colors shadow-sm">
          <span className="material-symbols-outlined">support_agent</span>
          Contact Technical Support
        </Link>
      </div>
    </div>
  );
}
