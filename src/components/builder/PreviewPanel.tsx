"use client";

import { useBuilderStore } from "@/store/builderStore";
import { useMemo, useEffect, useRef } from "react";
import { Eye } from "lucide-react";
import { formatDate, processVariables } from "@/lib/utils";

/** Build a simple HTML preview from the rich HTML content + settings */
function buildPreviewHtml(params: {
  title: string;
  richHtml: string;
  primaryColor: string;
  fontFamily: string;
  fontSize: number;
  titleSettings: { show: boolean; bold: boolean; alignment: string; size: number; color: string };
  dateStr: string;
  datePosition: string;
  dateLabel: string;
  imageSrc: string | null;
  imagePosition: string;
  imageSize: number;
  imageAlignment: string;
  headerEnabled: boolean;
  headerText: string;
  headerBg: string;
  headerColor: string;
  footerEnabled: boolean;
  footerText: string;
  footerUrl: string;
}): string {
  const {
    title, richHtml, primaryColor, fontFamily, fontSize,
    titleSettings, dateStr, datePosition, dateLabel,
    imageSrc, imagePosition, imageSize, imageAlignment,
    headerEnabled, headerText, headerBg, headerColor,
    footerEnabled, footerText, footerUrl,
  } = params;

  const imgHtml = imageSrc
    ? `<div style="text-align:${imageAlignment};margin-bottom:12px">
        <img src="${imageSrc}" style="width:${imageSize}%;max-width:100%;border-radius:4px" />
       </div>`
    : "";

  const titleHtml = titleSettings.show
    ? `<h1 style="font-size:${titleSettings.size}px;font-weight:${titleSettings.bold ? "bold" : "normal"};
        color:${titleSettings.color};text-align:${titleSettings.alignment};margin:0 0 8px 0">
        ${title}
       </h1>`
    : "";

  const dateHtml = dateStr
    ? `<p style="font-size:${fontSize - 2}px;color:#666;margin:0 0 8px 0">${dateLabel}</p>`
    : "";

  const divider = `<hr style="border:none;border-top:2px solid ${primaryColor};margin:12px 0" />`;

  let body = "";
  if (imagePosition === "top") body += imgHtml;
  if (datePosition === "above-title") body += dateHtml;
  if (imagePosition === "before-title") body += imgHtml;
  body += titleHtml;
  if (datePosition === "below-title") body += dateHtml;
  if (imagePosition === "after-title") body += imgHtml;
  body += divider;
  body += richHtml;
  if (imagePosition === "bottom") body += imgHtml;

  const headerHtml = headerEnabled
    ? `<div style="background:${headerBg};padding:10px 24px;margin:-24px -24px 16px -24px;display:flex;align-items:center">
        <span style="color:${headerColor};font-size:${fontSize + 2}px;font-weight:bold">${headerText}</span>
       </div>`
    : "";

  const footerHtml = footerEnabled
    ? `<div style="position:fixed;bottom:0;left:0;right:0;padding:6px 24px;border-top:1px solid #e5e7eb;
        display:flex;justify-content:space-between;align-items:center;background:#fff;font-size:11px;color:#888">
        <span>${footerText}</span>
        ${footerUrl ? `<a href="${footerUrl}" style="color:${primaryColor}">${footerUrl}</a>` : ""}
       </div>`
    : "";

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; word-break: break-word; overflow-wrap: break-word; }
  html, body { max-width: 100%; overflow-x: hidden; }
  body {
    font-family: ${fontFamily}, sans-serif;
    font-size: ${fontSize}px;
    color: #1a1a1a;
    background: #fff;
    padding: 24px;
    padding-bottom: ${footerEnabled ? "48px" : "24px"};
    line-height: 1.6;
  }
  h1,h2,h3,h4 { margin: 12px 0 6px; max-width: 100%; }
  p { margin: 0 0 8px; max-width: 100%; }
  ul,ol { margin: 0 0 8px 20px; }
  li { margin-bottom: 4px; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 12px; table-layout: fixed; }
  td,th { border: 1px solid #e5e7eb; padding: 6px 8px; font-size: ${fontSize - 1}px; word-break: break-word; }
  th { background: #f3f4f6; font-weight: bold; }
  blockquote { border-left: 3px solid ${primaryColor}; padding-left: 12px; margin: 8px 0; color: #555; }
  a { color: ${primaryColor}; }
  img { max-width: 100%; display: block; }
  hr { border: none; border-top: 1px solid #e5e7eb; margin: 12px 0; }
  pre { background: #f3f4f6; padding: 8px; border-radius: 4px; overflow-x: auto; font-size: 12px; }
  code { background: #f3f4f6; padding: 1px 4px; border-radius: 2px; font-size: 12px; }
</style>
</head>
<body>
${headerHtml}
${body}
${footerHtml}
</body>
</html>`;
}

export function PreviewPanel() {
  const store = useBuilderStore();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const blobUrlRef = useRef<string | null>(null);

  const {
    documents, content, featuredImage, titleSettings,
    header, footer, dateSettings, style, previewDocumentId,
  } = store;

  const doc = useMemo(
    () => documents.find((d) => d.id === previewDocumentId) ?? documents[0],
    [documents, previewDocumentId]
  );

  const html = useMemo(() => {
    if (!doc) return "";

    const dateStr = dateSettings.enabled
      ? formatDate(
          dateSettings.useToday ? new Date().toISOString().split("T")[0] : dateSettings.customDate,
          dateSettings.format
        )
      : "";
    const dateLabel = dateSettings.prefix ? `${dateSettings.prefix}: ${dateStr}` : dateStr;

    const vars = { title: doc.title, date: dateStr, slug: doc.title.toLowerCase().replace(/\s+/g, "-") };
    const processedHtml = processVariables(content.richHtml, vars);

    const imgSrc = featuredImage.enabled
      ? (featuredImage.uploadedUrl || featuredImage.imageLink || null)
      : null;

    return buildPreviewHtml({
      title: doc.title,
      richHtml: processedHtml,
      primaryColor: style.primaryColor,
      fontFamily: style.fontFamily,
      fontSize: style.fontSize,
      titleSettings,
      dateStr,
      datePosition: dateSettings.position,
      dateLabel,
      imageSrc: imgSrc,
      imagePosition: featuredImage.position,
      imageSize: featuredImage.imageSize,
      imageAlignment: featuredImage.alignment,
      headerEnabled: header.enabled,
      headerText: header.text,
      headerBg: header.backgroundColor,
      headerColor: header.textColor,
      footerEnabled: footer.enabled,
      footerText: footer.copyrightText || footer.customText,
      footerUrl: footer.websiteUrl,
    });
  }, [doc, content, featuredImage, titleSettings, header, footer, dateSettings, style]);

  useEffect(() => {
    if (!html || !iframeRef.current) return;
    if (blobUrlRef.current) URL.revokeObjectURL(blobUrlRef.current);
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    blobUrlRef.current = url;
    iframeRef.current.src = url;
    return () => {
      if (blobUrlRef.current) URL.revokeObjectURL(blobUrlRef.current);
    };
  }, [html]);

  if (!doc) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
        <div className="text-center space-y-2">
          <Eye size={32} className="mx-auto opacity-30" />
          <p>Add titles to see preview</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-b border-gray-200 shrink-0">
        <div className="flex items-center gap-2">
          <Eye size={14} className="text-gray-500" />
          <span className="text-xs font-medium text-gray-600">Preview</span>
        </div>
        <span className="text-xs text-gray-400 truncate max-w-48">{doc.title}</span>
      </div>

      <div className="flex-1 overflow-auto bg-gray-100 p-2 md:p-4">
        <div className="w-full overflow-hidden">
          <div
            className="mx-auto bg-white shadow-lg overflow-hidden"
            style={{ width: "595px", minHeight: "842px" }}
          >
            <iframe
              ref={iframeRef}
              title="PDF Preview"
              className="w-full border-0 block"
              style={{ height: "842px", maxWidth: "595px" }}
              sandbox="allow-same-origin allow-scripts"
            />
          </div>
          <p className="text-center text-xs text-gray-400 mt-2">A4 Preview — 595 × 842px</p>
        </div>
      </div>
    </div>
  );
}
