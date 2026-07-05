"use client";

import { useState } from "react";

export default function DistributorsPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-12 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Info Side */}
        <div className="flex flex-col gap-6">
          <div className="inline-block px-4 py-1.5 bg-secondary-container text-on-secondary-container rounded-full text-[14px] font-bold w-max mb-2">
            B2B Partner Program
          </div>
          <h1 className="text-[40px] md:text-[48px] leading-tight font-bold text-primary">Become an Authorized Distributor</h1>
          <p className="text-[18px] text-on-surface-variant">Join our network of partners and offer top-tier POS solutions to your clients with exclusive wholesale margins and dedicated technical support.</p>
          
          <ul className="flex flex-col gap-4 mt-4">
            <li className="flex items-start gap-4">
              <span className="material-symbols-outlined text-secondary mt-1">payments</span>
              <div>
                <h3 className="font-bold text-[18px] text-primary">Attractive Margins</h3>
                <p className="text-on-surface-variant text-[15px]">Access our wholesale tier pricing with up to 40% margin on hardware and software recurring commissions.</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="material-symbols-outlined text-secondary mt-1">support_agent</span>
              <div>
                <h3 className="font-bold text-[18px] text-primary">Priority Support</h3>
                <p className="text-on-surface-variant text-[15px]">Direct access to our Level 2 technical team to help you solve your clients' issues rapidly.</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="material-symbols-outlined text-secondary mt-1">inventory_2</span>
              <div>
                <h3 className="font-bold text-[18px] text-primary">Dropshipping Available</h3>
                <p className="text-on-surface-variant text-[15px]">We can ship unbranded packages directly to your end customers to save you logistics costs.</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Form Side */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 md:p-10 shadow-lg">
          {submitted ? (
            <div className="text-center py-10 flex flex-col items-center gap-4">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-[40px]">check_circle</span>
              </div>
              <h2 className="text-[28px] font-bold text-primary">Application Received!</h2>
              <p className="text-on-surface-variant">Our B2B team will review your details and contact you within 48 hours to discuss the partnership.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="flex flex-col gap-5">
              <h2 className="text-[24px] font-bold text-primary mb-4">Partner Application</h2>
              
              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-[14px] text-primary">Company Name *</label>
                <input required type="text" className="p-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-[14px] text-primary">VAT / CIF *</label>
                  <input required type="text" className="p-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-[14px] text-primary">Years in Business</label>
                  <input type="number" className="p-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none" />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-[14px] text-primary">Email Address *</label>
                <input required type="email" className="p-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none" />
              </div>
              
              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-[14px] text-primary">Website</label>
                <input type="url" placeholder="https://" className="p-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none" />
              </div>

              <button type="submit" className="bg-primary text-on-primary w-full py-4 rounded-lg font-bold text-[16px] hover:bg-primary/90 transition-colors shadow-sm mt-2">
                Submit Application
              </button>
              <p className="text-[12px] text-on-surface-variant text-center mt-2">By applying, you agree to our B2B Terms and Conditions.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
