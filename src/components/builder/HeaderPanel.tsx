"use client";

import { useBuilderStore } from "@/store/builderStore";
import { cn } from "@/lib/utils";

export function HeaderPanel() {
  const { header, setHeader } = useBuilderStore();

  return (
    <div className="space-y-4">
      {/* Enable toggle */}
      <label className="flex items-center gap-3 cursor-pointer">
        <div
          onClick={() => setHeader({ enabled: !header.enabled })}
          className={cn(
            "relative w-10 h-5 rounded-full transition-colors",
            header.enabled ? "bg-blue-600" : "bg-gray-300"
          )}
        >
          <div
            className={cn(
              "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform",
              header.enabled ? "translate-x-5" : "translate-x-0.5"
            )}
          />
        </div>
        <span className="text-sm font-medium text-gray-700">
          Header {header.enabled ? "ON" : "OFF"}
        </span>
      </label>

      {header.enabled && (
        <>
          {/* Header text */}
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1">Header Text</label>
            <input
              type="text"
              value={header.text}
              onChange={(e) => setHeader({ text: e.target.value })}
              placeholder="e.g. My Agency Name"
              className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Background + Text colors */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Background</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={header.backgroundColor}
                  onChange={(e) => setHeader({ backgroundColor: e.target.value })}
                  className="w-9 h-8 border border-gray-200 rounded cursor-pointer p-0.5"
                />
                <input
                  type="text"
                  value={header.backgroundColor}
                  onChange={(e) => setHeader({ backgroundColor: e.target.value })}
                  className="flex-1 text-xs border border-gray-200 rounded px-2 py-1.5 font-mono focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Text Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={header.textColor}
                  onChange={(e) => setHeader({ textColor: e.target.value })}
                  className="w-9 h-8 border border-gray-200 rounded cursor-pointer p-0.5"
                />
                <input
                  type="text"
                  value={header.textColor}
                  onChange={(e) => setHeader({ textColor: e.target.value })}
                  className="flex-1 text-xs border border-gray-200 rounded px-2 py-1.5 font-mono focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Logo */}
          <div>
            <label className="flex items-center gap-2 mb-2 cursor-pointer">
              <input
                type="checkbox"
                checked={header.showLogo}
                onChange={(e) => setHeader({ showLogo: e.target.checked })}
                className="w-4 h-4 accent-blue-600"
              />
              <span className="text-xs font-medium text-gray-600">Show Logo</span>
            </label>
            {header.showLogo && (
              <input
                type="url"
                value={header.logoUrl}
                onChange={(e) => setHeader({ logoUrl: e.target.value })}
                placeholder="https://example.com/logo.png"
                className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            )}
          </div>

          {/* Preview swatch */}
          <div
            className="flex items-center gap-2 px-3 py-2 rounded"
            style={{ backgroundColor: header.backgroundColor }}
          >
            <span className="text-xs font-semibold" style={{ color: header.textColor }}>
              {header.text || "Header Preview"}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
