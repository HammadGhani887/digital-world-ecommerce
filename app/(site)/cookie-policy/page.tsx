import InfoPageTemplate from "@/components/InfoPageTemplate";

export default function CookiePolicyPage() {
  return (
    <InfoPageTemplate title="Cookie Policy">
      <div className="flex flex-col gap-6 text-[16px] leading-relaxed">
        <p className="text-on-surface-variant font-medium">Last updated: July 2026</p>
        
        <p>
          This Cookie Policy explains how TPV Soluciones uses cookies and similar technologies to recognize you when you visit our website. It explains what these technologies are and why we use them, as well as your rights to control our use of them.
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">What are cookies?</h2>
        <p>
          Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners to make their websites work, or to work more efficiently, as well as to provide reporting information.
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">Why do we use cookies?</h2>
        <p>
          We use first and third-party cookies for several reasons. Some cookies are required for technical reasons in order for our website to operate, and we refer to these as "essential" or "strictly necessary" cookies. For example, to keep you logged into your B2B account or to remember items in your shopping cart.
        </p>

        <h2 className="text-[24px] font-bold text-primary mt-4">Types of cookies we use</h2>
        <ul className="list-disc pl-6 flex flex-col gap-3">
          <li>
            <strong>Essential Cookies:</strong> These cookies are strictly necessary to provide you with services available through our website and to use some of its features.
          </li>
          <li>
            <strong>Performance and Functionality Cookies:</strong> These cookies are used to enhance the performance and functionality of our website but are non-essential to their use. However, without these cookies, certain functionality may become unavailable.
          </li>
          <li>
            <strong>Analytics and Customization Cookies:</strong> These cookies collect information that is used either in aggregate form to help us understand how our website is being used or how effective our marketing campaigns are, or to help us customize our website for you.
          </li>
        </ul>

        <h2 className="text-[24px] font-bold text-primary mt-4">How can I control cookies?</h2>
        <p>
          You have the right to decide whether to accept or reject cookies. You can exercise your cookie preferences by clicking on the appropriate opt-out links provided in our cookie consent banner. You can also set or amend your web browser controls to accept or refuse cookies.
        </p>
      </div>
    </InfoPageTemplate>
  );
}