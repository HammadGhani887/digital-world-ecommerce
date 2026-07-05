"use client";

import { useState } from "react";
import InfoPageTemplate from "@/components/InfoPageTemplate";

const faqs = [
  {
    question: "Do you offer on-site installation?",
    answer: "Yes, we offer professional on-site installation across the entire Iberian Peninsula. Our certified technicians will set up the hardware, configure the software, and provide initial training to your staff."
  },
  {
    question: "Is your software compatible with TicketBAI and VeriFactu?",
    answer: "Absolutely. Our POS solutions are fully certified for TicketBAI (Basque Country) and we are ready for the upcoming VeriFactu regulations across the rest of Spain."
  },
  {
    question: "Can I use my existing hardware?",
    answer: "In many cases, yes. Our software is compatible with most standard Windows-based POS terminals, ESC/POS thermal printers, and standard barcode scanners. However, we recommend checking our minimum system requirements first."
  },
  {
    question: "What happens if my terminal breaks down?",
    answer: "If you have our Maintenance Plan, we offer next-business-day hardware replacement. Otherwise, all new hardware comes with a standard manufacturer warranty (usually 2-3 years) which covers repairs of manufacturing defects."
  },
  {
    question: "Do you offer financing?",
    answer: "Yes, through our partner Sequra, we offer flexible B2B financing options allowing you to spread the cost of your hardware across 3, 6, 12, or 24 months."
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <InfoPageTemplate title="Frequently Asked Questions">
      <div className="flex flex-col gap-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className={`border rounded-lg transition-colors ${isOpen ? 'border-secondary bg-secondary/5' : 'border-outline-variant bg-surface-container-lowest'}`}>
              <button 
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full text-left px-6 py-4 flex justify-between items-center focus:outline-none"
              >
                <span className={`text-[16px] font-bold ${isOpen ? 'text-secondary' : 'text-primary'}`}>
                  {faq.question}
                </span>
                <span className="material-symbols-outlined text-outline-variant">
                  {isOpen ? 'expand_less' : 'expand_more'}
                </span>
              </button>
              {isOpen && (
                <div className="px-6 pb-4 pt-1 text-[15px] text-on-surface-variant animate-fade-in">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </InfoPageTemplate>
  );
}