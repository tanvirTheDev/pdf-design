"use client";

import { FileText, Menu, X } from "lucide-react";

interface HeaderProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export function Header({ sidebarOpen, onToggleSidebar }: HeaderProps) {
  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center px-4 md:px-6 gap-3 shrink-0 z-30">
      {/* Hamburger — tablet only */}
      <button
        onClick={onToggleSidebar}
        className="hidden md:flex lg:hidden items-center justify-center w-8 h-8 rounded-md text-gray-500 hover:bg-gray-100 transition-colors"
        aria-label="Toggle sidebar"
      >
        {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      <div className="flex items-center gap-2 text-blue-600">
        <FileText size={20} />
        <span className="font-bold text-base md:text-lg text-gray-900">PDF Design Studio</span>
      </div>

      <span className="ml-1 text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium hidden sm:inline">
        SEO Agency
      </span>

      {/* Branding — right side */}
      <div className="ml-auto flex items-center gap-1.5 text-xs text-gray-400 hidden sm:flex">
        <span>Built by</span>
        <span className="font-semibold text-gray-600">Tanvir Ahamed</span>
        <span>·</span>
        <a
          href="https://datafever.technology"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-blue-600 hover:text-blue-700 hover:underline transition-colors"
        >
          DataFever Technology
        </a>
      </div>
    </header>
  );
}
