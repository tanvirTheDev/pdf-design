"use client";

import { cn } from "@/lib/utils";
import { Palette, ListOrdered, FileText, Eye } from "lucide-react";

export type MobileTab = "style" | "titles" | "content" | "preview";

const TABS: { id: MobileTab; label: string; icon: React.ReactNode }[] = [
  { id: "style", label: "Style", icon: <Palette size={16} /> },
  { id: "titles", label: "Titles", icon: <ListOrdered size={16} /> },
  { id: "content", label: "Content", icon: <FileText size={16} /> },
  { id: "preview", label: "Preview", icon: <Eye size={16} /> },
];

interface MobileNavProps {
  active: MobileTab;
  onChange: (tab: MobileTab) => void;
}

export function MobileNav({ active, onChange }: MobileNavProps) {
  return (
    <nav className="md:hidden flex border-b border-gray-200 bg-white shrink-0">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={cn(
            "flex-1 flex flex-col items-center gap-1 py-2.5 text-xs font-medium transition-colors",
            active === tab.id
              ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50"
              : "text-gray-500 hover:text-gray-700"
          )}
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
