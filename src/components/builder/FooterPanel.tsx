"use client";

import { useBuilderStore } from "@/store/builderStore";
import { cn } from "@/lib/utils";

export function FooterPanel() {
  const { footer, setFooter } = useBuilderStore();

  return (
    <div className="space-y-4">
      {/* Enable toggle */}
      <label className="flex items-center gap-3 cursor-pointer">
        <div
          onClick={() => setFooter({ enabled: !footer.enabled })}
          className={cn(
            "relative w-10 h-5 rounded-full transition-colors",
            footer.enabled ? "bg-blue-600" : "bg-gray-300"
          )}
        >
          <div
            className={cn(
              "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform",
              footer.enabled ? "translate-x-5" : "translate-x-0.5"
            )}
          />
        </div>
        <span className="text-sm font-medium text-gray-700">
          Footer {footer.enabled ? "ON" : "OFF"}
        </span>
      </label>

      {footer.enabled && (
        <>
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1">Copyright Text</label>
            <input
              type="text"
              value={footer.copyrightText}
              onChange={(e) => setFooter({ copyrightText: e.target.value })}
              placeholder={`© ${new Date().getFullYear()} My Website. All rights reserved.`}
              className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1">
              Website URL{" "}
              <span className="text-gray-400 font-normal">(shown as link)</span>
            </label>
            <input
              type="url"
              value={footer.websiteUrl}
              onChange={(e) => setFooter({ websiteUrl: e.target.value })}
              placeholder="https://myagency.com"
              className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1">Custom Text</label>
            <input
              type="text"
              value={footer.customText}
              onChange={(e) => setFooter({ customText: e.target.value })}
              placeholder="Confidential · Internal Use Only"
              className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </>
      )}
    </div>
  );
}
