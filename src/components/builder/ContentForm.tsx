"use client";

import { useBuilderStore } from "@/store/builderStore";
import { RichEditor } from "./RichEditor";

export function ContentForm() {
  const { content, setContent } = useBuilderStore();

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-gray-600">
          Content{" "}
          <span className="text-gray-400 font-normal">
            — Use <code className="bg-gray-100 px-1 rounded">{"{TITLE}"}</code>{" "}
            <code className="bg-gray-100 px-1 rounded">{"{DATE}"}</code>{" "}
            <code className="bg-gray-100 px-1 rounded">{"{SLUG}"}</code> variables
          </span>
        </label>
      </div>
      <RichEditor
        value={content.richHtml}
        onChange={(html) => setContent({ richHtml: html })}
        placeholder="Write your PDF content here. Use {TITLE}, {DATE}, {SLUG} for dynamic values..."
      />
    </div>
  );
}
