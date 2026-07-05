"use client";

import { useDictionary } from "@/components/DictionaryProvider";

export default function CheckoutProgressIndicator({ currentStep }: { currentStep: number }) {
  const dict = useDictionary();
  const steps = [
    dict.checkout.steps.contact,
    dict.checkout.steps.address,
    dict.checkout.steps.shipping,
    dict.checkout.steps.payment,
    dict.checkout.steps.confirm
  ];
  
  return (
    <div className="flex items-center justify-between w-full mb-8">
      {steps.map((step, idx) => {
        const stepNum = idx + 1;
        const isActive = currentStep === stepNum;
        const isPast = currentStep > stepNum;
        return (
          <div key={idx} className="flex flex-col items-center flex-1 relative">
            {/* Connecting lines between steps */}
            {idx !== 0 && (
              <div 
                className={`absolute top-4 -left-1/2 w-full h-[2px] -z-10 ${
                  isPast || isActive ? 'bg-secondary' : 'bg-gray-200'
                }`}
              />
            )}
            
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold z-10 ${
              isActive ? 'bg-secondary text-offwhite' : 
              isPast ? 'bg-primary text-offwhite' : 'bg-gray-200 text-gray-500'
            }`}>
              {stepNum}
            </div>
            <span className={`text-xs mt-2 ${isActive ? 'font-bold text-primary' : 'text-gray-500'}`}>
              {step}
            </span>
          </div>
        );
      })}
    </div>
  );
}
