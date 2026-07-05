"use client";

import { useCheckoutStore } from "@/store/useCheckoutStore";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
import Link from "next/link";
import { useState } from "react";
import { useDictionary } from "@/components/DictionaryProvider";

export default function PaymentPage() {
  const { paymentMethod, setPaymentMethod } = useCheckoutStore();
  const router = useRouter();
  const dict = useDictionary();
  
  const [method, setMethod] = useState<'stripe' | 'redsys' | 'bizum' | 'transfer' | 'sequra'>(paymentMethod || 'stripe');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentMethod(method);
    router.push(`/checkout/confirm`);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-primary">{dict.checkout.payment.title}</h2>
        <Link href={`/checkout/delivery`} className="text-sm text-skyblue hover:underline">
          &larr; {dict.checkout.payment.back}
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        
        {/* Tarjeta de Crédito (Stripe / Redsys) */}
        <label className={`flex flex-col gap-2 p-4 border rounded-lg cursor-pointer transition-colors ${method === 'stripe' ? 'border-secondary bg-orange-50' : 'border-gray-200 hover:border-gray-300'}`}>
          <div className="flex items-center gap-4">
            <input type="radio" name="payment" checked={method === 'stripe'} onChange={() => setMethod('stripe')} className="w-5 h-5 text-secondary focus:ring-secondary" />
            <div className="flex justify-between items-center flex-grow">
              <span className="font-bold text-primary">{dict.checkout.payment.card}</span>
              <div className="flex gap-1">
                <div className="bg-gray-200 text-xs px-2 py-1 rounded">VISA</div>
                <div className="bg-gray-200 text-xs px-2 py-1 rounded">MC</div>
              </div>
            </div>
          </div>
          {method === 'stripe' && (
            <div className="ml-9 mt-2 p-4 bg-white border border-gray-200 rounded">
              <div className="mb-2 text-sm text-gray-500">// TODO: connect to Laravel payment API (Stripe Elements)</div>
              <input type="text" placeholder={dict.checkout.payment.card_number} className="w-full h-10 px-3 border border-gray-300 rounded mb-2 text-sm" disabled />
              <div className="flex gap-2">
                <input type="text" placeholder="MM/YY" className="w-1/2 h-10 px-3 border border-gray-300 rounded text-sm" disabled />
                <input type="text" placeholder="CVC" className="w-1/2 h-10 px-3 border border-gray-300 rounded text-sm" disabled />
              </div>
            </div>
          )}
        </label>

        {/* Bizum */}
        <label className={`flex flex-col gap-2 p-4 border rounded-lg cursor-pointer transition-colors ${method === 'bizum' ? 'border-secondary bg-orange-50' : 'border-gray-200 hover:border-gray-300'}`}>
          <div className="flex items-center gap-4">
            <input type="radio" name="payment" checked={method === 'bizum'} onChange={() => setMethod('bizum')} className="w-5 h-5 text-secondary focus:ring-secondary" />
            <div className="flex justify-between items-center flex-grow">
              <span className="font-bold text-primary">{dict.checkout.payment.bizum}</span>
              <div className="bg-gray-200 text-xs px-2 py-1 rounded font-bold text-blue-800">BIZUM</div>
            </div>
          </div>
          {method === 'bizum' && (
            <div className="ml-9 mt-2 p-4 bg-white border border-gray-200 rounded flex flex-col items-center">
               <div className="mb-2 text-sm text-gray-500">// TODO: connect to Laravel payment API (Redsys Bizum)</div>
               <div className="w-32 h-32 bg-gray-100 flex items-center justify-center text-gray-400 mb-2 border border-dashed border-gray-300">
                 [ QR Code ]
               </div>
               <p className="text-sm text-gray-600 text-center">{dict.checkout.payment.bizum_desc}</p>
            </div>
          )}
        </label>

        {/* Sequra (Financiación) */}
        <label className={`flex flex-col gap-2 p-4 border rounded-lg cursor-pointer transition-colors ${method === 'sequra' ? 'border-secondary bg-orange-50' : 'border-gray-200 hover:border-gray-300'}`}>
          <div className="flex items-center gap-4">
            <input type="radio" name="payment" checked={method === 'sequra'} onChange={() => setMethod('sequra')} className="w-5 h-5 text-secondary focus:ring-secondary" />
            <div className="flex justify-between items-center flex-grow">
              <span className="font-bold text-primary">{dict.checkout.payment.sequra}</span>
              <div className="bg-gray-200 text-xs px-2 py-1 rounded">Sequra</div>
            </div>
          </div>
          {method === 'sequra' && (
            <div className="ml-9 mt-2 p-4 bg-white border border-gray-200 rounded">
               <div className="mb-2 text-sm text-gray-500">// TODO: connect to Laravel payment API (Sequra Widget)</div>
               <p className="text-sm text-gray-600 mb-4">{dict.checkout.payment.sequra_desc}</p>
               <div className="flex gap-2">
                 <div className="flex-1 border border-secondary text-center p-2 rounded cursor-pointer hover:bg-orange-50">3 {dict.checkout.payment.months}</div>
                 <div className="flex-1 border border-gray-300 text-center p-2 rounded cursor-pointer hover:bg-gray-50">6 {dict.checkout.payment.months}</div>
                 <div className="flex-1 border border-gray-300 text-center p-2 rounded cursor-pointer hover:bg-gray-50">12 {dict.checkout.payment.months}</div>
               </div>
            </div>
          )}
        </label>

        {/* Transferencia Bancaria */}
        <label className={`flex flex-col gap-2 p-4 border rounded-lg cursor-pointer transition-colors ${method === 'transfer' ? 'border-secondary bg-orange-50' : 'border-gray-200 hover:border-gray-300'}`}>
          <div className="flex items-center gap-4">
            <input type="radio" name="payment" checked={method === 'transfer'} onChange={() => setMethod('transfer')} className="w-5 h-5 text-secondary focus:ring-secondary" />
            <span className="font-bold text-primary">{dict.checkout.payment.transfer}</span>
          </div>
          {method === 'transfer' && (
            <div className="ml-9 mt-2 p-4 bg-white border border-gray-200 rounded">
               <p className="text-sm text-gray-600">{dict.checkout.payment.transfer_desc}</p>
            </div>
          )}
        </label>

        <div className="flex justify-end mt-4">
          <Button type="submit" variant="secondary" className="h-12 w-full md:w-auto px-8">
            {dict.checkout.payment.continue} &rarr;
          </Button>
        </div>
      </form>
    </div>
  );
}