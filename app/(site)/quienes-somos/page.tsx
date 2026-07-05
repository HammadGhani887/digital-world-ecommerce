"use client";

import Image from "next/image";

export default function AboutUsPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="bg-surface-container-lowest border-b border-outline-variant py-20">
        <div className="max-w-[1280px] mx-auto px-4 md:px-12 text-center">
          <h1 className="text-[48px] md:text-[64px] font-bold text-primary mb-6 leading-tight">
            Empowering Retail & Hospitality Since 2010
          </h1>
          <p className="text-[20px] text-on-surface-variant max-w-3xl mx-auto">
            TPV Soluciones is the leading B2B distributor of specialized Point of Sale hardware and software across the Iberian Peninsula.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary/5">
        <div className="max-w-[1280px] mx-auto px-4 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-[48px] font-bold text-secondary mb-2">15k+</div>
            <div className="text-on-surface-variant font-medium">Terminals Deployed</div>
          </div>
          <div className="text-center">
            <div className="text-[48px] font-bold text-secondary mb-2">14</div>
            <div className="text-on-surface-variant font-medium">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-[48px] font-bold text-secondary mb-2">99%</div>
            <div className="text-on-surface-variant font-medium">Customer Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-[48px] font-bold text-secondary mb-2">24/7</div>
            <div className="text-on-surface-variant font-medium">Technical Support</div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 max-w-[1280px] mx-auto px-4 md:px-12">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1">
            <h2 className="text-[36px] font-bold text-primary mb-6">Our Mission</h2>
            <p className="text-[18px] text-on-surface-variant leading-relaxed mb-4">
              We believe that independent businesses deserve the same powerful technology used by massive enterprise chains. Our mission is to democratize access to smart, reliable, and compliant POS systems.
            </p>
            <p className="text-[18px] text-on-surface-variant leading-relaxed">
              Based in Madrid, with technical hubs in Barcelona and Bilbao, our team of 50+ experts works tirelessly to ensure your operations never skip a beat. Whether you run a single neighborhood cafe or a chain of 50 retail stores, we have the hardware, software, and expertise to scale with you.
            </p>
          </div>
          <div className="flex-1 w-full relative h-[400px] bg-surface-container rounded-2xl overflow-hidden border border-outline-variant shadow-sm flex items-center justify-center">
            <span className="material-symbols-outlined text-[100px] text-outline-variant">groups</span>
          </div>
        </div>
      </section>

      {/* Team Values */}
      <section className="bg-surface-container-low py-20 border-t border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 md:px-12 text-center">
          <h2 className="text-[36px] font-bold text-primary mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant text-left">
              <span className="material-symbols-outlined text-secondary text-[40px] mb-4">handshake</span>
              <h3 className="text-[20px] font-bold text-primary mb-2">B2B Partnership</h3>
              <p className="text-on-surface-variant">We don't just sell boxes; we build long-term technological partnerships with our clients and distributors.</p>
            </div>
            <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant text-left">
              <span className="material-symbols-outlined text-secondary text-[40px] mb-4">verified</span>
              <h3 className="text-[20px] font-bold text-primary mb-2">Absolute Compliance</h3>
              <p className="text-on-surface-variant">From GDPR to TicketBAI and VeriFactu, we ensure our solutions always keep you on the right side of the law.</p>
            </div>
            <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant text-left">
              <span className="material-symbols-outlined text-secondary text-[40px] mb-4">support_agent</span>
              <h3 className="text-[20px] font-bold text-primary mb-2">Fanatical Support</h3>
              <p className="text-on-surface-variant">Hardware fails. It's how quickly we replace it and get you back up and running that defines our success.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}