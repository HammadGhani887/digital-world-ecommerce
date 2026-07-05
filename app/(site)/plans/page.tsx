"use client";

export default function PlansPage() {
  return (
    <div className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-12 py-16 flex flex-col gap-12">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-[40px] md:text-[48px] font-bold text-primary mb-6">Choose Your POS Software Plan</h1>
        <p className="text-[18px] text-on-surface-variant">Simple, transparent pricing that grows with your business. All plans include 24/7 basic support and free updates.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Basic Plan */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 flex flex-col hover:border-secondary/50 hover:shadow-md transition-all">
          <h2 className="text-[24px] font-bold text-primary mb-2">Starter</h2>
          <p className="text-on-surface-variant text-[14px] mb-6 min-h-[40px]">Essential features for single-location small businesses.</p>
          <div className="mb-6">
            <span className="text-[48px] font-bold text-primary">€29</span>
            <span className="text-on-surface-variant">/month</span>
          </div>
          <button className="w-full bg-surface-container-high text-primary border border-outline-variant py-3 rounded-lg font-bold hover:bg-surface-container-highest transition-colors mb-8">
            Start Free Trial
          </button>
          <ul className="flex flex-col gap-4 text-[15px]">
            <li className="flex items-center gap-3"><span className="material-symbols-outlined text-green-600">check_circle</span> 1 Terminal License</li>
            <li className="flex items-center gap-3"><span className="material-symbols-outlined text-green-600">check_circle</span> Basic Sales Reporting</li>
            <li className="flex items-center gap-3"><span className="material-symbols-outlined text-green-600">check_circle</span> Email Support</li>
            <li className="flex items-center gap-3 text-outline-variant"><span className="material-symbols-outlined">cancel</span> Inventory Management</li>
            <li className="flex items-center gap-3 text-outline-variant"><span className="material-symbols-outlined">cancel</span> Multi-store Sync</li>
          </ul>
        </div>

        {/* Pro Plan */}
        <div className="bg-secondary/5 border-2 border-secondary rounded-2xl p-8 flex flex-col shadow-lg relative transform md:-translate-y-4">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-secondary text-on-secondary px-4 py-1 rounded-full text-[12px] font-bold uppercase tracking-wider">
            Most Popular
          </div>
          <h2 className="text-[24px] font-bold text-primary mb-2">Professional</h2>
          <p className="text-on-surface-variant text-[14px] mb-6 min-h-[40px]">Advanced tools for growing restaurants and retail stores.</p>
          <div className="mb-6">
            <span className="text-[48px] font-bold text-primary">€59</span>
            <span className="text-on-surface-variant">/month</span>
          </div>
          <button className="w-full bg-secondary text-on-secondary py-3 rounded-lg font-bold hover:bg-secondary/90 transition-colors shadow-sm mb-8">
            Start Free Trial
          </button>
          <ul className="flex flex-col gap-4 text-[15px]">
            <li className="flex items-center gap-3"><span className="material-symbols-outlined text-green-600">check_circle</span> Up to 3 Terminals</li>
            <li className="flex items-center gap-3"><span className="material-symbols-outlined text-green-600">check_circle</span> Advanced Analytics</li>
            <li className="flex items-center gap-3"><span className="material-symbols-outlined text-green-600">check_circle</span> 24/7 Phone Support</li>
            <li className="flex items-center gap-3"><span className="material-symbols-outlined text-green-600">check_circle</span> Inventory Management</li>
            <li className="flex items-center gap-3 text-outline-variant"><span className="material-symbols-outlined">cancel</span> Custom API Access</li>
          </ul>
        </div>

        {/* Enterprise Plan */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 flex flex-col hover:border-secondary/50 hover:shadow-md transition-all">
          <h2 className="text-[24px] font-bold text-primary mb-2">Enterprise</h2>
          <p className="text-on-surface-variant text-[14px] mb-6 min-h-[40px]">Custom solutions for large chains and franchises.</p>
          <div className="mb-6">
            <span className="text-[48px] font-bold text-primary">Custom</span>
          </div>
          <button className="w-full bg-primary text-on-primary py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors mb-8 shadow-sm">
            Contact Sales
          </button>
          <ul className="flex flex-col gap-4 text-[15px]">
            <li className="flex items-center gap-3"><span className="material-symbols-outlined text-green-600">check_circle</span> Unlimited Terminals</li>
            <li className="flex items-center gap-3"><span className="material-symbols-outlined text-green-600">check_circle</span> Multi-store Sync</li>
            <li className="flex items-center gap-3"><span className="material-symbols-outlined text-green-600">check_circle</span> Dedicated Account Manager</li>
            <li className="flex items-center gap-3"><span className="material-symbols-outlined text-green-600">check_circle</span> Custom API Access</li>
            <li className="flex items-center gap-3"><span className="material-symbols-outlined text-green-600">check_circle</span> On-site Installation</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
