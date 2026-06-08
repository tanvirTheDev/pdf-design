"use client";

import { useCallback, useState } from "react";
import { useBuilderStore } from "@/store/builderStore";
import { GenerateRequest } from "@/types";

export function usePdfGenerate() {
  const store = useBuilderStore();
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(async () => {
    const {
      documents, content, featuredImage, titleSettings, header, footer,
      pageNumbers, pageLayout, dateSettings, style, export: exportSettings,
      setGenerating, setProgress,
    } = store;

    if (documents.length === 0) return;

    setError(null);
    setGenerating(true);
    setProgress(10);

    const payload: GenerateRequest = {
      documents,
      content,
      featuredImage: (({ uploadedFile: _f, ...rest }) => rest)(featuredImage),
      titleSettings,
      header,
      footer,
      pageNumbers,
      pageLayout,
      dateSettings,
      style,
      export: exportSettings,
    };

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      setProgress(80);

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || "Generation failed");
      }

      setProgress(95);

      const bytes = Uint8Array.from(atob(json.base64), (c) => c.charCodeAt(0));
      const blob = new Blob([bytes], { type: json.mimeType });
      setProgress(100);

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = json.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      setError(msg);
      console.error("[generate]", err);
    } finally {
      setGenerating(false);
      setTimeout(() => setProgress(0), 500);
    }
  }, [store]);

  return { generate, error };
}
