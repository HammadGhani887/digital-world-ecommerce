"use client";

import { useState } from "react";
import { mockVideos } from "@/lib/mockAccountData";

export default function TrainingPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const categories = ["All", "POS Setup", "Printers", "Software Training", "Troubleshooting"];

  const filteredVideos = selectedCategory === "All"
    ? mockVideos
    : mockVideos.filter(v => v.category === selectedCategory);

  const handlePlayVideo = (title: string) => {
    alert(`Playing training video: ${title}`);
  };

  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="font-headline-lg text-headline-lg text-primary font-bold mb-1">Training Library</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">Access exclusive video tutorials, setup guides, and troubleshooting walkthroughs for your hardware.</p>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-outline-variant/30">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full border transition-all font-label-sm text-label-sm ${
              selectedCategory === cat
                ? 'bg-secondary text-on-secondary border-secondary font-bold shadow-sm'
                : 'border-outline-variant text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVideos.map((video) => (
          <div key={video.id} className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden hover:shadow-lg transition-shadow group flex flex-col h-full">
            {/* Thumbnail */}
            <div className="relative aspect-video bg-surface-container overflow-hidden">
              <img 
                src={video.thumbnail} 
                alt={video.title} 
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/35 flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => handlePlayVideo(video.title)}
                  className="w-12 h-12 rounded-full bg-secondary text-on-secondary flex items-center justify-center hover:scale-110 transition-transform shadow-md"
                >
                  <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                </button>
              </div>
              <span className="absolute bottom-2 right-2 bg-black/75 text-white text-xs font-medium px-2 py-0.5 rounded font-mono">
                {video.duration}
              </span>
            </div>

            {/* Meta */}
            <div className="p-4 flex flex-col flex-grow">
              <span className="font-caption text-caption text-secondary font-semibold uppercase tracking-wider mb-1">
                {video.category}
              </span>
              <h3 className="font-body-md text-body-md font-bold text-primary mb-2 line-clamp-2">
                {video.title}
              </h3>
              <p className="font-caption text-caption text-on-surface-variant line-clamp-3 mb-4">
                {video.description}
              </p>
              
              <button 
                onClick={() => handlePlayVideo(video.title)}
                className="mt-auto text-primary hover:text-secondary font-label-sm text-label-sm font-bold flex items-center gap-1 hover:underline"
              >
                Watch Video Tutorial <span className="material-symbols-outlined text-[16px]">arrow_right_alt</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
