"use client";

import { useBuilderStore } from "@/store/builderStore";
import { usePdfGenerate } from "@/hooks/usePdfGenerate";
import { Download, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function ExportPanel() {
  const { export: exportSettings, setExport, documents, isGenerating, generationProgress } =
    useBuilderStore();
  const { generate, error } = usePdfGenerate();

  return (
    <div className="space-y-4">
      {/* Filename Format */}
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-2">Filename Format</label>
        <div className="space-y-1.5">
          {[
            { value: "title" as const, label: "{TITLE}.pdf", desc: "e.g. my-article.pdf" },
            { value: "title-date" as const, label: "{TITLE}-{DATE}.pdf", desc: "e.g. my-article-2026-06-08.pdf" },
          ].map((f) => (
            <label key={f.value} className="flex items-start gap-2 cursor-pointer p-2 border rounded-md hover:bg-gray-50 transition-colors">
              <input
                type="radio"
                name="filename-format"
                checked={exportSettings.filenameFormat === f.value}
                onChange={() => setExport({ filenameFormat: f.value })}
                className="accent-blue-600 mt-0.5"
              />
              <div>
                <div className="text-xs font-semibold text-gray-700">{f.label}</div>
                <div className="text-[10px] text-gray-400">{f.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Separator */}
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-2">Word Separator</label>
        <div className="flex gap-2">
          {(["hyphen", "underscore"] as const).map((sep) => (
            <button
              key={sep}
              onClick={() => setExport({ separator: sep })}
              className={cn(
                "flex-1 py-2 text-xs border rounded-md transition-colors",
                exportSettings.separator === sep
                  ? "bg-blue-600 text-white border-blue-600"
                  : "border-gray-200 text-gray-600 hover:border-blue-300"
              )}
            >
              {sep === "hyphen" ? "Hyphen (my-file)" : "Underscore (my_file)"}
            </button>
          ))}
        </div>
      </div>

      {/* Progress */}
      {isGenerating && (
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-gray-600">
            <span>Generating PDFs...</span>
            <span>{generationProgress}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${generationProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Generate button */}
      <button
        onClick={generate}
        disabled={isGenerating || documents.length === 0}
        className={cn(
          "w-full flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-colors",
          isGenerating || documents.length === 0
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800"
        )}
      >
        {isGenerating ? (
          <><Loader2 size={16} className="animate-spin" /> Generating...</>
        ) : (
          <><Download size={16} /> Generate {documents.length > 1 ? `${documents.length} PDFs (ZIP)` : "PDF"}</>
        )}
      </button>

      {error && (
        <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded p-2 break-words">
          Error: {error}
        </p>
      )}

      {documents.length > 0 && !error && !isGenerating && (
        <p className="text-xs text-center text-gray-400">
          {documents.length} PDF{documents.length !== 1 ? "s" : ""} will be generated
        </p>
      )}
    </div>
  );
}
