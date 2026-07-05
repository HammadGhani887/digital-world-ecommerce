import InfoPageTemplate from "@/components/InfoPageTemplate";

export default function ShippingPage() {
  return (
    <InfoPageTemplate title="Shipping Information">
      <div className="flex flex-col gap-6 text-[16px] leading-relaxed">
        <p>
          We know that having your POS hardware running smoothly is critical to your business operations. That's why we have partnered with top-tier logistics providers to ensure fast, reliable delivery across the Iberian Peninsula and Balearic Islands.
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">Delivery Times</h2>
        <p>
          All orders placed before 14:00 (CET) on a business day are processed and dispatched the same day.
        </p>
        <ul className="list-disc pl-6 flex flex-col gap-2">
          <li><strong>Spain (Peninsula):</strong> 24-48 hours</li>
          <li><strong>Balearic Islands:</strong> 48-72 hours</li>
          <li><strong>Portugal (Peninsula):</strong> 24-48 hours</li>
          <li><strong>Canary Islands, Ceuta & Melilla:</strong> Please contact us for custom shipping arrangements and customs clearance details.</li>
        </ul>

        <h2 className="text-[24px] font-bold text-primary mt-4">Shipping Costs</h2>
        <p>
          We offer flat-rate B2B shipping based on your location:
        </p>
        <div className="bg-surface-container-low rounded-lg p-6 border border-outline-variant my-2">
          <ul className="flex flex-col gap-3 font-medium">
            <li className="flex justify-between items-center border-b border-outline-variant/40 pb-2">
              <span>Spain & Portugal (Peninsula)</span>
              <span>€9.90 (Free on orders over €300)</span>
            </li>
            <li className="flex justify-between items-center pt-1">
              <span>Balearic Islands</span>
              <span>€19.90</span>
            </li>
          </ul>
        </div>

        <h2 className="text-[24px] font-bold text-primary mt-4">Dropshipping for Distributors</h2>
        <p>
          If you are registered in our B2B Partner Program, we offer blind dropshipping services. We can ship the equipment directly to your end-client without any TPV Soluciones branding or invoices on the packaging, saving you time and logistics costs.
        </p>
      </div>
    </InfoPageTemplate>
  );
}