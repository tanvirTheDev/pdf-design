"use client";

import { useBuilderStore } from "@/store/builderStore";
import { PageNumFormat, PageNumPosition } from "@/types";
import { cn } from "@/lib/utils";

const FORMATS: { value: PageNumFormat; label: string }[] = [
  { value: "number", label: "1" },
  { value: "page-n", label: "Page 1" },
  { value: "page-n-of-total", label: "Page 1 of 5" },
  { value: "n-slash-total", label: "1 / 5" },
];

const POSITIONS: { value: PageNumPosition; label: string }[] = [
  { value: "bottom-left", label: "Bottom Left" },
  { value: "bottom-center", label: "Bottom Center" },
  { value: "bottom-right", label: "Bottom Right" },
];

export function PageNumberPanel() {
  const { pageNumbers, setPageNumbers } = useBuilderStore();

  return (
    <div className="space-y-4">
      {/* Enable toggle */}
      <label className="flex items-center gap-3 cursor-pointer">
        <div
          onClick={() => setPageNumbers({ enabled: !pageNumbers.enabled })}
          className={cn(
            "relative w-10 h-5 rounded-full transition-colors",
            pageNumbers.enabled ? "bg-blue-600" : "bg-gray-300"
          )}
        >
          <div
            className={cn(
              "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform",
              pageNumbers.enabled ? "translate-x-5" : "translate-x-0.5"
            )}
          />
        </div>
        <span className="text-sm font-medium text-gray-700">
          Page Numbers {pageNumbers.enabled ? "ON" : "OFF"}
        </span>
      </label>

      {pageNumbers.enabled && (
        <>
          {/* Format */}
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-2">Format</label>
            <div className="grid grid-cols-2 gap-2">
              {FORMATS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setPageNumbers({ format: f.value })}
                  className={cn(
                    "py-2 px-3 text-xs border rounded-md transition-colors text-left",
                    pageNumbers.format === f.value
                      ? "bg-blue-600 text-white border-blue-600"
                      : "border-gray-200 text-gray-600 hover:border-blue-300"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Position */}
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-2">Position</label>
            <div className="space-y-1.5">
              {POSITIONS.map((p) => (
                <label key={p.value} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="pagenum-position"
                    checked={pageNumbers.position === p.value}
                    onChange={() => setPageNumbers({ position: p.value })}
                    className="accent-blue-600"
                  />
                  <span className="text-sm text-gray-700">{p.label}</span>
                </label>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
