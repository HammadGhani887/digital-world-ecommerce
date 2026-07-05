import InfoPageTemplate from "@/components/InfoPageTemplate";

export default function PaymentMethodsPage() {
  return (
    <InfoPageTemplate title="Payment Methods">
      <div className="flex flex-col gap-6 text-[16px] leading-relaxed">
        <p>
          To make purchasing as convenient as possible for our B2B and enterprise customers, we offer a variety of secure payment methods for hardware purchases, software subscriptions, and maintenance plans.
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">1. Credit and Debit Cards</h2>
        <p>
          We accept all major credit and debit cards, including Visa, MasterCard, and American Express. Card payments are processed securely through Stripe, featuring 3D Secure authentication to guarantee maximum security.
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">2. Bank Transfer / SEPA Direct Debit</h2>
        <p>
          For large hardware orders or B2B distributors, we accept standard bank transfers. Your order will be dispatched once the funds have cleared in our account. 
        </p>
        <p>
          For recurring software subscriptions and maintenance plans, we require a SEPA Direct Debit mandate to automatically process monthly or annual payments.
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">3. Flexible Financing (Sequra)</h2>
        <p>
          Need to equip your business now but pay later? Through our partnership with Sequra, we offer instant B2B financing options. You can choose to split your payment across 3, 6, 12, or 24 monthly installments directly at checkout, subject to instant approval.
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">4. Invoicing</h2>
        <p>
          All payments generate an automatic, legally compliant VAT invoice. You can download all your past and current invoices at any time by logging into the <strong>My Account &gt; Dashboard</strong> section.
        </p>
      </div>
    </InfoPageTemplate>
  );
}