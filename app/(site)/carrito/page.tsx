"use client";

import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import Button from "@/components/Button";
import { useEffect, useState } from "react";
import { useDictionary } from "@/components/DictionaryProvider";
import { usePathname } from "next/navigation";

export default function CartPage() {
  const { items, updateQuantity, removeItem } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const dict = useDictionary();
  const pathname = usePathname();
  const lang = pathname.split('/')[1] || 'es';

  // Avoid hydration mismatch for Zustand stores
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="min-h-[60vh] flex items-center justify-center">Loading cart...</div>;
  }

  const subtotalBase = items.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0);
  const totalIva = items.reduce((acc: number, item: any) => acc + (item.iva * item.quantity), 0);
  const totalConIva = items.reduce((acc: number, item: any) => acc + (item.totalPrice * item.quantity), 0);

  return (
    <div className="flex-grow w-full max-w-7xl mx-auto px-4 md:px-12 py-10 flex flex-col gap-6">
      <h1 className="text-3xl md:text-4xl font-bold text-primary mb-6">{dict.cart.title}</h1>
      
      {items.length === 0 ? (
        <div className="bg-white rounded-lg p-12 border border-gray-200 text-center flex flex-col items-center gap-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
          <h2 className="text-xl font-bold text-primary">{dict.cart.empty_title}</h2>
          <p className="text-gray-500">{dict.cart.empty_desc}</p>
          <Link href={`/category/terminales`}>
            <Button variant="primary">{dict.cart.view_catalog}</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Cart Items List (Left Side) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-gray-200 text-sm font-bold text-gray-500 uppercase tracking-wider">
              <div className="col-span-6">{dict.cart.product}</div>
              <div className="col-span-2 text-center">{dict.cart.price}</div>
              <div className="col-span-2 text-center">{dict.cart.quantity}</div>
              <div className="col-span-2 text-right">{dict.cart.subtotal}</div>
            </div>

            {items.map((item) => (
              <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center py-4 border-b border-gray-200">
                <div className="col-span-1 md:col-span-6 flex gap-4 items-center">
                  <img src={item.imageUrl} alt={item.name} className="w-20 h-20 md:w-24 md:h-24 object-contain rounded bg-white border border-gray-200 p-1" />
                  <div>
                    <Link href={`/product/${item.id}`} className="font-bold text-primary hover:text-secondary transition-colors line-clamp-2">
                      {item.name}
                    </Link>
                    <p className="text-xs text-gray-500 mt-1">SKU: {item.id.toUpperCase()}</p>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-xs text-red-500 flex items-center gap-1 mt-2 hover:underline"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      {dict.cart.remove}
                    </button>
                  </div>
                </div>
                
                <div className="col-span-1 md:col-span-2 md:flex justify-center text-primary hidden">
                  {item.totalPrice.toFixed(2)} €
                </div>
                
                <div className="col-span-1 md:col-span-2 flex items-center md:justify-center justify-between">
                  <span className="md:hidden text-sm text-gray-500">{dict.cart.quantity}:</span>
                  <div className="flex items-center border border-gray-300 rounded overflow-hidden bg-white">
                    <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="px-3 py-1 hover:bg-gray-100 text-gray-600 transition-colors">-</button>
                    <input type="text" readOnly className="w-10 text-center border-none focus:ring-0 p-0 text-sm font-bold bg-transparent" value={item.quantity} />
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 hover:bg-gray-100 text-gray-600 transition-colors">+</button>
                  </div>
                </div>
                
                <div className="col-span-1 md:col-span-2 flex justify-between md:justify-end font-bold text-primary">
                  <span className="md:hidden text-gray-500 font-normal">{dict.cart.subtotal}:</span>
                  {(item.totalPrice * item.quantity).toFixed(2)} €
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary (Right Side) */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded border border-gray-200 p-6 sticky top-28 shadow-sm">
              <h2 className="text-xl font-bold text-primary mb-4 pb-2 border-b border-gray-200">{dict.cart.summary}</h2>
              <div className="flex flex-col gap-3 text-sm">
                <div className="flex justify-between text-gray-700">
                  <span>{dict.cart.base_subtotal}</span>
                  <span>{subtotalBase.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>{dict.cart.shipping}</span>
                  <span className="text-green-600 font-bold">{dict.cart.free}</span>
                </div>
                <div className="flex justify-between text-gray-700 pb-3 border-b border-gray-200">
                  <span>{dict.cart.vat}</span>
                  <span>{totalIva.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-xl font-bold text-primary">{dict.cart.total}</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-primary block">{totalConIva.toFixed(2)} €</span>
                    <span className="text-xs text-gray-500 block">{dict.cart.vat_included}</span>
                  </div>
                </div>
              </div>
              
              <Link href={`/checkout/contact`}>
                <Button className="w-full mt-8" variant="secondary">
                  {dict.cart.proceed_checkout}
                </Button>
              </Link>
              <div className="mt-3 text-center">
                <Link href={`/category/terminales`} className="text-sm font-medium text-skyblue hover:underline">
                  {dict.cart.continue_shopping}
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-xs text-center text-gray-500 mb-3 flex items-center justify-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                  {dict.cart.secure_payment}
                </p>
                <div className="flex justify-center gap-2">
                  <div className="h-8 w-12 border border-gray-200 rounded flex items-center justify-center text-[10px] font-bold text-gray-400">VISA</div>
                  <div className="h-8 w-12 border border-gray-200 rounded flex items-center justify-center text-[10px] font-bold text-gray-400">MC</div>
                  <div className="h-8 w-16 border border-gray-200 rounded flex items-center justify-center text-[10px] font-bold text-gray-400">BIZUM</div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      )}
    </div>
  );
}