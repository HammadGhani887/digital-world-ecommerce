import Link from "next/link";

const blogPosts = [
  {
    id: "verifactu-guide",
    title: "The Ultimate Guide to VeriFactu Compliance for Spanish Retailers",
    excerpt: "Everything you need to know about the upcoming VeriFactu regulations, deadlines, and how to prepare your point of sale system.",
    category: "Regulations",
    date: "July 2, 2026",
    imageIcon: "policy"
  },
  {
    id: "top-5-pos-terminals-2026",
    title: "Top 5 POS Terminals for Restaurants in 2026",
    excerpt: "We review the best all-in-one touch terminals for high-volume hospitality environments, featuring Seypos, Epson, and Custom.",
    category: "Hardware",
    date: "June 25, 2026",
    imageIcon: "point_of_sale"
  },
  {
    id: "inventory-management-tips",
    title: "5 Tips for Perfect Multi-Store Inventory Sync",
    excerpt: "Stop losing track of stock. Learn how to leverage our Pro Software tier to perfectly sync inventory across all your physical locations.",
    category: "Software",
    date: "June 15, 2026",
    imageIcon: "inventory_2"
  },
  {
    id: "ticketbai-success-story",
    title: "Case Study: Migrating 50 Stores to TicketBAI in 30 Days",
    excerpt: "How a major Basque retail chain successfully updated all their terminals to comply with TicketBAI without a single day of downtime.",
    category: "Case Study",
    date: "May 28, 2026",
    imageIcon: "storefront"
  }
];

export default function BlogPage() {
  return (
    <div className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-12 py-16">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-[48px] font-bold text-primary mb-6">TPV Insights</h1>
        <p className="text-[18px] text-on-surface-variant">
          Expert advice on POS hardware, software tutorials, and the latest updates on Spanish invoicing regulations like TicketBAI and VeriFactu.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {blogPosts.map((post) => (
          <Link href={`/blog/${post.id}`} key={post.id} className="group flex flex-col bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-secondary/50 transition-all">
            <div className="h-[240px] bg-surface-container flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors z-0"></div>
              <span className="material-symbols-outlined text-[80px] text-primary/40 z-10 transform group-hover:scale-110 transition-transform duration-500">{post.imageIcon}</span>
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex items-center justify-between mb-4">
                <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[12px] font-bold uppercase tracking-wider">
                  {post.category}
                </span>
                <span className="text-on-surface-variant text-[14px] font-medium">{post.date}</span>
              </div>
              <h2 className="text-[24px] font-bold text-primary mb-3 group-hover:text-secondary transition-colors leading-tight">
                {post.title}
              </h2>
              <p className="text-[16px] text-on-surface-variant line-clamp-3 mb-6">
                {post.excerpt}
              </p>
              <div className="mt-auto flex items-center gap-2 text-secondary font-bold text-[15px]">
                Read Article
                <span className="material-symbols-outlined text-[18px] transform group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}