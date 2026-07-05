"use client";

import { useState } from "react";

export default function ConfiguratorPage() {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({
    businessType: "",
    hardware: "",
    software: "",
  });

  const nextStep = () => setStep(s => Math.min(4, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  return (
    <div className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-12 py-12 flex flex-col gap-10">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-[36px] font-bold text-primary mb-4">Smart POS Configurator</h1>
        <p className="text-[16px] text-on-surface-variant">Build your perfect Point of Sale system in 3 easy steps.</p>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center justify-center max-w-3xl mx-auto w-full mb-8">
        {[1, 2, 3].map((num) => (
          <div key={num} className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-[16px] ${
              step >= num ? "bg-secondary text-on-secondary" : "bg-surface-container-high text-on-surface-variant"
            }`}>
              {num}
            </div>
            {num < 3 && (
              <div className={`w-16 md:w-32 h-1 mx-2 ${
                step > num ? "bg-secondary" : "bg-surface-container-high"
              }`}></div>
            )}
          </div>
        ))}
      </div>

      {/* Wizard Steps */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 md:p-10 shadow-sm max-w-4xl mx-auto w-full">
        {step === 1 && (
          <div className="flex flex-col gap-6 animate-fade-in">
            <h2 className="text-[24px] font-bold text-primary mb-2">Step 1: What is your business type?</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {['Restaurant / Bar', 'Retail Store', 'Supermarket'].map(type => (
                <button 
                  key={type}
                  onClick={() => setSelections({...selections, businessType: type})}
                  className={`p-6 border rounded-xl flex flex-col items-center gap-4 transition-all ${
                    selections.businessType === type
                      ? "border-secondary bg-secondary/5 ring-1 ring-secondary"
                      : "border-outline-variant hover:border-secondary/50"
                  }`}
                >
                  <span className="material-symbols-outlined text-[48px] text-primary">
                    {type === 'Restaurant / Bar' ? 'restaurant' : type === 'Retail Store' ? 'storefront' : 'shopping_cart'}
                  </span>
                  <span className="font-bold text-[16px] text-center">{type}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-6 animate-fade-in">
            <h2 className="text-[24px] font-bold text-primary mb-2">Step 2: Choose your terminal style</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {['All-in-One Touch (15")', 'Compact / Tablet POS'].map(type => (
                <button 
                  key={type}
                  onClick={() => setSelections({...selections, hardware: type})}
                  className={`p-6 border rounded-xl flex flex-col items-center gap-4 transition-all ${
                    selections.hardware === type
                      ? "border-secondary bg-secondary/5 ring-1 ring-secondary"
                      : "border-outline-variant hover:border-secondary/50"
                  }`}
                >
                  <span className="material-symbols-outlined text-[48px] text-primary">
                    {type.includes('All-in-One') ? 'desktop_windows' : 'tablet_mac'}
                  </span>
                  <span className="font-bold text-[16px] text-center">{type}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-6 animate-fade-in">
            <h2 className="text-[24px] font-bold text-primary mb-2">Step 3: Select Software Level</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {['Basic (No Inventory)', 'Pro (Inventory & Multi-store)', 'Enterprise (Custom API)'].map(type => (
                <button 
                  key={type}
                  onClick={() => setSelections({...selections, software: type})}
                  className={`p-6 border rounded-xl flex flex-col items-center gap-4 transition-all text-center ${
                    selections.software === type
                      ? "border-secondary bg-secondary/5 ring-1 ring-secondary"
                      : "border-outline-variant hover:border-secondary/50"
                  }`}
                >
                  <span className="material-symbols-outlined text-[48px] text-primary">
                    {type.includes('Basic') ? 'inventory_2' : type.includes('Pro') ? 'account_tree' : 'domain'}
                  </span>
                  <span className="font-bold text-[16px]">{type}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        
        {step === 4 && (
          <div className="flex flex-col items-center text-center gap-6 animate-fade-in py-8">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-2">
              <span className="material-symbols-outlined text-[40px]">check_circle</span>
            </div>
            <h2 className="text-[28px] font-bold text-primary">Your Configuration is Ready!</h2>
            <div className="bg-surface-container p-6 rounded-xl w-full max-w-md text-left flex flex-col gap-3">
              <p><strong>Business:</strong> {selections.businessType}</p>
              <p><strong>Hardware:</strong> {selections.hardware}</p>
              <p><strong>Software:</strong> {selections.software}</p>
            </div>
            <button className="bg-primary text-on-primary px-8 py-3 rounded-full font-bold hover:bg-primary/90 mt-4 shadow-sm text-[16px]">
              Add to Cart - €1,299
            </button>
          </div>
        )}

        {/* Navigation */}
        {step < 4 && (
          <div className="flex justify-between items-center mt-10 pt-6 border-t border-outline-variant/50">
            <button 
              onClick={prevStep}
              disabled={step === 1}
              className="text-primary font-bold px-6 py-2 rounded-lg hover:bg-surface-container-low transition-colors disabled:opacity-30"
            >
              Back
            </button>
            <button 
              onClick={nextStep}
              className="bg-secondary text-on-secondary px-8 py-3 rounded-lg font-bold hover:bg-secondary/90 transition-colors shadow-sm flex items-center gap-2"
            >
              {step === 3 ? "Finish" : "Next Step"}
              {step !== 3 && <span className="material-symbols-outlined text-[20px]">arrow_forward</span>}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
