"use client";

import Link from "next/link";
import Button from "@/components/Button";
import { useDictionary } from "@/components/DictionaryProvider";

export default function OrderConfirmationPage() {
  const dict = useDictionary();
  const orderNumber = "IBP-" + Math.floor(Math.random() * 1000000).toString().padStart(6, '0');

  return (
    <div className="flex-grow w-full max-w-3xl mx-auto px-4 md:px-12 py-20 flex flex-col items-center text-center">
      <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
      </div>
      
      <h1 className="text-4xl font-bold text-primary mb-4">{dict.order.confirmation.title}</h1>
      <p className="text-lg text-gray-600 mb-8">
        {dict.order.confirmation.thank_you}<strong className="text-primary">{orderNumber}</strong>{dict.order.confirmation.processed}
      </p>

      <div className="bg-gray-50 border border-gray-200 rounded p-6 w-full max-w-md mb-8">
        <h3 className="font-bold text-primary mb-2">{dict.order.confirmation.what_next}</h3>
        <ul className="text-sm text-gray-600 text-left list-disc pl-5 space-y-2">
          <li>{dict.order.confirmation.next_1}</li>
          <li>{dict.order.confirmation.next_2}</li>
          <li>{dict.order.confirmation.next_3}</li>
        </ul>
      </div>

      <div className="flex gap-4">
        <Link href={`/mi-cuenta/pedidos`}>
          <Button variant="primary">{dict.order.confirmation.view_orders}</Button>
        </Link>
        <Link href={`/category/terminals`}>
          <Button variant="secondary">{dict.order.confirmation.continue_shopping}</Button>
        </Link>
      </div>
    </div>
  );
}