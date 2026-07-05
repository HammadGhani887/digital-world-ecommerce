"use client";

import { useCheckoutStore } from "@/store/useCheckoutStore";
import { useRouter, usePathname } from "next/navigation";
import Button from "@/components/Button";
import Link from "next/link";
import { useState } from "react";
import { useDictionary } from "@/components/DictionaryProvider";

export default function DeliveryPage() {
  const { deliveryMethod, setDeliveryMethod, shippingAddress } = useCheckoutStore();
  const router = useRouter();
  const pathname = usePathname();
  const lang = pathname.split('/')[1] || 'es';
  const dict = useDictionary();
  
  const [method, setMethod] = useState<'standard' | 'express' | 'pickup'>(deliveryMethod || 'standard');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDeliveryMethod(method);
    router.push(`/${lang}/checkout/payment`);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-primary">{dict.checkout.delivery.title}</h2>
        <Link href={`/${lang}/checkout/address`} className="text-sm text-skyblue hover:underline">
          &larr; {dict.checkout.delivery.back}
        </Link>
      </div>
      
      {shippingAddress?.city && (
        <div className="mb-6 p-4 bg-gray-50 border border-gray-200 rounded text-sm text-gray-700">
          {dict.checkout.delivery.shipping_to}: <strong>{shippingAddress.city}, {shippingAddress.province}</strong> ({shippingAddress.postalCode})
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        
        <label className={`flex items-start gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${method === 'standard' ? 'border-secondary bg-orange-50' : 'border-gray-200 hover:border-gray-300'}`}>
          <input type="radio" name="delivery" checked={method === 'standard'} onChange={() => setMethod('standard')} className="mt-1 w-5 h-5 text-secondary focus:ring-secondary" />
          <div className="flex-grow">
            <div className="flex justify-between items-center mb-1">
              <span className="font-bold text-primary">{dict.checkout.delivery.standard}</span>
              <span className="font-bold text-green-600">{dict.checkout.delivery.free}</span>
            </div>
            <p className="text-sm text-gray-600">{dict.checkout.delivery.standard_desc}</p>
          </div>
        </label>

        <label className={`flex items-start gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${method === 'express' ? 'border-secondary bg-orange-50' : 'border-gray-200 hover:border-gray-300'}`}>
          <input type="radio" name="delivery" checked={method === 'express'} onChange={() => setMethod('express')} className="mt-1 w-5 h-5 text-secondary focus:ring-secondary" />
          <div className="flex-grow">
            <div className="flex justify-between items-center mb-1">
              <span className="font-bold text-primary">{dict.checkout.delivery.express}</span>
              <span className="font-bold text-primary">12.50 €</span>
            </div>
            <p className="text-sm text-gray-600">{dict.checkout.delivery.express_desc}</p>
          </div>
        </label>

        <label className={`flex items-start gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${method === 'pickup' ? 'border-secondary bg-orange-50' : 'border-gray-200 hover:border-gray-300'}`}>
          <input type="radio" name="delivery" checked={method === 'pickup'} onChange={() => setMethod('pickup')} className="mt-1 w-5 h-5 text-secondary focus:ring-secondary" />
          <div className="flex-grow">
            <div className="flex justify-between items-center mb-1">
              <span className="font-bold text-primary">{dict.checkout.delivery.pickup}</span>
              <span className="font-bold text-green-600">{dict.checkout.delivery.free}</span>
            </div>
            <p className="text-sm text-gray-600">{dict.checkout.delivery.pickup_desc}</p>
          </div>
        </label>

        <div className="flex justify-end mt-4">
          <Button type="submit" variant="secondary" className="h-12 w-full md:w-auto px-8">
            {dict.checkout.delivery.continue} &rarr;
          </Button>
        </div>
      </form>
    </div>
  );
}