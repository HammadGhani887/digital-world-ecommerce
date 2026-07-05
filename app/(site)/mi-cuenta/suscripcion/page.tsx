"use client";

import { mockSubscription } from "@/lib/mockAccountData";

export default function SubscriptionPage() {
  const handleChangePlan = () => {
    alert("Redirecting to subscription plan comparison page.");
  };

  const handleUpdatePayment = () => {
    alert("Opening secure credit card billing update form.");
  };

  const handleCancelSubscription = () => {
    if (confirm("Are you sure you want to cancel your Premium Enterprise support? This will remove 24/7 technical assistance and response time guarantees.")) {
      alert("Subscription cancellation request sent. Your plan will remain active until the end of the current billing cycle.");
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 max-w-5xl">
      {/* Active Subscription Details (Left Panel) */}
      <div className="flex-grow flex flex-col gap-6">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-primary font-bold mb-1">Subscription Management</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Manage your Enterprise technical support subscription plans and recurring billing options.</p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col gap-6 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <span className="font-caption text-caption text-secondary font-semibold uppercase tracking-wider">Current Support Level</span>
              <h2 className="font-headline-md text-headline-md text-primary font-bold">{mockSubscription.planName}</h2>
            </div>
            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
              mockSubscription.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
              {mockSubscription.status}
            </span>
          </div>

          <div className="bg-surface-container-low rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <span className="block font-caption text-caption text-on-surface-variant uppercase font-bold mb-1">Price</span>
              <div className="font-headline-lg text-headline-lg text-secondary font-bold">
                {mockSubscription.price.toFixed(2)} € <span className="text-sm font-normal text-on-surface-variant">/ month</span>
              </div>
            </div>
            <div>
              <span className="block font-caption text-caption text-on-surface-variant uppercase font-bold mb-1">Next Billing Date</span>
              <span className="text-body-lg font-body-lg text-primary font-semibold">{mockSubscription.nextBillingDate}</span>
            </div>
          </div>

          {/* Features */}
          <div className="flex flex-col gap-3">
            <h3 className="font-label-sm text-label-sm text-on-surface font-bold">Included Support Benefits:</h3>
            <ul className="flex flex-col gap-3">
              {mockSubscription.features.map((feat, idx) => (
                <li key={idx} className="flex gap-3 items-start font-body-md text-body-md text-on-surface-variant">
                  <span className="material-symbols-outlined text-green-600 text-[18px] mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="border-t border-outline-variant/30 pt-6 flex flex-wrap gap-4">
            <button 
              onClick={handleChangePlan}
              className="bg-primary text-on-primary hover:bg-primary/95 font-bold px-6 py-3 rounded-lg font-label-sm text-label-sm transition-colors shadow-sm"
            >
              Change Subscription Plan
            </button>
            <button 
              onClick={handleCancelSubscription}
              className="border border-error text-error hover:bg-error-container/10 font-bold px-6 py-3 rounded-lg font-label-sm text-label-sm transition-colors"
            >
              Cancel Subscription
            </button>
          </div>
        </div>
      </div>

      {/* Payment details panel (Right Panel) */}
      <div className="w-full lg:w-80 flex-shrink-0">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col gap-6 shadow-sm">
          <div>
            <h3 className="font-headline-md text-headline-md text-primary font-bold mb-1" style={{ fontSize: '18px', lineHeight: '24px' }}>Payment Method</h3>
            <p className="font-caption text-caption text-on-surface-variant">Manage your credit card details for auto-billing checks.</p>
          </div>

          <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low/20 flex gap-3 items-center">
            <span className="material-symbols-outlined text-[32px] text-on-surface-variant">credit_card</span>
            <div>
              <span className="block font-body-md text-body-md font-bold text-primary">{mockSubscription.paymentMethod}</span>
              <span className="block font-caption text-caption text-on-surface-variant">Visa Premium Card</span>
            </div>
          </div>

          <button 
            onClick={handleUpdatePayment}
            className="w-full border border-outline text-primary hover:bg-surface-container font-bold py-2.5 rounded-lg font-label-sm text-label-sm transition-colors flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">edit</span>
            Update Billing Details
          </button>
        </div>
      </div>
    </div>
  );
}
