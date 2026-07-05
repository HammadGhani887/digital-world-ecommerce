"use client";

import { useState } from "react";
import Image from "next/image";

export default function FinancingPage() {
  const [amount, setAmount] = useState<number>(1500);
  const [months, setMonths] = useState<number>(12);

  // Simplified calculation for demo purposes
  const monthlyPayment = (amount * 1.05) / months;

  return (
    <div className="flex-grow w-full max-w-[1000px] mx-auto px-4 md:px-12 py-16 flex flex-col gap-12">
      <div className="text-center">
        <h1 className="text-[40px] font-bold text-primary mb-4">Flexible Financing Options</h1>
        <p className="text-[18px] text-on-surface-variant max-w-2xl mx-auto">Equip your business today and pay later. Calculate your monthly installments through our partner Sequra.</p>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 md:p-10 shadow-lg flex flex-col md:flex-row gap-10">
        {/* Calculator Controls */}
        <div className="flex-1 flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-end">
              <label className="font-bold text-[16px] text-primary">Hardware Total (€)</label>
              <span className="text-[24px] font-bold text-secondary">€{amount}</span>
            </div>
            <input 
              type="range" 
              min="500" 
              max="10000" 
              step="100"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-secondary"
            />
            <div className="flex justify-between text-[12px] text-on-surface-variant">
              <span>€500</span>
              <span>€10,000</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <label className="font-bold text-[16px] text-primary">Payment Duration (Months)</label>
            <div className="grid grid-cols-4 gap-3">
              {[3, 6, 12, 24].map((m) => (
                <button
                  key={m}
                  onClick={() => setMonths(m)}
                  className={`py-3 rounded-lg border font-bold text-[16px] transition-colors ${
                    months === m
                      ? "bg-secondary text-on-secondary border-secondary"
                      : "bg-surface-container-low text-on-surface hover:border-secondary/50 border-outline-variant"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="md:w-[350px] bg-surface-container-low rounded-xl p-8 flex flex-col gap-6 justify-center text-center border border-outline-variant/50">
          <div>
            <p className="text-on-surface-variant font-bold uppercase tracking-wider text-[13px] mb-2">Your Monthly Payment</p>
            <div className="text-[48px] font-bold text-primary leading-none">
              €{monthlyPayment.toFixed(2)}
            </div>
            <p className="text-on-surface-variant text-[14px] mt-2">for {months} months</p>
          </div>
          
          <div className="h-px bg-outline-variant/50 w-full"></div>
          
          <ul className="flex flex-col gap-3 text-[14px] text-left">
            <li className="flex items-center gap-2"><span className="material-symbols-outlined text-green-600 text-[18px]">check</span> Instant approval</li>
            <li className="flex items-center gap-2"><span className="material-symbols-outlined text-green-600 text-[18px]">check</span> No hidden fees</li>
            <li className="flex items-center gap-2"><span className="material-symbols-outlined text-green-600 text-[18px]">check</span> 100% secure process</li>
          </ul>

          <button className="bg-primary text-on-primary w-full py-4 rounded-lg font-bold text-[16px] hover:bg-primary/90 transition-colors shadow-sm mt-4">
            Apply Now with Sequra
          </button>
        </div>
      </div>
    </div>
  );
}
