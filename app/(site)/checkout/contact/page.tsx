"use client";

import { useCheckoutStore } from "@/store/useCheckoutStore";
import { useRouter, usePathname } from "next/navigation";
import Button from "@/components/Button";
import { useState } from "react";
import { useDictionary } from "@/components/DictionaryProvider";

export default function ContactPage() {
  const { contact, setContact } = useCheckoutStore();
  const router = useRouter();
  const pathname = usePathname();
  const lang = pathname.split('/')[1] || 'es';
  const dict = useDictionary();
  
  const [email, setEmail] = useState(contact?.email || "");
  const [phone, setPhone] = useState(contact?.phone || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !phone) return; // Simple validation for now

    setContact({ email, phone, isGuest: true });
    router.push(`/${lang}/checkout/address`);
  };

  return (
    <div className="flex flex-col md:flex-row gap-10">
      <div className="flex-1">
        <h2 className="text-xl font-bold text-primary mb-4">{dict.checkout.contact.title}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1" htmlFor="email">{dict.checkout.contact.email} *</label>
            <input 
              id="email" 
              type="email" 
              required
              className="w-full h-12 px-4 border border-gray-300 rounded focus:border-secondary focus:ring-1 focus:ring-secondary outline-none" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1" htmlFor="phone">{dict.checkout.contact.phone} *</label>
            <input 
              id="phone" 
              type="tel" 
              required
              className="w-full h-12 px-4 border border-gray-300 rounded focus:border-secondary focus:ring-1 focus:ring-secondary outline-none" 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+34 600 000 000"
            />
          </div>
          <Button type="submit" variant="secondary" className="mt-4 h-12">
            {dict.checkout.contact.continue} &rarr;
          </Button>
        </form>
      </div>
      
      <div className="flex-1 bg-gray-50 border border-gray-200 rounded p-6">
        <h2 className="text-xl font-bold text-primary mb-2">{dict.checkout.contact.login_title}</h2>
        <p className="text-sm text-gray-600 mb-6">{dict.checkout.contact.login_desc}</p>
        <div className="flex flex-col gap-4">
          <input 
            type="email" 
            placeholder={dict.checkout.contact.email} 
            className="w-full h-10 px-3 border border-gray-300 rounded text-sm" 
          />
          <input 
            type="password" 
            placeholder={dict.checkout.contact.password} 
            className="w-full h-10 px-3 border border-gray-300 rounded text-sm" 
          />
          <Button variant="primary">
            {dict.checkout.contact.login_btn}
          </Button>
        </div>
      </div>
    </div>
  );
}