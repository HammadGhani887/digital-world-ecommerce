"use client";

import { useCheckoutStore } from "@/store/useCheckoutStore";
import { useRouter, usePathname } from "next/navigation";
import Button from "@/components/Button";
import { useState } from "react";
import Link from "next/link";
import { useDictionary } from "@/components/DictionaryProvider";

export default function AddressPage() {
  const { shippingAddress, setShippingAddress } = useCheckoutStore();
  const router = useRouter();
  const pathname = usePathname();
  const lang = pathname.split('/')[1] || 'es';
  const dict = useDictionary();

  const [formData, setFormData] = useState({
    firstName: shippingAddress?.firstName || "",
    lastName: shippingAddress?.lastName || "",
    street: shippingAddress?.street || "",
    city: shippingAddress?.city || "",
    province: shippingAddress?.province || "",
    postalCode: shippingAddress?.postalCode || "",
    isBusiness: shippingAddress?.isBusiness || false,
    companyName: shippingAddress?.companyName || "",
    nifCif: shippingAddress?.nifCif || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setFormData(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShippingAddress(formData);
    router.push(`/${lang}/checkout/delivery`);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-primary">{dict.checkout.address.title}</h2>
        <Link href={`/${lang}/checkout/contact`} className="text-sm text-skyblue hover:underline">
          &larr; {dict.checkout.address.back}
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">{dict.checkout.address.first_name} *</label>
            <input required name="firstName" value={formData.firstName} onChange={handleChange} className="w-full h-12 px-4 border border-gray-300 rounded focus:border-secondary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">{dict.checkout.address.last_name} *</label>
            <input required name="lastName" value={formData.lastName} onChange={handleChange} className="w-full h-12 px-4 border border-gray-300 rounded focus:border-secondary outline-none" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">{dict.checkout.address.full_address} *</label>
          <input required name="street" value={formData.street} onChange={handleChange} className="w-full h-12 px-4 border border-gray-300 rounded focus:border-secondary outline-none" placeholder={dict.checkout.address.street_placeholder} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">{dict.checkout.address.postal_code} *</label>
            <input required name="postalCode" value={formData.postalCode} onChange={handleChange} className="w-full h-12 px-4 border border-gray-300 rounded focus:border-secondary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">{dict.checkout.address.city} *</label>
            <input required name="city" value={formData.city} onChange={handleChange} className="w-full h-12 px-4 border border-gray-300 rounded focus:border-secondary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">{dict.checkout.address.state} *</label>
            <select required name="province" value={formData.province} onChange={handleChange} className="w-full h-12 px-4 border border-gray-300 rounded focus:border-secondary outline-none bg-white">
              <option value="">{dict.checkout.address.select_state}</option>
              <option value="Madrid">Madrid</option>
              <option value="Barcelona">Barcelona</option>
              <option value="Valencia">Valencia</option>
              <option value="Sevilla">Sevilla</option>
              {/* Add others as needed */}
            </select>
          </div>
        </div>

        <div className="mt-4 border-t border-gray-200 pt-4">
          <label className="flex items-center gap-2 cursor-pointer mb-4">
            <input type="checkbox" name="isBusiness" checked={formData.isBusiness} onChange={handleChange} className="w-5 h-5 text-secondary border-gray-300 rounded focus:ring-secondary" />
            <span className="font-bold text-primary">{dict.checkout.address.business_invoice}</span>
          </label>
          
          {formData.isBusiness && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded border border-gray-200">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">{dict.checkout.address.company_name} *</label>
                <input required={formData.isBusiness} name="companyName" value={formData.companyName} onChange={handleChange} className="w-full h-12 px-4 border border-gray-300 rounded focus:border-secondary outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">{dict.checkout.address.vat_number} *</label>
                <input required={formData.isBusiness} name="nifCif" value={formData.nifCif} onChange={handleChange} className="w-full h-12 px-4 border border-gray-300 rounded focus:border-secondary outline-none" />
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end mt-4">
          <Button type="submit" variant="secondary" className="h-12 w-full md:w-auto px-8">
            {dict.checkout.address.continue} &rarr;
          </Button>
        </div>
      </form>
    </div>
  );
}