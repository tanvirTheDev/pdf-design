"use client";

import { useBuilderStore } from "@/store/builderStore";
import { cn } from "@/lib/utils";

const ALIGNMENTS = [
  { value: "left" as const, label: "Left" },
  { value: "center" as const, label: "Center" },
  { value: "right" as const, label: "Right" },
];

export function TitleSettingsPanel() {
  const { titleSettings, setTitleSettings } = useBuilderStore();

  return (
    <div className="space-y-4">
      {/* Show / Bold toggles */}
      <div className="flex gap-4">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={titleSettings.show}
            onChange={(e) => setTitleSettings({ show: e.target.checked })}
            className="w-4 h-4 accent-blue-600"
          />
          <span className="text-sm text-gray-700">Show Title</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={titleSettings.bold}
            onChange={(e) => setTitleSettings({ bold: e.target.checked })}
            className="w-4 h-4 accent-blue-600"
            disabled={!titleSettings.show}
          />
          <span className={cn("text-sm text-gray-700", !titleSettings.show && "opacity-40")}>Bold</span>
        </label>
      </div>

      {/* Alignment */}
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-2">Alignment</label>
        <div className="flex gap-2">
          {ALIGNMENTS.map((a) => (
            <button
              key={a.value}
              onClick={() => setTitleSettings({ alignment: a.value })}
              disabled={!titleSettings.show}
              className={cn(
                "flex-1 py-1.5 text-xs border rounded-md transition-colors",
                titleSettings.alignment === a.value
                  ? "bg-blue-600 text-white border-blue-600"
                  : "border-gray-200 text-gray-600 hover:border-blue-300",
                !titleSettings.show && "opacity-40 cursor-not-allowed"
              )}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-1">
          Title Size: {titleSettings.size}pt
        </label>
        <input
          type="range"
          min={14}
          max={48}
          value={titleSettings.size}
          onChange={(e) => setTitleSettings({ size: Number(e.target.value) })}
          disabled={!titleSettings.show}
          className="w-full accent-blue-600"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-0.5">
          <span>14pt</span><span>48pt</span>
        </div>
      </div>

      {/* Color */}
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-1">Title Color</label>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={titleSettings.color}
            onChange={(e) => setTitleSettings({ color: e.target.value })}
            disabled={!titleSettings.show}
            className="w-10 h-9 border border-gray-200 rounded cursor-pointer p-0.5"
          />
          <input
            type="text"
            value={titleSettings.color}
            onChange={(e) => setTitleSettings({ color: e.target.value })}
            disabled={!titleSettings.show}
            className="flex-1 text-sm border border-gray-200 rounded-md px-3 py-2 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );
}
