"use client";

import { useBuilderStore } from "@/store/builderStore";
import { ImagePosition, ImageAlignment } from "@/types";
import { ImageIcon, X, Upload } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCallback, useState } from "react";

const POSITIONS: { value: ImagePosition; label: string }[] = [
  { value: "top", label: "Top" },
  { value: "before-title", label: "Before title" },
  { value: "after-title", label: "After title" },
  { value: "bottom", label: "Bottom" },
];

const ALIGNMENTS: { value: ImageAlignment; label: string }[] = [
  { value: "left", label: "Left" },
  { value: "center", label: "Center" },
  { value: "right", label: "Right" },
];

export function ImagePanel() {
  const { featuredImage, setFeaturedImage } = useBuilderStore();
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFile = useCallback(
    async (file: File) => {
      if (!file.type.startsWith("image/")) {
        setError("Only image files allowed");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setError("Max file size: 5MB");
        return;
      }
      setError(null);
      const url = URL.createObjectURL(file);
      setFeaturedImage({ uploadedFile: file, uploadedUrl: url });
    },
    [setFeaturedImage]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) processFile(file);
    },
    [processFile]
  );

  const previewSrc = featuredImage.uploadedUrl || featuredImage.imageLink;

  return (
    <div className="space-y-4">
      {/* Enable toggle */}
      <label className="flex items-center gap-3 cursor-pointer">
        <div
          onClick={() => setFeaturedImage({ enabled: !featuredImage.enabled })}
          className={cn(
            "relative w-10 h-5 rounded-full transition-colors",
            featuredImage.enabled ? "bg-blue-600" : "bg-gray-300"
          )}
        >
          <div
            className={cn(
              "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform",
              featuredImage.enabled ? "translate-x-5" : "translate-x-0.5"
            )}
          />
        </div>
        <span className="text-sm font-medium text-gray-700">
          Featured Image {featuredImage.enabled ? "ON" : "OFF"}
        </span>
      </label>

      {featuredImage.enabled && (
        <>
          {/* Upload Zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
            className={cn(
              "border-2 border-dashed rounded-lg p-4 text-center transition-colors",
              isDragging ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-blue-300"
            )}
          >
            {previewSrc ? (
              <div className="relative inline-block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={previewSrc} alt="preview" className="max-h-32 mx-auto rounded object-contain" />
                <button
                  onClick={() => { setFeaturedImage({ uploadedFile: null, uploadedUrl: "", imageLink: "" }); setError(null); }}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 hover:bg-red-600"
                >
                  <X size={12} />
                </button>
              </div>
            ) : (
              <label className="cursor-pointer flex flex-col items-center gap-2 text-gray-400">
                <Upload size={24} />
                <span className="text-xs">Drop image or click to upload</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => { const f = e.target.files?.[0]; if (f) processFile(f); }}
                />
              </label>
            )}
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}

          {/* Image URL */}
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1">Image URL</label>
            <div className="flex items-center gap-2">
              <ImageIcon size={14} className="text-gray-400 shrink-0" />
              <input
                type="url"
                placeholder="https://..."
                value={featuredImage.imageLink}
                onChange={(e) => setFeaturedImage({ imageLink: e.target.value })}
                className="flex-1 text-sm border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Image Size */}
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1">
              Image Size: {featuredImage.imageSize}%
            </label>
            <input
              type="range"
              min={20}
              max={100}
              step={5}
              value={featuredImage.imageSize}
              onChange={(e) => setFeaturedImage({ imageSize: Number(e.target.value) })}
              className="w-full accent-blue-600"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-0.5">
              <span>20%</span><span>100%</span>
            </div>
          </div>

          {/* Position */}
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-2">Position</label>
            <div className="grid grid-cols-2 gap-1.5">
              {POSITIONS.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setFeaturedImage({ position: p.value })}
                  className={cn(
                    "py-1.5 text-xs border rounded-md transition-colors",
                    featuredImage.position === p.value
                      ? "bg-blue-600 text-white border-blue-600"
                      : "border-gray-200 text-gray-600 hover:border-blue-300"
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Alignment */}
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-2">Alignment</label>
            <div className="flex gap-2">
              {ALIGNMENTS.map((a) => (
                <button
                  key={a.value}
                  onClick={() => setFeaturedImage({ alignment: a.value })}
                  className={cn(
                    "flex-1 py-1.5 text-xs border rounded-md transition-colors",
                    featuredImage.alignment === a.value
                      ? "bg-blue-600 text-white border-blue-600"
                      : "border-gray-200 text-gray-600 hover:border-blue-300"
                  )}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
