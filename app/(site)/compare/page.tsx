"use client";

const products = [
  { id: 1, name: "Seypos 500W", price: "€599", processor: "Intel Celeron J1900", ram: "4GB DDR3", screen: "15\" Capacitive", os: "Windows 10 IoT" },
  { id: 2, name: "Seypos Z20", price: "€799", processor: "Intel Core i3", ram: "8GB DDR4", screen: "15.6\" True Flat", os: "Windows 10 Pro" },
  { id: 3, name: "Seypos Z40", price: "€1,099", processor: "Intel Core i5", ram: "8GB DDR4", screen: "15.6\" Bezel-free", os: "Windows 10 Pro" },
];

export default function ComparePage() {
  return (
    <div className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-12 py-12 flex flex-col gap-10">
      <div className="text-center">
        <h1 className="text-[36px] font-bold text-primary mb-4">Compare Products</h1>
        <p className="text-[16px] text-on-surface-variant max-w-2xl mx-auto">Compare specifications of our top-selling POS terminals side by side to find the perfect fit for your business.</p>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b-2 border-outline-variant">
                <th className="py-6 px-6 bg-surface-container-low w-1/4">
                  <span className="font-bold text-[18px] text-primary">Features</span>
                </th>
                {products.map(p => (
                  <th key={p.id} className="py-6 px-6 text-center w-1/4 align-top">
                    <div className="w-32 h-32 bg-surface-container rounded-lg mx-auto mb-4 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[64px] text-outline-variant">point_of_sale</span>
                    </div>
                    <h3 className="text-[20px] font-bold text-primary">{p.name}</h3>
                    <p className="text-[18px] font-bold text-secondary mt-1 mb-4">{p.price}</p>
                    <button className="bg-primary text-on-primary px-6 py-2 rounded-lg font-bold text-[14px] hover:bg-primary/90 transition-colors w-full">
                      Add to Cart
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40">
              <tr className="hover:bg-surface-container-low/30 transition-colors">
                <td className="py-4 px-6 font-bold text-on-surface-variant bg-surface-container-low/50">Processor</td>
                {products.map(p => <td key={p.id} className="py-4 px-6 text-center font-medium">{p.processor}</td>)}
              </tr>
              <tr className="hover:bg-surface-container-low/30 transition-colors">
                <td className="py-4 px-6 font-bold text-on-surface-variant bg-surface-container-low/50">Memory (RAM)</td>
                {products.map(p => <td key={p.id} className="py-4 px-6 text-center font-medium">{p.ram}</td>)}
              </tr>
              <tr className="hover:bg-surface-container-low/30 transition-colors">
                <td className="py-4 px-6 font-bold text-on-surface-variant bg-surface-container-low/50">Screen Type</td>
                {products.map(p => <td key={p.id} className="py-4 px-6 text-center font-medium">{p.screen}</td>)}
              </tr>
              <tr className="hover:bg-surface-container-low/30 transition-colors">
                <td className="py-4 px-6 font-bold text-on-surface-variant bg-surface-container-low/50">Operating System</td>
                {products.map(p => <td key={p.id} className="py-4 px-6 text-center font-medium">{p.os}</td>)}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
