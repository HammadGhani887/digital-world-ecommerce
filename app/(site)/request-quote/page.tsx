"use client";

import { useState } from "react";

export default function RequestQuotePage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="flex-grow w-full max-w-[800px] mx-auto px-4 py-20 text-center flex flex-col items-center gap-6">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
          <span className="material-symbols-outlined text-[48px]">task_alt</span>
        </div>
        <h1 className="text-[40px] font-bold text-primary">Quote Request Sent!</h1>
        <p className="text-[18px] text-on-surface-variant max-w-lg">Thank you for your interest. Our B2B sales team will prepare a custom quote based on your requirements and contact you within 24 hours.</p>
        <button onClick={() => setSubmitted(false)} className="mt-8 bg-secondary text-on-secondary px-8 py-3 rounded-full font-bold hover:bg-secondary/90 transition-colors shadow-sm">
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="flex-grow w-full max-w-[800px] mx-auto px-4 md:px-8 py-12 flex flex-col gap-8">
      <div className="text-center">
        <h1 className="text-[36px] font-bold text-primary mb-4">Request a Custom Quote</h1>
        <p className="text-[16px] text-on-surface-variant">Planning a large deployment? Tell us what you need and get a personalized B2B pricing quote.</p>
      </div>

      <form 
        onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
        className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 md:p-10 shadow-sm flex flex-col gap-6"
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="font-bold text-[14px] text-primary">Company Name *</label>
            <input required type="text" className="p-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-bold text-[14px] text-primary">Contact Person *</label>
            <input required type="text" className="p-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="font-bold text-[14px] text-primary">Email Address *</label>
            <input required type="email" className="p-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-bold text-[14px] text-primary">Phone Number</label>
            <input type="tel" className="p-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none" />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-bold text-[14px] text-primary">Estimated Number of Terminals *</label>
          <select required className="p-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none">
            <option value="">Select an option</option>
            <option value="1-5">1 to 5</option>
            <option value="6-20">6 to 20</option>
            <option value="21-50">21 to 50</option>
            <option value="50+">More than 50</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-bold text-[14px] text-primary">Project Details & Hardware Requirements *</label>
          <textarea required rows={5} placeholder="Please describe the types of POS terminals, printers, or software you are interested in..." className="p-3 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none resize-y"></textarea>
        </div>

        <button type="submit" className="bg-primary text-on-primary w-full py-4 rounded-lg font-bold text-[16px] hover:bg-primary/90 transition-colors shadow-sm mt-4">
          Submit Quote Request
        </button>
      </form>
    </div>
  );
}
