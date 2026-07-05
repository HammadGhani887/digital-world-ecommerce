"use client";

import { mockOrders, mockHardware } from "@/lib/mockAccountData";

export default function OrdersAndHardwarePage() {
  return (
    <div className="flex flex-col gap-10 max-w-5xl">
      {/* Page Header */}
      <div>
        <h1 className="font-headline-lg text-headline-lg text-primary font-bold mb-1">Orders & Hardware</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">View your billing history and registered POS hardware devices.</p>
      </div>

      {/* Section 1: Hardware Inventory */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col gap-4">
        <div>
          <h2 className="font-headline-md text-headline-md text-primary font-bold mb-1">Registered Hardware</h2>
          <p className="font-caption text-caption text-on-surface-variant">Devices registered under your business profile.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockHardware.map((hw) => (
            <div key={hw.serialNumber} className="border border-outline-variant rounded-xl p-4 flex gap-4 bg-surface-container-low/30 hover:border-secondary transition-colors">
              <div className="w-12 h-12 rounded-lg bg-secondary-container/10 text-secondary flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[28px]">devices</span>
              </div>
              <div className="flex-grow flex flex-col">
                <h3 className="font-body-md text-body-md font-bold text-primary">{hw.model}</h3>
                <span className="font-caption text-caption text-on-surface-variant mb-2">Brand: {hw.brand} &bull; S/N: {hw.serialNumber}</span>
                <div className="mt-auto flex justify-between items-center pt-2 border-t border-outline-variant/30">
                  <span className="font-caption text-caption text-on-surface-variant">Warranty expires: {hw.warrantyExpires}</span>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    hw.warrantyStatus === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    {hw.warrantyStatus}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Order History */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col gap-4">
        <div>
          <h2 className="font-headline-md text-headline-md text-primary font-bold mb-1">Order History</h2>
          <p className="font-caption text-caption text-on-surface-variant">Past invoices, software renewals, and hardware orders.</p>
        </div>

        <div className="flex flex-col gap-4">
          {mockOrders.map((order) => (
            <div key={order.id} className="border border-outline-variant rounded-xl overflow-hidden bg-surface-container-low/20">
              {/* Order Top Bar */}
              <div className="bg-surface-container-low/60 border-b border-outline-variant/60 p-4 flex flex-wrap justify-between items-center gap-4 text-sm">
                <div className="flex gap-6">
                  <div>
                    <span className="block font-caption text-caption text-on-surface-variant uppercase font-bold">Order Placed</span>
                    <span className="text-on-surface font-medium">{order.date}</span>
                  </div>
                  <div>
                    <span className="block font-caption text-caption text-on-surface-variant uppercase font-bold">Total</span>
                    <span className="text-on-surface font-medium font-bold">{order.total.toFixed(2)} €</span>
                  </div>
                  <div>
                    <span className="block font-caption text-caption text-on-surface-variant uppercase font-bold">Ship To</span>
                    <span className="text-on-surface font-medium">Restauración Central S.L.</span>
                  </div>
                </div>
                <div className="flex gap-3 items-center ml-auto">
                  <span className="font-bold text-primary">{order.id}</span>
                  <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                    order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-4 flex flex-col divide-y divide-outline-variant/20">
                {order.items.map((item, idx) => (
                  <div key={idx} className="py-3 first:pt-0 last:pb-0 flex justify-between items-center gap-4">
                    <div>
                      <h4 className="font-body-md text-body-md font-bold text-primary">{item.name}</h4>
                      <span className="font-caption text-caption text-on-surface-variant">Qty: {item.qty} &bull; Unit Price: {item.price.toFixed(2)} €</span>
                    </div>
                    <button className="text-secondary font-label-sm text-label-sm hover:underline flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px]">download</span>
                      Invoice PDF
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
