"use client";

import { useState } from "react";
import { mockWarranties } from "@/lib/mockAccountData";

export default function WarrantyPage() {
  const [warranties, setWarranties] = useState(mockWarranties);
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [serialNumber, setSerialNumber] = useState("");
  const [productName, setProductName] = useState("");
  const [msg, setMsg] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invoiceNumber || !serialNumber || !productName) return;

    const newWarranty = {
      id: "WRN-" + Math.floor(Math.random() * 1000).toString().padStart(4, '0'),
      invoiceNumber,
      productName,
      serialNumber,
      registeredDate: new Date().toISOString().split('T')[0],
      expiryDate: new Date(Date.now() + 3 * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 3 years expiry
      status: "Pending Approval" as const
    };

    setWarranties([newWarranty, ...warranties]);
    setInvoiceNumber("");
    setSerialNumber("");
    setProductName("");
    setMsg("Warranty registration submitted successfully! We are verifying the details.");
    setTimeout(() => setMsg(""), 5000);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 max-w-5xl">
      {/* List of Warranties (Left/Main Panel) */}
      <div className="flex-1 flex flex-col gap-6">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-primary font-bold mb-1">Warranty Management</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">View your active product warranties and register new hardware items.</p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col gap-4">
          <h2 className="font-headline-md text-headline-md text-primary font-bold mb-1">Your Warranties</h2>
          
          <div className="flex flex-col gap-4">
            {warranties.map((w) => (
              <div key={w.id} className="border border-outline-variant rounded-xl p-4 bg-surface-container-low/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary-container/10 text-secondary flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined">verified</span>
                  </div>
                  <div>
                    <h3 className="font-body-md text-body-md font-bold text-primary">{w.productName}</h3>
                    <p className="font-caption text-caption text-on-surface-variant">
                      S/N: {w.serialNumber} &bull; Invoice: {w.invoiceNumber}
                    </p>
                    <p className="font-caption text-caption text-on-surface-variant mt-1">
                      Registered: {w.registeredDate} &bull; Expires: {w.expiryDate}
                    </p>
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                  w.status === 'Active' ? 'bg-green-100 text-green-800' :
                  w.status === 'Pending Approval' ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'
                }`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                  {w.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Register Warranty Form (Right Panel) */}
      <div className="w-full lg:w-80 flex-shrink-0">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col gap-4 shadow-sm">
          <div>
            <h2 className="font-headline-md text-headline-md text-primary font-bold mb-1" style={{ fontSize: '18px', lineHeight: '24px' }}>Register Hardware</h2>
            <p className="font-caption text-caption text-on-surface-variant">Register your device to activate your 3-year official in-situ warranty support.</p>
          </div>

          {msg && (
            <div className="p-3 bg-green-50 border border-green-200 text-green-700 text-xs rounded-lg font-medium">
              {msg}
            </div>
          )}

          <form onSubmit={handleRegister} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="invoice" className="font-label-sm text-label-sm text-on-surface-variant">Invoice Number</label>
              <input 
                id="invoice" 
                type="text" 
                placeholder="e.g. INV-2026-982103" 
                value={invoiceNumber} 
                onChange={(e) => setInvoiceNumber(e.target.value)} 
                required 
                className="w-full h-10 rounded border-outline-variant text-body-md focus:border-secondary focus:ring-1 focus:ring-secondary px-3"
              />
            </div>
            
            <div className="flex flex-col gap-1">
              <label htmlFor="model" className="font-label-sm text-label-sm text-on-surface-variant">Product Model</label>
              <input 
                id="model" 
                type="text" 
                placeholder="e.g. Seypos 500W Terminal" 
                value={productName} 
                onChange={(e) => setProductName(e.target.value)} 
                required 
                className="w-full h-10 rounded border-outline-variant text-body-md focus:border-secondary focus:ring-1 focus:ring-secondary px-3"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="sn" className="font-label-sm text-label-sm text-on-surface-variant">Serial Number (S/N)</label>
              <input 
                id="sn" 
                type="text" 
                placeholder="e.g. SEY-500W-XXXXXX" 
                value={serialNumber} 
                onChange={(e) => setSerialNumber(e.target.value)} 
                required 
                className="w-full h-10 rounded border-outline-variant text-body-md focus:border-secondary focus:ring-1 focus:ring-secondary px-3"
              />
            </div>

            <button type="submit" className="w-full bg-secondary text-on-secondary hover:bg-secondary/90 text-center font-bold py-2.5 rounded-lg font-label-sm text-label-sm transition-colors mt-2">
              Activate Warranty
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
