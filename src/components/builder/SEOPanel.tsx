"use client";

import { useBuilderStore } from "@/store/builderStore";

export function SEOPanel() {
  const { content, setContent } = useBuilderStore();

  return (
    <div className="space-y-4">
      {/* Meta Description */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="text-xs font-medium text-gray-600">Meta Description</label>
          <span
            className={`text-xs ${
              content.metaDescription.length > 160
                ? "text-red-500"
                : content.metaDescription.length > 140
                ? "text-amber-500"
                : "text-gray-400"
            }`}
          >
            {content.metaDescription.length}/160
          </span>
        </div>
        <textarea
          rows={3}
          placeholder="150–160 character meta description... Use {TITLE}, {DATE}, {SLUG}"
          value={content.metaDescription}
          onChange={(e) => setContent({ metaDescription: e.target.value })}
          className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Keywords */}
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-1">
          Keywords{" "}
          <span className="text-gray-400 font-normal">(comma separated)</span>
        </label>
        <input
          type="text"
          placeholder="seo, digital marketing, agency..."
          value={content.keywords}
          onChange={(e) => setContent({ keywords: e.target.value })}
          className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Canonical URL */}
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-1">Canonical URL</label>
        <input
          type="url"
          placeholder="https://mysite.com/post/{SLUG}"
          value={content.canonicalUrl}
          onChange={(e) => setContent({ canonicalUrl: e.target.value })}
          className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Variables reference */}
      <div className="bg-blue-50 border border-blue-100 rounded-md px-3 py-2.5 space-y-1">
        <p className="text-xs font-semibold text-blue-700">Dynamic variables</p>
        <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-xs text-blue-600">
          <span><code className="bg-blue-100 px-1 rounded">{"{TITLE}"}</code> — document title</span>
          <span><code className="bg-blue-100 px-1 rounded">{"{DATE}"}</code> — formatted date</span>
          <span><code className="bg-blue-100 px-1 rounded">{"{SLUG}"}</code> — url-safe slug</span>
        </div>
        <p className="text-[10px] text-blue-500 mt-1">
          Use in meta description, canonical URL, and content body.
        </p>
      </div>
    </div>
  );
}
