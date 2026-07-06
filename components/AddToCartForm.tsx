"use client";

import { useState } from "react";
import { Product } from "@/lib/api";
import { useCartStore } from "@/store/useCartStore";
import Button from "./Button";
import { useRouter } from "next/navigation";

export default function AddToCartForm({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const router = useRouter();

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      iva: product.iva,
      totalPrice: product.totalPrice,
      quantity,
      imageUrl: product.imageUrl,
    });
    // Redirect to cart or show a toast
    router.push("/carrito");
  };

  return (
    <div className="flex flex-col gap-4 mb-4">
      <div className="flex gap-4 items-end">
        <div className="flex flex-col gap-1 w-24">
          <label className="text-xs text-on-surface-variant font-bold uppercase tracking-wide" htmlFor="quantity">Cantidad</label>
          <input 
            id="quantity" 
            type="number" 
            min="1" 
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            className="h-12 w-full border border-outline-variant/30 rounded-xl focus:border-[#0EA5E9] focus:ring-1 focus:ring-[#0EA5E9] text-center font-bold text-[#0F172A] bg-white shadow-sm" 
          />
        </div>
        <button 
          onClick={handleAddToCart}
          className="flex-grow h-12 bg-[#F59E0B] hover:bg-[#F59E0B]/90 text-white font-bold text-lg rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-[20px]">shopping_cart</span>
          Añadir al Carrito
        </button>
      </div>
    </div>
  );
}
