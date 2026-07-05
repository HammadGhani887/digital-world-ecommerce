import InfoPageTemplate from "@/components/InfoPageTemplate";

export default function LegalNoticePage() {
  return (
    <InfoPageTemplate title="Legal Notice">
      <div className="flex flex-col gap-6 text-[16px] leading-relaxed">
        <p>
          In compliance with the duty of information contained in article 10 of Law 34/2002, of July 11, on Services of the Information Society and Electronic Commerce (LSSICE), the following identifying data of the company are detailed below.
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">1. Identifying Data</h2>
        <div className="bg-surface-container-low rounded-lg p-6 border border-outline-variant">
          <ul className="flex flex-col gap-2 font-medium">
            <li><strong>Company Name:</strong> TPV Soluciones S.L.</li>
            <li><strong>VAT Number (CIF):</strong> B-12345678</li>
            <li><strong>Registered Address:</strong> Calle Innovación 45, 28022 Madrid, Spain</li>
            <li><strong>Email:</strong> info@tpvsoluciones.com</li>
            <li><strong>Telephone:</strong> +34 912 345 678</li>
            <li><strong>Commercial Registry:</strong> Registered in the Commercial Registry of Madrid, Volume 1234, Folio 56, Section 8, Sheet M-78901, Registration 1.</li>
          </ul>
        </div>

        <h2 className="text-[24px] font-bold text-primary mt-4">2. Terms of Use</h2>
        <p>
          Accessing and using this portal implies the condition of User, accepting, from that moment, the General Conditions of Use reflected herein. These Conditions apply regardless of the General Contracting Conditions that may be mandatory.
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">3. Intellectual and Industrial Property</h2>
        <p>
          TPV Soluciones S.L., by itself or as an assignee, is the owner of all intellectual and industrial property rights of its website, as well as the elements contained therein (by way of example: images, sound, audio, video, software or texts; brands or logos, color combinations, structure and design, selection of materials used, etc.). All rights reserved.
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">4. Exclusion of Guarantees and Liability</h2>
        <p>
          TPV Soluciones S.L. is not responsible, under any circumstances, for damages of any kind that may cause, by way of example: errors or omissions in the contents, lack of availability of the portal, or the transmission of viruses or malicious or harmful programs in the contents, despite having adopted all the necessary technological measures to prevent it.
        </p>
      </div>
    </InfoPageTemplate>
  );
}