"use client";

import { useCheckoutStore } from "@/store/useCheckoutStore";
import { useCartStore } from "@/store/useCartStore";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useDictionary } from "@/components/DictionaryProvider";

export default function ConfirmPage() {
  const checkout = useCheckoutStore();
  const { items, clearCart } = useCartStore();
  const router = useRouter();
  const dict = useDictionary();
  
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // If somehow they got here without contact info, redirect back
    if (!checkout.contact?.email) {
      router.push(`/checkout/contact`);
    }
  }, [checkout.contact, router]);

  if (!mounted) return <div className="p-8 text-center">Loading...</div>;

  const subtotalBase = items.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0);
  const totalIva = items.reduce((acc: number, item: any) => acc + (item.iva * item.quantity), 0);
  let totalConIva = items.reduce((acc: number, item: any) => acc + (item.totalPrice * item.quantity), 0);
  
  const shippingCost = checkout.deliveryMethod === 'express' ? 12.50 : 0;
  totalConIva += shippingCost;

  const handleConfirmOrder = () => {
    // // TODO: connect to Laravel payment API
    // 1. Submit cart items and checkout state to backend API
    // 2. Await response
    
    // Simulate successful order creation
    checkout.clearCheckout();
    clearCart();
    router.push(`/order/confirmation`);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 border-b border-gray-200 pb-4">
        <h2 className="text-xl font-bold text-primary">{dict.checkout.confirm.title}</h2>
        <Link href={`/checkout/payment`} className="text-sm text-skyblue hover:underline">
          &larr; {dict.checkout.confirm.back}
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        
        {/* Left Column: Info Summary */}
        <div className="flex flex-col gap-6">
          <div className="bg-gray-50 border border-gray-200 p-4 rounded">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-primary">{dict.checkout.confirm.contact_info}</h3>
              <Link href={`/checkout/contact`} className="text-xs text-secondary hover:underline">{dict.checkout.confirm.edit}</Link>
            </div>
            <p className="text-sm text-gray-600">{checkout.contact?.email}</p>
            <p className="text-sm text-gray-600">{checkout.contact?.phone}</p>
          </div>

          <div className="bg-gray-50 border border-gray-200 p-4 rounded">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-primary">{dict.checkout.confirm.shipping_address}</h3>
              <Link href={`/checkout/address`} className="text-xs text-secondary hover:underline">{dict.checkout.confirm.edit}</Link>
            </div>
            <p className="text-sm text-gray-600">{checkout.shippingAddress?.firstName} {checkout.shippingAddress?.lastName}</p>
            <p className="text-sm text-gray-600">{checkout.shippingAddress?.street}</p>
            <p className="text-sm text-gray-600">{checkout.shippingAddress?.postalCode} {checkout.shippingAddress?.city}</p>
            <p className="text-sm text-gray-600">{checkout.shippingAddress?.province}</p>
            {checkout.shippingAddress?.isBusiness && (
              <p className="text-sm font-bold text-gray-700 mt-2">{dict.checkout.confirm.vat_number}: {checkout.shippingAddress?.nifCif} ({checkout.shippingAddress?.companyName})</p>
            )}
          </div>

          <div className="bg-gray-50 border border-gray-200 p-4 rounded">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-primary">{dict.checkout.confirm.shipping_payment}</h3>
              <Link href={`/checkout/payment`} className="text-xs text-secondary hover:underline">{dict.checkout.confirm.edit}</Link>
            </div>
            <p className="text-sm text-gray-600 mb-1"><span className="font-bold text-gray-700">{dict.checkout.confirm.shipping}:</span> {checkout.deliveryMethod ? (dict.checkout.delivery as any)[checkout.deliveryMethod] : dict.checkout.delivery.standard}</p>
            <p className="text-sm text-gray-600"><span className="font-bold text-gray-700">{dict.checkout.confirm.payment}:</span> {checkout.paymentMethod ? (dict.checkout.payment as any)[(checkout.paymentMethod === 'stripe' || checkout.paymentMethod === 'redsys') ? 'card' : checkout.paymentMethod] : dict.checkout.payment.card}</p>
          </div>
        </div>

        {/* Right Column: Order Items & Total */}
        <div className="flex flex-col gap-4">
          <h3 className="font-bold text-primary mb-2">{dict.checkout.confirm.items}</h3>
          
          <div className="max-h-60 overflow-y-auto pr-2 flex flex-col gap-3">
            {items.map((item: any) => (
              <div key={item.id} className="flex gap-3 items-center">
                <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-contain border border-gray-200 rounded p-1" />
                <div className="flex-grow">
                  <p className="text-sm font-bold text-primary line-clamp-1">{item.name}</p>
                  <p className="text-xs text-gray-500">{dict.checkout.confirm.qty}: {item.quantity}</p>
                </div>
                <p className="text-sm font-bold text-primary text-right w-20">{(item.totalPrice * item.quantity).toFixed(2)} €</p>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200 flex flex-col gap-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>{dict.checkout.confirm.base_subtotal}</span>
              <span>{subtotalBase.toFixed(2)} €</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>{dict.checkout.confirm.shipping_cost}</span>
              <span>{shippingCost === 0 ? dict.checkout.delivery.free : `${shippingCost.toFixed(2)} €`}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600 pb-2 border-b border-gray-200">
              <span>{dict.checkout.confirm.vat}</span>
              <span>{totalIva.toFixed(2)} €</span>
            </div>
            <div className="flex justify-between items-end pt-2">
              <span className="text-lg font-bold text-primary">{dict.checkout.confirm.total_pay}</span>
              <div className="text-right">
                <span className="text-3xl font-bold text-primary block">{totalConIva.toFixed(2)} €</span>
                <span className="text-xs text-gray-500 block">{dict.checkout.confirm.vat_included}</span>
              </div>
            </div>
          </div>

          <Button onClick={handleConfirmOrder} variant="secondary" className="h-14 mt-4 text-lg">
            {dict.checkout.confirm.confirm_btn}
          </Button>
          <p className="text-xs text-center text-gray-500 mt-2">
            {dict.checkout.confirm.terms_agree}<Link href={`/terms`} className="underline">{dict.checkout.confirm.terms_sale}</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}