"use client";

import { useBuilderStore } from "@/store/builderStore";
import { ContentAlignment } from "@/types";
import { cn } from "@/lib/utils";

const ALIGNMENTS: { value: ContentAlignment; label: string }[] = [
  { value: "left", label: "Left" },
  { value: "center", label: "Center" },
  { value: "right", label: "Right" },
  { value: "justify", label: "Justify" },
];

const FONTS = [
  "Helvetica",
  "Arial",
  "Times New Roman",
  "Georgia",
  "Courier New",
];

export function StylePanel() {
  const { style, setStyle } = useBuilderStore();

  return (
    <div className="space-y-4">
      {/* Content Alignment */}
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-2">Content Alignment</label>
        <div className="grid grid-cols-4 gap-1.5">
          {ALIGNMENTS.map((a) => (
            <button
              key={a.value}
              onClick={() => setStyle({ contentAlignment: a.value })}
              className={cn(
                "py-1.5 text-xs border rounded-md transition-colors",
                style.contentAlignment === a.value
                  ? "bg-blue-600 text-white border-blue-600"
                  : "border-gray-200 text-gray-600 hover:border-blue-300"
              )}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Color */}
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-1">Primary Color</label>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={style.primaryColor}
            onChange={(e) => setStyle({ primaryColor: e.target.value })}
            className="w-10 h-9 border border-gray-200 rounded cursor-pointer p-0.5"
          />
          <input
            type="text"
            value={style.primaryColor}
            onChange={(e) => setStyle({ primaryColor: e.target.value })}
            className="flex-1 text-sm border border-gray-200 rounded-md px-3 py-2 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Font Family */}
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-1">Font Family</label>
        <select
          value={style.fontFamily}
          onChange={(e) => setStyle({ fontFamily: e.target.value })}
          className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {FONTS.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
      </div>

      {/* Font Size */}
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-1">
          Font Size: {style.fontSize}pt
        </label>
        <input
          type="range"
          min={8}
          max={18}
          value={style.fontSize}
          onChange={(e) => setStyle({ fontSize: Number(e.target.value) })}
          className="w-full accent-blue-600"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-0.5">
          <span>8pt</span><span>18pt</span>
        </div>
      </div>
    </div>
  );
}
