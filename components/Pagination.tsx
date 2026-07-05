"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  useLinks?: boolean; // If true, generates URLs with ?page=X instead of calling onPageChange
}

export default function Pagination({ currentPage, totalPages, onPageChange, useLinks = true }: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  const createPageUrl = (pageNumber: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  const renderButton = (pageNum: number) => {
    const isCurrent = pageNum === currentPage;
    const baseClass = "w-10 h-10 flex items-center justify-center rounded-lg transition-colors font-medium text-sm";
    const activeClass = "bg-secondary text-white font-bold";
    const inactiveClass = "border border-gray-200 text-gray-700 hover:bg-gray-50";

    if (useLinks) {
      return (
        <Link 
          key={pageNum}
          href={createPageUrl(pageNum)}
          className={`${baseClass} ${isCurrent ? activeClass : inactiveClass}`}
        >
          {pageNum}
        </Link>
      );
    } else {
      return (
        <button 
          key={pageNum}
          onClick={() => onPageChange?.(pageNum)}
          className={`${baseClass} ${isCurrent ? activeClass : inactiveClass}`}
        >
          {pageNum}
        </button>
      );
    }
  };

  return (
    <div className="flex justify-center items-center mt-8 mb-4">
      <nav className="flex items-center gap-2">
        {useLinks ? (
          <Link 
            href={currentPage > 1 ? createPageUrl(currentPage - 1) : '#'} 
            className={`w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 transition-colors ${currentPage === 1 ? 'text-gray-300 pointer-events-none cursor-not-allowed' : 'text-gray-700 hover:bg-gray-50'}`}
          >
            <span className="material-symbols-outlined text-[20px]">chevron_left</span>
          </Link>
        ) : (
          <button 
            onClick={() => onPageChange?.(currentPage - 1)}
            disabled={currentPage === 1}
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="material-symbols-outlined text-[20px]">chevron_left</span>
          </button>
        )}

        {pages.map(renderButton)}

        {useLinks ? (
          <Link 
            href={currentPage < totalPages ? createPageUrl(currentPage + 1) : '#'} 
            className={`w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 transition-colors ${currentPage === totalPages ? 'text-gray-300 pointer-events-none cursor-not-allowed' : 'text-gray-700 hover:bg-gray-50'}`}
          >
            <span className="material-symbols-outlined text-[20px]">chevron_right</span>
          </Link>
        ) : (
          <button 
            onClick={() => onPageChange?.(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="material-symbols-outlined text-[20px]">chevron_right</span>
          </button>
        )}
      </nav>
    </div>
  );
}
