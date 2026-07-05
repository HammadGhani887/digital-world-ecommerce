import Link from "next/link";
import Image from "next/image";

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  // Mock data for any slug
  const title = params.slug === "verifactu-guide" 
    ? "The Ultimate Guide to VeriFactu Compliance for Spanish Retailers"
    : "Understanding Point of Sale Innovations in 2026";
    
  return (
    <div className="flex-grow w-full max-w-[800px] mx-auto px-4 md:px-8 py-16">
      
      {/* Breadcrumb */}
      <Link href="/blog" className="text-secondary hover:underline flex items-center gap-1 text-[14px] font-medium mb-8">
        <span className="material-symbols-outlined text-[18px]">arrow_back</span>
        Back to Blog
      </Link>

      {/* Article Header */}
      <header className="mb-10">
        <div className="flex items-center gap-4 mb-6">
          <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[12px] font-bold uppercase tracking-wider">
            Regulations
          </span>
          <span className="text-on-surface-variant text-[14px] font-medium">July 2, 2026 • 5 min read</span>
        </div>
        <h1 className="text-[40px] md:text-[56px] font-bold text-primary leading-tight mb-8">
          {title}
        </h1>
        
        {/* Author */}
        <div className="flex items-center gap-4 border-y border-outline-variant py-4">
          <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-outline-variant">person</span>
          </div>
          <div>
            <div className="font-bold text-primary">Carlos Rodríguez</div>
            <div className="text-[14px] text-on-surface-variant">Lead Compliance Expert, TPV Soluciones</div>
          </div>
        </div>
      </header>

      {/* Hero Image Mock */}
      <div className="w-full h-[400px] bg-surface-container rounded-2xl mb-12 flex items-center justify-center border border-outline-variant">
        <span className="material-symbols-outlined text-[100px] text-outline-variant">policy</span>
      </div>

      {/* Article Content */}
      <article className="prose prose-slate prose-lg max-w-none text-on-surface-variant prose-headings:text-primary prose-a:text-secondary">
        <p className="lead text-[20px]">
          If you operate a business in Spain, you have likely heard of the upcoming VeriFactu regulations. Designed by the Spanish Tax Agency (AEAT) to combat tax fraud, VeriFactu imposes strict requirements on billing and POS software. But what does this mean for your daily operations?
        </p>

        <h2>What is VeriFactu?</h2>
        <p>
          VeriFactu is the colloquial name for the new regulation that mandates specific technical specifications for billing software. Any software used to issue invoices or simplified invoices (tickets) must guarantee the integrity, conservation, accessibility, legibility, traceability, and inalterability of billing records.
        </p>

        <h2>Key Deadlines</h2>
        <p>
          While exact deployment dates have seen slight adjustments, businesses are expected to fully transition to certified VeriFactu software by <strong>July 1, 2026</strong>. 
        </p>
        
        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg my-8">
          <h3 className="text-blue-900 mt-0">Important Note for Basque Country Businesses</h3>
          <p className="text-blue-800 mb-0">
            If your fiscal residence is in Álava, Bizkaia, or Gipuzkoa, you are subject to <strong>TicketBAI</strong>, not VeriFactu. Ensure you are reading our TicketBAI guidelines instead.
          </p>
        </div>

        <h2>How TPV Soluciones is Preparing</h2>
        <p>
          We have updated our entire suite of software products to comply with the VeriFactu requirements. If you have an active maintenance plan, your software will be updated over-the-air automatically before the deadline.
        </p>
        <ul>
          <li>Automatic generation of secure hash codes for every invoice.</li>
          <li>Real-time XML submission to the AEAT (optional but recommended mode).</li>
          <li>Event logs to trace any alterations.</li>
        </ul>
      </article>

      {/* Footer Share */}
      <div className="mt-16 pt-8 border-t border-outline-variant flex items-center justify-between">
        <span className="font-bold text-primary">Share this article</span>
        <div className="flex gap-2">
          <button className="w-10 h-10 rounded-full bg-surface-container hover:bg-secondary/10 flex items-center justify-center text-primary transition-colors">
            <span className="material-symbols-outlined">share</span>
          </button>
        </div>
      </div>
    </div>
  );
}