"use client";

import { useBuilderStore } from "@/store/builderStore";
import { PageSize, Orientation, MarginPreset } from "@/types";
import { cn } from "@/lib/utils";

const PAGE_SIZES: { value: PageSize; label: string; desc: string }[] = [
  { value: "A4", label: "A4", desc: "210 × 297mm" },
  { value: "Letter", label: "Letter", desc: "8.5 × 11in" },
  { value: "Legal", label: "Legal", desc: "8.5 × 14in" },
];

const ORIENTATIONS: { value: Orientation; label: string }[] = [
  { value: "portrait", label: "Portrait" },
  { value: "landscape", label: "Landscape" },
];

const MARGIN_PRESETS: { value: MarginPreset; label: string }[] = [
  { value: "small", label: "Small (7mm)" },
  { value: "medium", label: "Medium (14mm)" },
  { value: "large", label: "Large (21mm)" },
  { value: "custom", label: "Custom" },
];

export function PageLayoutPanel() {
  const { pageLayout, setPageLayout } = useBuilderStore();

  return (
    <div className="space-y-4">
      {/* Page Size */}
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-2">Page Size</label>
        <div className="grid grid-cols-3 gap-2">
          {PAGE_SIZES.map((s) => (
            <button
              key={s.value}
              onClick={() => setPageLayout({ size: s.value })}
              className={cn(
                "py-2 px-2 text-center border rounded-md transition-colors",
                pageLayout.size === s.value
                  ? "bg-blue-600 text-white border-blue-600"
                  : "border-gray-200 text-gray-600 hover:border-blue-300"
              )}
            >
              <div className="text-xs font-semibold">{s.label}</div>
              <div className={cn("text-[10px] mt-0.5", pageLayout.size === s.value ? "text-blue-100" : "text-gray-400")}>
                {s.desc}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Orientation */}
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-2">Orientation</label>
        <div className="flex gap-2">
          {ORIENTATIONS.map((o) => (
            <button
              key={o.value}
              onClick={() => setPageLayout({ orientation: o.value })}
              className={cn(
                "flex-1 py-2 text-xs border rounded-md transition-colors",
                pageLayout.orientation === o.value
                  ? "bg-blue-600 text-white border-blue-600"
                  : "border-gray-200 text-gray-600 hover:border-blue-300"
              )}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      {/* Margins */}
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-2">Margins</label>
        <div className="grid grid-cols-2 gap-2">
          {MARGIN_PRESETS.map((m) => (
            <button
              key={m.value}
              onClick={() => setPageLayout({ marginPreset: m.value })}
              className={cn(
                "py-2 px-3 text-xs border rounded-md transition-colors text-left",
                pageLayout.marginPreset === m.value
                  ? "bg-blue-600 text-white border-blue-600"
                  : "border-gray-200 text-gray-600 hover:border-blue-300"
              )}
            >
              {m.label}
            </button>
          ))}
        </div>

        {pageLayout.marginPreset === "custom" && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            {(["customTop", "customRight", "customBottom", "customLeft"] as const).map((key) => {
              const label = key.replace("custom", "");
              return (
                <div key={key}>
                  <label className="text-xs text-gray-500 block mb-0.5">{label}</label>
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      min={0}
                      max={120}
                      value={pageLayout[key]}
                      onChange={(e) => setPageLayout({ [key]: Number(e.target.value) })}
                      className="w-full text-sm border border-gray-200 rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <span className="text-xs text-gray-400">pt</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
