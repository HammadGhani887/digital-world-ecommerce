"use client";

import { useState } from "react";
import { mockLicenses } from "@/lib/mockAccountData";

export default function LicensesPage() {
  const [licenses, setLicenses] = useState(mockLicenses);

  const toggleAutoRenew = (id: string) => {
    setLicenses(licenses.map(lic => 
      lic.id === id ? { ...lic, autoRenew: !lic.autoRenew } : lic
    ));
  };

  const handleRenew = (id: string) => {
    alert(`Redirecting to payment gateway to renew subscription for license ${id}.`);
  };

  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="font-headline-lg text-headline-lg text-primary font-bold mb-1">Software Licenses</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">Manage your commercial POS terminal software activations and monthly API plan renewals.</p>
      </div>

      {/* Licenses Listing */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col gap-4">
        <h2 className="font-headline-md text-headline-md text-primary font-bold mb-1">Your Software Licenses</h2>

        <div className="flex flex-col gap-6">
          {licenses.map((lic) => (
            <div key={lic.id} className="border border-outline-variant rounded-xl p-5 bg-surface-container-low/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-lg bg-secondary-container/10 text-secondary flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-[28px]">vpn_key</span>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-body-md text-body-md font-bold text-primary">{lic.softwareName}</h3>
                  <span className="font-caption text-caption text-on-surface-variant font-mono mt-0.5 bg-surface-container-high/40 px-2 py-0.5 rounded border border-outline-variant/20 w-max">{lic.licenseKey}</span>
                  <span className="font-caption text-caption text-on-surface-variant mt-2">
                    Expires: {lic.expiryDate} &bull; Price: {lic.price.toFixed(2)} € / year
                  </span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex flex-wrap items-center gap-6 ml-auto md:ml-0">
                {/* Auto-renew Switch */}
                <div className="flex items-center gap-3">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">Auto-Renew</span>
                  <button 
                    onClick={() => toggleAutoRenew(lic.id)}
                    className={`w-12 h-6 rounded-full transition-colors relative focus:outline-none ${
                      lic.autoRenew ? 'bg-secondary' : 'bg-outline-variant'
                    }`}
                  >
                    <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${
                      lic.autoRenew ? 'translate-x-6' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                <div className="flex gap-3 items-center">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    lic.status === 'Active' ? 'bg-green-100 text-green-800' :
                    lic.status === 'Pending Renewal' ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {lic.status}
                  </span>
                  
                  {lic.status !== 'Active' && (
                    <button 
                      onClick={() => handleRenew(lic.id)}
                      className="bg-secondary text-on-secondary hover:bg-secondary/90 font-bold px-4 py-2 rounded-lg font-label-sm text-label-sm transition-all"
                    >
                      Renew Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
