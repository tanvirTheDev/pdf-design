"use client";

import { useCallback, useState } from "react";
import { useBuilderStore } from "@/store/builderStore";

export function useImageUpload() {
  const setFeaturedImage = useBuilderStore((s) => s.setFeaturedImage);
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

  const onFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) processFile(file);
    },
    [processFile]
  );

  const clearImage = useCallback(() => {
    setFeaturedImage({ uploadedFile: null, uploadedUrl: "", imageLink: "" });
    setError(null);
  }, [setFeaturedImage]);

  return { isDragging, setIsDragging, error, onDrop, onFileChange, clearImage };
}
