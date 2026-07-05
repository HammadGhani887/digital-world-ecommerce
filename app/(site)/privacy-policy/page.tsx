import InfoPageTemplate from "@/components/InfoPageTemplate";

export default function PrivacyPolicyPage() {
  return (
    <InfoPageTemplate title="Privacy Policy">
      <div className="flex flex-col gap-6 text-[16px] leading-relaxed">
        <p className="text-on-surface-variant font-medium">Last updated: July 2026</p>
        
        <p>
          At TPV Soluciones, we are committed to protecting your privacy and ensuring that your personal and business data is handled in a safe and responsible manner. This policy outlines how we collect, use, and protect your data in compliance with the General Data Protection Regulation (GDPR).
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">1. Data Controller</h2>
        <p>
          The data controller responsible for your personal information is TPV Soluciones S.L., registered in Spain. If you have any questions regarding your data, you can contact our Data Protection Officer at privacy@tpvsoluciones.com.
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">2. What Data We Collect</h2>
        <ul className="list-disc pl-6 flex flex-col gap-2">
          <li><strong>Identity Data:</strong> First name, last name, username, and company details.</li>
          <li><strong>Contact Data:</strong> Billing address, delivery address, email address, and telephone numbers.</li>
          <li><strong>Financial Data:</strong> Bank account and payment card details (processed securely via Stripe; we do not store full card numbers).</li>
          <li><strong>Transaction Data:</strong> Details about payments to and from you and other details of products and services you have purchased from us.</li>
        </ul>

        <h2 className="text-[24px] font-bold text-primary mt-4">3. How We Use Your Data</h2>
        <p>
          We only use your personal data when the law allows us to. Most commonly, we will use your data in the following circumstances:
        </p>
        <ul className="list-disc pl-6 flex flex-col gap-2">
          <li>To process and deliver your order, including managing payments and fees.</li>
          <li>To manage our relationship with you, including notifying you about changes to our terms or privacy policy.</li>
          <li>To provide technical support and warranty services for your hardware or software.</li>
        </ul>

        <h2 className="text-[24px] font-bold text-primary mt-4">4. Your Legal Rights</h2>
        <p>
          Under the GDPR, you have rights regarding your personal data, including the right to request access, correction, erasure, restriction, transfer, and to object to processing. To exercise any of these rights, please contact us.
        </p>
      </div>
    </InfoPageTemplate>
  );
}