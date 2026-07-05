"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-12 py-16 flex flex-col md:flex-row gap-12 lg:gap-20">
      
      {/* Contact Information Side */}
      <div className="flex-1 flex flex-col gap-10">
        <div>
          <h1 className="text-[48px] font-bold text-primary mb-4">Get in Touch</h1>
          <p className="text-[18px] text-on-surface-variant">
            Have a question about our products, need a custom quote, or require technical assistance? Our team is here to help.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined">location_on</span>
            </div>
            <div>
              <h3 className="text-[20px] font-bold text-primary">Headquarters</h3>
              <p className="text-[16px] text-on-surface-variant mt-1">
                Calle Innovación 45, Parque Tecnológico<br/>
                28022 Madrid, Spain
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined">call</span>
            </div>
            <div>
              <h3 className="text-[20px] font-bold text-primary">Phone Sales & Support</h3>
              <p className="text-[16px] text-on-surface-variant mt-1">
                <strong>Sales:</strong> +34 912 345 678 (Mon-Fri, 9am - 6pm)<br/>
                <strong>Support:</strong> +34 912 345 679 (24/7 for Pro clients)
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined">mail</span>
            </div>
            <div>
              <h3 className="text-[20px] font-bold text-primary">Email Us</h3>
              <p className="text-[16px] text-on-surface-variant mt-1">
                <strong>Sales:</strong> sales@tpvsoluciones.com<br/>
                <strong>Support:</strong> support@tpvsoluciones.com
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form Side */}
      <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 md:p-10 shadow-lg relative">
        {submitted ? (
          <div className="absolute inset-0 bg-surface-container-lowest rounded-2xl flex flex-col items-center justify-center text-center p-8 z-10 animate-fade-in">
             <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-[40px]">mark_email_read</span>
            </div>
            <h2 className="text-[28px] font-bold text-primary mb-2">Message Sent!</h2>
            <p className="text-on-surface-variant text-[16px]">Thank you for contacting us. One of our specialists will get back to you within 24 hours.</p>
            <button onClick={() => setSubmitted(false)} className="mt-8 text-secondary font-bold hover:underline">
              Send another message
            </button>
          </div>
        ) : null}

        <h2 className="text-[24px] font-bold text-primary mb-6">Send us a message</h2>
        <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="flex flex-col gap-5">
          <div className="grid grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-[14px] text-primary">First Name *</label>
              <input required type="text" className="p-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-[14px] text-primary">Last Name *</label>
              <input required type="text" className="p-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-[14px] text-primary">Email Address *</label>
            <input required type="email" className="p-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-[14px] text-primary">Department</label>
            <select className="p-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none">
              <option>Sales & Quotes</option>
              <option>Technical Support</option>
              <option>Billing</option>
              <option>Partnerships / B2B</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-[14px] text-primary">Message *</label>
            <textarea required rows={5} className="p-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none resize-y"></textarea>
          </div>

          <button type="submit" className="bg-primary text-on-primary w-full py-4 rounded-lg font-bold text-[16px] hover:bg-primary/90 transition-colors shadow-sm mt-2">
            Send Message
          </button>
        </form>
      </div>

    </div>
  );
}