import React from "react";
import {
  Document, Page, Text, View, Image, renderToBuffer, Font, Link,
  type DocumentProps,
} from "@react-pdf/renderer";
import {
  ContentSettings, DateSettings, ExportSettings, FeaturedImageSettings,
  FooterSettings, GenerateRequest, HeaderSettings, PageLayoutSettings,
  PageNumSettings, PdfDocument, StyleSettings, TitleSettings,
} from "@/types";
import {
  slugify, formatDate, processVariables, getPdfFont,
  PAGE_SIZES, MARGIN_PRESETS, autoSlug,
} from "@/lib/utils";
import { parseHtmlForPdf } from "./htmlParser";

// Break extremely long words so they wrap inside page margins
Font.registerHyphenationCallback((word) => {
  if (word.length > 20) {
    const chunks: string[] = [];
    for (let i = 0; i < word.length; i += 20) {
      chunks.push(word.slice(i, i + 20));
    }
    return chunks;
  }
  return [word];
});

function getMargins(layout: PageLayoutSettings) {
  if (layout.marginPreset === "custom") {
    return { top: layout.customTop, right: layout.customRight, bottom: layout.customBottom, left: layout.customLeft };
  }
  const m = MARGIN_PRESETS[layout.marginPreset] ?? 40;
  return { top: m, right: m, bottom: m, left: m };
}

function getPageSize(layout: PageLayoutSettings): [number, number] {
  const [w, h] = PAGE_SIZES[layout.size] ?? PAGE_SIZES["A4"];
  return layout.orientation === "landscape" ? [h, w] : [w, h];
}

function formatPageNum(format: string, pageNumber: number, totalPages: number): string {
  switch (format) {
    case "number": return String(pageNumber);
    case "page-n": return `Page ${pageNumber}`;
    case "page-n-of-total": return `Page ${pageNumber} of ${totalPages}`;
    case "n-slash-total": return `${pageNumber} / ${totalPages}`;
    default: return String(pageNumber);
  }
}

interface PdfPageProps {
  doc: PdfDocument;
  content: ContentSettings;
  featuredImage: Omit<FeaturedImageSettings, "uploadedFile">;
  titleSettings: TitleSettings;
  header: HeaderSettings;
  footer: FooterSettings;
  pageNumbers: PageNumSettings;
  pageLayout: PageLayoutSettings;
  dateSettings: DateSettings;
  styleSettings: StyleSettings;
  htmlContent: React.ReactNode;
}

function PdfDocumentComponent({
  doc, content, featuredImage, titleSettings, header, footer,
  pageNumbers, pageLayout, dateSettings, styleSettings: style, htmlContent,
}: PdfPageProps) {
  const margins = getMargins(pageLayout);
  const [pageWidth, pageHeight] = getPageSize(pageLayout);
  const baseFont = getPdfFont(style.fontFamily);
  const boldFont = getPdfFont(style.fontFamily, true);

  const dateStr = dateSettings.enabled
    ? formatDate(
        dateSettings.useToday ? new Date().toISOString().split("T")[0] : dateSettings.customDate,
        dateSettings.format
      )
    : "";
  const dateLabel = dateSettings.prefix ? `${dateSettings.prefix}: ${dateStr}` : dateStr;

  const imgSrc = featuredImage.enabled ? (featuredImage.uploadedUrl || featuredImage.imageLink || null) : null;
  const imageAlignStyle = { left: "flex-start" as const, center: "center" as const, right: "flex-end" as const }[featuredImage.alignment];
  const titleAlignStyle = { left: "left" as const, center: "center" as const, right: "right" as const }[titleSettings.alignment];
  const bottomReserve = (footer.enabled || pageNumbers.enabled) ? 36 : 0;

  const FeaturedImg = imgSrc ? (
    <View style={{ marginBottom: 12, alignItems: imageAlignStyle }}>
      <Image src={imgSrc} style={{ width: `${Math.min(featuredImage.imageSize, 100)}%` }} />
    </View>
  ) : null;

  const DateBlock = dateSettings.enabled && dateStr ? (
    <Text style={{ fontSize: style.fontSize - 2, color: "#666666", fontFamily: baseFont, marginBottom: 8, textAlign: titleAlignStyle }}>
      {dateLabel}
    </Text>
  ) : null;

  return (
    <Document>
      <Page
        size={[pageWidth, pageHeight]}
        style={{
          fontFamily: baseFont,
          fontSize: style.fontSize,
          backgroundColor: "#ffffff",
          paddingTop: header.enabled ? 0 : margins.top,
          paddingBottom: margins.bottom + bottomReserve,
          paddingLeft: margins.left,
          paddingRight: margins.right,
        }}
      >
        {/* HEADER */}
        {header.enabled && (
          <View fixed style={{ backgroundColor: header.backgroundColor, paddingVertical: 10, paddingHorizontal: margins.left, marginBottom: 16, flexDirection: "row", alignItems: "center" }}>
            {header.showLogo && header.logoUrl ? <Image src={header.logoUrl} style={{ height: 28 }} /> : null}
            <Text style={{ color: header.textColor, fontSize: style.fontSize + 2, fontFamily: boldFont }}>
              {header.text}
            </Text>
          </View>
        )}

        {/* IMAGE: top */}
        {featuredImage.position === "top" && FeaturedImg}

        {/* DATE: above title */}
        {dateSettings.position === "above-title" && DateBlock}

        {/* IMAGE: before-title */}
        {featuredImage.position === "before-title" && FeaturedImg}

        {/* TITLE */}
        {titleSettings.show && (
          <Text style={{ fontSize: titleSettings.size, fontFamily: titleSettings.bold ? boldFont : baseFont, color: titleSettings.color, marginBottom: 8, textAlign: titleAlignStyle }}>
            {doc.title}
          </Text>
        )}

        {/* DATE: below title */}
        {dateSettings.position === "below-title" && DateBlock}

        {/* IMAGE: after-title */}
        {featuredImage.position === "after-title" && FeaturedImg}

        {/* DIVIDER */}
        <View style={{ height: 2, backgroundColor: style.primaryColor, marginBottom: 14, borderRadius: 1 }} />

        {/* RICH CONTENT */}
        <View style={{ flex: 1, width: "100%" }}>
          {htmlContent}
        </View>

        {/* IMAGE: bottom */}
        {featuredImage.position === "bottom" && FeaturedImg}

        {/* FOOTER fixed */}
        {footer.enabled && (
          <View fixed style={{ position: "absolute", bottom: margins.bottom, left: margins.left, right: margins.right, borderTopWidth: 0.5, borderTopColor: "#e5e7eb", paddingTop: 6, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={{ fontSize: 8, color: "#888888", fontFamily: baseFont }}>
              {footer.copyrightText || footer.customText}
            </Text>
            {footer.websiteUrl ? (
              <Link src={footer.websiteUrl} style={{ fontSize: 8, color: style.primaryColor }}>
                {footer.websiteUrl}
              </Link>
            ) : null}
          </View>
        )}

        {/* PAGE NUMBERS fixed */}
        {pageNumbers.enabled && (
          <Text
            fixed
            style={{
              position: "absolute",
              bottom: margins.bottom,
              ...(pageNumbers.position === "bottom-left" ? { left: margins.left } : {}),
              ...(pageNumbers.position === "bottom-right" ? { right: margins.right } : {}),
              ...(pageNumbers.position === "bottom-center" ? { left: 0, right: 0, textAlign: "center" } : {}),
              fontSize: 8,
              color: "#888888",
              fontFamily: baseFont,
            }}
            render={({ pageNumber, totalPages }) => formatPageNum(pageNumbers.format, pageNumber, totalPages)}
          />
        )}
      </Page>
    </Document>
  );
}

export interface PdfResult {
  filename: string;
  buffer: Buffer;
}

export async function generatePdf(
  doc: PdfDocument,
  request: Omit<GenerateRequest, "documents" | "export">
): Promise<Buffer> {
  const { content, style, dateSettings } = request;

  const dateStr = dateSettings.enabled
    ? formatDate(dateSettings.useToday ? new Date().toISOString().split("T")[0] : dateSettings.customDate, dateSettings.format)
    : "";
  const vars = { title: doc.title, date: dateStr, slug: autoSlug(doc.title) };

  const processedHtml = processVariables(content.richHtml, vars);

  const htmlContent = await parseHtmlForPdf(processedHtml, {
    fontSize: style.fontSize,
    fontFamily: style.fontFamily,
    primaryColor: style.primaryColor,
  });

  const element = React.createElement(PdfDocumentComponent, {
    doc,
    content: { ...content, metaDescription: processVariables(content.metaDescription, vars) },
    featuredImage: request.featuredImage,
    titleSettings: request.titleSettings,
    header: request.header,
    footer: request.footer,
    pageNumbers: request.pageNumbers,
    pageLayout: request.pageLayout,
    dateSettings: request.dateSettings,
    styleSettings: request.style,
    htmlContent,
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return Buffer.from(await renderToBuffer(element as unknown as React.ReactElement<DocumentProps>));
}

export async function generateAllPdfs(
  request: GenerateRequest,
  onProgress?: (current: number, total: number) => void
): Promise<PdfResult[]> {
  const { documents, export: exportSettings } = request;
  const results: PdfResult[] = [];

  for (let i = 0; i < documents.length; i++) {
    const doc = documents[i];
    const buffer = await generatePdf(doc, request);
    const base = slugify(doc.title, exportSettings.separator);
    const filename = exportSettings.filenameFormat === "title-date"
      ? `${base}-${new Date().toISOString().split("T")[0]}.pdf`
      : `${base}.pdf`;
    results.push({ filename, buffer });
    onProgress?.(i + 1, documents.length);
  }

  return results;
}
