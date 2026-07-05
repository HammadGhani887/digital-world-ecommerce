import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ContactInfo {
  email: string;
  phone: string;
  isGuest: boolean;
}

interface ShippingAddress {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  province: string;
  postalCode: string;
  isBusiness: boolean;
  companyName?: string;
  nifCif?: string;
}

interface CheckoutState {
  contact: ContactInfo | null;
  shippingAddress: ShippingAddress | null;
  deliveryMethod: 'standard' | 'express' | 'pickup' | null;
  paymentMethod: 'stripe' | 'redsys' | 'bizum' | 'transfer' | 'sequra' | null;
  setContact: (contact: ContactInfo) => void;
  setShippingAddress: (address: ShippingAddress) => void;
  setDeliveryMethod: (method: 'standard' | 'express' | 'pickup') => void;
  setPaymentMethod: (method: 'stripe' | 'redsys' | 'bizum' | 'transfer' | 'sequra') => void;
  clearCheckout: () => void;
}

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set) => ({
      contact: null,
      shippingAddress: null,
      deliveryMethod: null,
      paymentMethod: null,
      setContact: (contact) => set({ contact }),
      setShippingAddress: (shippingAddress) => set({ shippingAddress }),
      setDeliveryMethod: (deliveryMethod) => set({ deliveryMethod }),
      setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
      clearCheckout: () => set({
        contact: null,
        shippingAddress: null,
        deliveryMethod: null,
        paymentMethod: null,
      }),
    }),
    {
      name: 'checkout-storage',
    }
  )
);
