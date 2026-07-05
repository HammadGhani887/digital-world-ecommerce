import InfoPageTemplate from "@/components/InfoPageTemplate";

export default function ReturnPolicyPage() {
  return (
    <InfoPageTemplate title="Return & Refund Policy">
      <div className="flex flex-col gap-6 text-[16px] leading-relaxed">
        <p>
          At TPV Soluciones, we strive to ensure you are completely satisfied with your purchase. If you are not entirely happy with your hardware, we're here to help.
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">1. Hardware Returns (B2B)</h2>
        <p>
          As a B2B supplier, our return policy differs from standard consumer regulations. Returns are generally accepted within <strong>14 days</strong> of the delivery date under the following conditions:
        </p>
        <ul className="list-disc pl-6 flex flex-col gap-2">
          <li>The equipment must be completely unused and in its original, unopened packaging.</li>
          <li>All accessories, manuals, and protective materials must be included.</li>
          <li>Custom-configured hardware or specialized orders cannot be returned unless defective.</li>
        </ul>
        <p>
          Please note that approved non-defective returns may be subject to a restocking fee of up to 15% of the purchase price.
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">2. Software Subscriptions</h2>
        <p>
          Software licenses and monthly subscriptions are non-refundable. However, you may cancel your subscription at any time, and you will not be billed for subsequent billing cycles. We recommend utilizing our free trial periods before committing to an annual plan.
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">3. Defective Items (RMA)</h2>
        <p>
          If you receive a defective item, please contact our Technical Support team immediately. Most hardware is covered by a standard 2-year warranty (or up to 3 years for specific brands). We will provide you with an RMA (Return Merchandise Authorization) number and arrange for repair or replacement at no additional cost.
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">4. How to initiate a return</h2>
        <p>
          To initiate a return or RMA, please navigate to your <strong>My Account &gt; Warranties</strong> section, or contact our support team at <a href="mailto:support@tpvsoluciones.com" className="text-secondary hover:underline">support@tpvsoluciones.com</a>. Do not send items back without an approved RMA number, as they will be rejected by our warehouse.
        </p>
      </div>
    </InfoPageTemplate>
  );
}