import InfoPageTemplate from "@/components/InfoPageTemplate";

export default function TicketBAIPage() {
  return (
    <InfoPageTemplate title="TicketBAI Compliance">
      <div className="flex flex-col gap-6">
        <p className="text-[16px] leading-relaxed">
          TicketBAI is a joint project of the Provincial Treasuries and the Basque Government whose objective is the implementation of a series of legal and technical obligations in the invoicing software of all individuals and legal entities that carry out an economic activity under the jurisdiction of the Basque Country.
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">Is TPV Soluciones TicketBAI compliant?</h2>
        <p className="text-[16px] leading-relaxed">
          <strong>Yes.</strong> All of our POS software solutions and integrated hardware bundles are fully compliant with the TicketBAI regulations. We are officially registered as a guarantor software provider by the three Provincial Treasuries (Álava, Bizkaia, and Gipuzkoa).
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">How does it work?</h2>
        <ul className="list-disc pl-6 flex flex-col gap-3 text-[16px]">
          <li><strong>QR Code Generation:</strong> Every receipt printed from our terminals will automatically include the required TicketBAI QR code and TBAI identifier code.</li>
          <li><strong>Digital Signature:</strong> Invoices are digitally signed using an electronic certificate to prevent manipulation.</li>
          <li><strong>Automatic Dispatch:</strong> The software automatically sends the required XML files to the corresponding Provincial Treasury in real-time or as stipulated by the specific provincial regulation.</li>
        </ul>

        <h2 className="text-[24px] font-bold text-primary mt-4">Getting Started</h2>
        <p className="text-[16px] leading-relaxed">
          When you purchase a system from us, our technical team will help you configure the TicketBAI module during the initial setup process. You will need to provide your digital certificate (Certificado Digital) to complete the configuration.
        </p>
      </div>
    </InfoPageTemplate>
  );
}