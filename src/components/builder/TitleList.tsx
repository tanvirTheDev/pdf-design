"use client";

import { useBuilderStore } from "@/store/builderStore";
import { Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function TitleList() {
  const {
    documents,
    parseTitles,
    updateDocumentTitle,
    addDocument,
    removeDocument,
    setPreviewDocument,
    previewDocumentId,
  } = useBuilderStore();

  const rawText = documents.map((d) => d.title).join("\n");

  return (
    <div className="space-y-4">
      {/* Bulk textarea */}
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-1">
          Titles (one per line)
        </label>
        <textarea
          rows={5}
          value={rawText}
          onChange={(e) => parseTitles(e.target.value)}
          className="w-full text-sm border border-gray-200 rounded-md px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
          placeholder={"Title One\nTitle Two\nTitle Three"}
        />
        <p className="text-xs text-gray-400 mt-0.5">
          {documents.length} document{documents.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Per-document list */}
      <div className="space-y-1.5 max-h-60 md:max-h-72 overflow-y-auto pr-1">
        {documents.map((doc) => (
          <div
            key={doc.id}
            onClick={() => setPreviewDocument(doc.id)}
            className={cn(
              "flex items-center gap-2 border rounded-lg px-3 py-2 cursor-pointer transition-colors",
              previewDocumentId === doc.id
                ? "border-blue-500 bg-blue-50"
                : "border-gray-200 hover:border-blue-200"
            )}
          >
            <input
              type="text"
              value={doc.title}
              onChange={(e) => updateDocumentTitle(doc.id, e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="flex-1 text-sm bg-transparent border-none outline-none text-gray-800 placeholder-gray-400"
              placeholder="Title..."
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeDocument(doc.id);
              }}
              className="text-gray-300 hover:text-red-500 transition-colors shrink-0"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={addDocument}
        className="w-full flex items-center justify-center gap-2 py-2 text-sm text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
      >
        <Plus size={16} />
        Add Title
      </button>
    </div>
  );
}
