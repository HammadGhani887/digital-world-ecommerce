"use client";

import { usePathname } from "next/navigation";
import CheckoutProgressIndicator from "@/components/CheckoutProgressIndicator";
import { useDictionary } from "@/components/DictionaryProvider";

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const dict = useDictionary();
  
  let currentStep = 1;
  if (pathname.includes("/checkout/address")) currentStep = 2;
  if (pathname.includes("/checkout/delivery")) currentStep = 3;
  if (pathname.includes("/checkout/payment")) currentStep = 4;
  if (pathname.includes("/checkout/confirm")) currentStep = 5;

  return (
    <div className="flex-grow w-full max-w-4xl mx-auto px-4 md:px-8 py-10 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-primary mb-8">{dict.checkout.title}</h1>
      <CheckoutProgressIndicator currentStep={currentStep} />
      <div className="w-full bg-white border border-gray-200 rounded-lg p-6 md:p-10 shadow-sm mt-4">
        {children}
      </div>
    </div>
  );
}
