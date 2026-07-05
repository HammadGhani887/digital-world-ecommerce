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
    <div className="flex gap-4 items-end mb-8">
      <div className="flex flex-col gap-1 w-24">
        <label className="text-sm text-gray-500 font-medium" htmlFor="quantity">Quantity</label>
        <input 
          id="quantity" 
          type="number" 
          min="1" 
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
          className="h-12 w-full border border-gray-300 rounded focus:border-secondary focus:ring-1 focus:ring-secondary text-center font-bold text-gray-800 bg-white" 
        />
      </div>
      <Button 
        onClick={handleAddToCart}
        variant="secondary"
        className="flex-grow h-12 text-lg"
      >
        Add to Cart
      </Button>
    </div>
  );
}
