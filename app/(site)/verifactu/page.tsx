"use client";

import Link from "next/link";

export default function VerifactuPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="bg-surface-container-lowest border-b border-outline-variant py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/50 -skew-x-12 transform origin-top translate-x-32 z-0"></div>
        <div className="max-w-[1280px] mx-auto px-4 md:px-12 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-800 rounded-full text-[14px] font-bold mb-6">
              Official Compliance Update
            </div>
            <h1 className="text-[48px] md:text-[64px] font-bold text-primary mb-6 leading-tight">
              VeriFactu Ready
            </h1>
            <p className="text-[20px] text-on-surface-variant mb-10">
              The Spanish Tax Agency (AEAT) is changing the rules for billing software. Our POS systems are fully adapted to guarantee your business remains 100% compliant before the legal deadline.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/contact" className="bg-primary text-on-primary px-8 py-4 rounded-lg font-bold hover:bg-primary/90 transition-colors shadow-sm text-[16px]">
                Upgrade Your Software
              </Link>
              <Link href="/blog/verifactu-guide" className="bg-surface-container-highest text-on-surface px-8 py-4 rounded-lg font-bold hover:bg-outline-variant/30 transition-colors border border-outline-variant text-[16px]">
                Read the Full Guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-20 max-w-[1280px] mx-auto px-4 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-[36px] font-bold text-primary mb-4">How We Guarantee Compliance</h2>
          <p className="text-[18px] text-on-surface-variant max-w-2xl mx-auto">
            Our software integrates seamlessly with the AEAT requirements, working quietly in the background so you can focus on your customers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 shadow-sm">
            <span className="material-symbols-outlined text-[48px] text-secondary mb-6">qr_code_2</span>
            <h3 className="text-[24px] font-bold text-primary mb-3">Automatic QR Codes</h3>
            <p className="text-on-surface-variant leading-relaxed">
              Every printed ticket automatically includes the mandatory "VERI*FACTU" identifier and secure QR code for instant customer verification.
            </p>
          </div>
          
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 shadow-sm">
            <span className="material-symbols-outlined text-[48px] text-secondary mb-6">verified_user</span>
            <h3 className="text-[24px] font-bold text-primary mb-3">Inalterability</h3>
            <p className="text-on-surface-variant leading-relaxed">
              Secure digital hashes are generated for every invoice, chaining them together to guarantee that past billing records cannot be maliciously modified.
            </p>
          </div>
          
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 shadow-sm">
            <span className="material-symbols-outlined text-[48px] text-secondary mb-6">cloud_sync</span>
            <h3 className="text-[24px] font-bold text-primary mb-3">Real-time Submission</h3>
            <p className="text-on-surface-variant leading-relaxed">
              Choose to automatically and securely submit your XML billing records to the Tax Agency servers in real-time, completely bypassing manual exports.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-secondary text-on-secondary py-20 text-center px-4">
        <h2 className="text-[36px] font-bold mb-6">Don't wait for the deadline.</h2>
        <p className="text-[20px] max-w-2xl mx-auto mb-10 text-on-secondary/90">
          The transition period has already begun. Migrate your old cash register to our modern, compliant POS system today and avoid potential sanctions.
        </p>
        <Link href="/request-quote" className="inline-block bg-surface-container-lowest text-primary px-10 py-4 rounded-full font-bold text-[18px] hover:bg-surface-container-low transition-colors shadow-lg">
          Request a Custom Quote
        </Link>
      </section>
    </div>
  );
}