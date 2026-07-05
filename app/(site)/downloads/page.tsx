"use client";

import { useState } from "react";

const downloads = [
  { id: 1, type: "Driver", title: "Epson TM-T20III Printer Driver (Windows 10/11)", version: "v5.04", size: "32 MB", date: "May 2026" },
  { id: 2, type: "Driver", title: "Seypos Barcode Scanner USB Driver", version: "v2.1", size: "8 MB", date: "Jan 2026" },
  { id: 3, type: "Software", title: "TPV Soluciones Manager - Desktop App", version: "v14.2.1", size: "156 MB", date: "Jun 2026" },
  { id: 4, type: "Manual", title: "Smart POS Configuration Guide (PDF)", version: "v1.0", size: "4 MB", date: "Feb 2026" },
  { id: 5, type: "Utility", title: "Network Diagnostic Tool for POS", version: "v3.0", size: "12 MB", date: "Apr 2026" },
];

export default function DownloadsPage() {
  const [filter, setFilter] = useState("All");

  const filteredDownloads = filter === "All" ? downloads : downloads.filter(d => d.type === filter);

  return (
    <div className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-12 py-12 flex flex-col gap-8">
      <div className="text-center max-w-2xl mx-auto mb-4">
        <h1 className="text-[40px] font-bold text-primary mb-4">Download Center</h1>
        <p className="text-[16px] text-on-surface-variant">Get the latest drivers, software updates, and user manuals for your POS hardware.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-3">
        {["All", "Driver", "Software", "Manual", "Utility"].map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full font-bold text-[14px] transition-colors border ${
              filter === cat 
                ? "bg-secondary text-on-secondary border-secondary" 
                : "bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-secondary/50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Downloads List */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm mt-4">
        <ul className="divide-y divide-outline-variant/40">
          {filteredDownloads.map((item) => (
            <li key={item.id} className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-surface-container-low/30 transition-colors">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${
                  item.type === 'Driver' ? 'bg-blue-100 text-blue-700' :
                  item.type === 'Software' ? 'bg-purple-100 text-purple-700' :
                  item.type === 'Manual' ? 'bg-orange-100 text-orange-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  <span className="material-symbols-outlined">
                    {item.type === 'Driver' ? 'settings_suggest' :
                     item.type === 'Software' ? 'desktop_windows' :
                     item.type === 'Manual' ? 'menu_book' : 'build'}
                  </span>
                </div>
                <div>
                  <h3 className="text-[18px] font-bold text-primary">{item.title}</h3>
                  <div className="flex items-center gap-4 text-[13px] text-on-surface-variant mt-1 font-medium">
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">tag</span>{item.version}</span>
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">folder_zip</span>{item.size}</span>
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">calendar_month</span>{item.date}</span>
                  </div>
                </div>
              </div>
              <button className="w-full md:w-auto bg-primary text-on-primary px-6 py-2.5 rounded-lg font-bold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 shrink-0">
                <span className="material-symbols-outlined text-[20px]">download</span>
                Download
              </button>
            </li>
          ))}
          {filteredDownloads.length === 0 && (
            <li className="p-12 text-center text-on-surface-variant">No files found for this category.</li>
          )}
        </ul>
      </div>
    </div>
  );
}
