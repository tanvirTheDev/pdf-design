import React from "react";
import { Text, View, Image, Link } from "@react-pdf/renderer";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PdfStyle = Record<string, any>;
import { getPdfFont } from "@/lib/utils";

// Simple recursive HTML-to-react-pdf parser
// Handles: p, h1-h4, strong/b, em/i, u, ul, ol, li, table, tr, td/th, img, a, br

interface ParseContext {
  fontSize: number;
  fontFamily: string;
  primaryColor: string;
}

type PdfNode = React.ReactElement | null;

function getTextAlign(style?: string): "left" | "center" | "right" | "justify" | undefined {
  if (!style) return undefined;
  const match = style.match(/text-align:\s*(left|center|right|justify)/);
  return match ? (match[1] as "left" | "center" | "right" | "justify") : undefined;
}

function parseStyle(el: { getAttribute: (k: string) => string | null }) {
  const style = el.getAttribute("style") || "";
  return { textAlign: getTextAlign(style) };
}

// ─── Inline renderer ───────────────────────────────────────────────────────
function renderInline(
  nodes: ChildNode[] | NodeListOf<ChildNode>,
  ctx: ParseContext,
  extraStyle: PdfStyle = {}
): React.ReactNode {
  const result: React.ReactNode[] = [];

  nodes.forEach((node, i) => {
    if (node.nodeType === 3) {
      // text node
      const text = node.textContent || "";
      if (text) result.push(<React.Fragment key={i}>{text}</React.Fragment>);
      return;
    }
    if (node.nodeType !== 1) return;
    const el = node as Element;
    const tag = el.tagName?.toLowerCase();

    switch (tag) {
      case "strong":
      case "b":
        result.push(
          <Text key={i} style={{ fontFamily: getPdfFont(ctx.fontFamily, true, false) }}>
            {renderInline(el.childNodes, ctx)}
          </Text>
        );
        break;
      case "em":
      case "i":
        result.push(
          <Text key={i} style={{ fontFamily: getPdfFont(ctx.fontFamily, false, true) }}>
            {renderInline(el.childNodes, ctx)}
          </Text>
        );
        break;
      case "u":
        result.push(
          <Text key={i} style={{ textDecoration: "underline" }}>
            {renderInline(el.childNodes, ctx)}
          </Text>
        );
        break;
      case "a": {
        const href = el.getAttribute("href") || "#";
        result.push(
          <Link key={i} src={href} style={{ color: ctx.primaryColor, textDecoration: "underline" }}>
            {renderInline(el.childNodes, ctx)}
          </Link>
        );
        break;
      }
      case "br":
        result.push(<Text key={i}>{"\n"}</Text>);
        break;
      case "span":
      case "p":
        result.push(
          <Text key={i} style={{ ...extraStyle }}>
            {renderInline(el.childNodes, ctx)}
          </Text>
        );
        break;
      default:
        result.push(<React.Fragment key={i}>{renderInline(el.childNodes, ctx)}</React.Fragment>);
    }
  });

  return result;
}

// ─── Block renderer ────────────────────────────────────────────────────────
function renderBlock(node: ChildNode, ctx: ParseContext, key: number): PdfNode {
  if (node.nodeType === 3) {
    const text = (node.textContent || "").trim();
    if (!text) return null;
    return (
      <Text key={key} style={{ fontSize: ctx.fontSize, fontFamily: ctx.fontFamily, marginBottom: 6, flexWrap: "wrap" }}>
        {text}
      </Text>
    );
  }
  if (node.nodeType !== 1) return null;

  const el = node as Element;
  const tag = el.tagName?.toLowerCase();
  const { textAlign } = parseStyle(el);

  switch (tag) {
    case "p":
      return (
        <Text key={key} style={{ fontSize: ctx.fontSize, fontFamily: ctx.fontFamily, marginBottom: 8, textAlign: textAlign || "left", lineHeight: 1.5, flexWrap: "wrap" }}>
          {renderInline(el.childNodes, ctx)}
        </Text>
      );

    case "h1":
      return (
        <Text key={key} style={{ fontSize: ctx.fontSize + 12, fontFamily: getPdfFont(ctx.fontFamily, true), marginBottom: 10, marginTop: 8, color: ctx.primaryColor, textAlign: textAlign || "left" }}>
          {renderInline(el.childNodes, ctx)}
        </Text>
      );

    case "h2":
      return (
        <Text key={key} style={{ fontSize: ctx.fontSize + 8, fontFamily: getPdfFont(ctx.fontFamily, true), marginBottom: 8, marginTop: 6, textAlign: textAlign || "left" }}>
          {renderInline(el.childNodes, ctx)}
        </Text>
      );

    case "h3":
      return (
        <Text key={key} style={{ fontSize: ctx.fontSize + 4, fontFamily: getPdfFont(ctx.fontFamily, true), marginBottom: 6, marginTop: 4, textAlign: textAlign || "left" }}>
          {renderInline(el.childNodes, ctx)}
        </Text>
      );

    case "h4":
      return (
        <Text key={key} style={{ fontSize: ctx.fontSize + 2, fontFamily: getPdfFont(ctx.fontFamily, true), marginBottom: 5, marginTop: 3, textAlign: textAlign || "left" }}>
          {renderInline(el.childNodes, ctx)}
        </Text>
      );

    case "ul": {
      const items = Array.from(el.children).filter((c) => c.tagName?.toLowerCase() === "li");
      return (
        <View key={key} style={{ marginBottom: 8, marginLeft: 12 }}>
          {items.map((li, i) => (
            <View key={i} style={{ flexDirection: "row", marginBottom: 4 }}>
              <Text style={{ fontSize: ctx.fontSize, width: 14, fontFamily: ctx.fontFamily }}>•</Text>
              <Text style={{ fontSize: ctx.fontSize, flex: 1, fontFamily: ctx.fontFamily, lineHeight: 1.4 }}>
                {renderInline(li.childNodes, ctx)}
              </Text>
            </View>
          ))}
        </View>
      );
    }

    case "ol": {
      const items = Array.from(el.children).filter((c) => c.tagName?.toLowerCase() === "li");
      return (
        <View key={key} style={{ marginBottom: 8, marginLeft: 12 }}>
          {items.map((li, i) => (
            <View key={i} style={{ flexDirection: "row", marginBottom: 4 }}>
              <Text style={{ fontSize: ctx.fontSize, width: 20, fontFamily: ctx.fontFamily }}>{i + 1}.</Text>
              <Text style={{ fontSize: ctx.fontSize, flex: 1, fontFamily: ctx.fontFamily, lineHeight: 1.4 }}>
                {renderInline(li.childNodes, ctx)}
              </Text>
            </View>
          ))}
        </View>
      );
    }

    case "blockquote":
      return (
        <View key={key} style={{ borderLeftWidth: 3, borderLeftColor: ctx.primaryColor, paddingLeft: 12, marginVertical: 8, marginLeft: 4 }}>
          {Array.from(el.childNodes).map((n, i) => renderBlock(n, ctx, i))}
        </View>
      );

    case "table": {
      const rows = Array.from(el.querySelectorAll("tr"));
      return (
        <View key={key} style={{ marginBottom: 12, borderWidth: 0.5, borderColor: "#e5e7eb" }}>
          {rows.map((row, ri) => {
            const cells = Array.from(row.querySelectorAll("td, th"));
            const isHeader = cells.some((c) => c.tagName?.toLowerCase() === "th");
            return (
              <View key={ri} style={{ flexDirection: "row" }}>
                {cells.map((cell, ci) => (
                  <View
                    key={ci}
                    style={{
                      flex: 1,
                      padding: 6,
                      borderWidth: 0.5,
                      borderColor: "#e5e7eb",
                      backgroundColor: isHeader ? "#f3f4f6" : "#ffffff",
                    }}
                  >
                    <Text style={{ fontSize: ctx.fontSize - 1, fontFamily: isHeader ? getPdfFont(ctx.fontFamily, true) : ctx.fontFamily }}>
                      {renderInline(cell.childNodes, ctx)}
                    </Text>
                  </View>
                ))}
              </View>
            );
          })}
        </View>
      );
    }

    case "img": {
      const src = el.getAttribute("src");
      if (!src) return null;
      const alignStyle = el.getAttribute("data-align") || "left";
      return (
        <View key={key} style={{ marginVertical: 8, alignItems: alignStyle === "center" ? "center" : alignStyle === "right" ? "flex-end" : "flex-start" }}>
          <Image src={src} style={{ maxWidth: "100%" }} />
        </View>
      );
    }

    case "hr":
      return (
        <View key={key} style={{ borderBottomWidth: 1, borderBottomColor: "#e5e7eb", marginVertical: 12 }} />
      );

    case "br":
      return <Text key={key} style={{ fontSize: ctx.fontSize / 2 }}>{" "}</Text>;

    default:
      // Try to render children as blocks
      return (
        <View key={key}>
          {Array.from(el.childNodes).map((n, i) => renderBlock(n, ctx, i))}
        </View>
      );
  }
}

// ─── Main export ───────────────────────────────────────────────────────────
export function renderHtmlToPdf(
  html: string,
  ctx: ParseContext
): React.ReactNode {
  if (!html || typeof window === "undefined") return null;

  // Parse using browser DOMParser (available in API route via jsdom? No.)
  // We'll use a simple string-based approach for server-side
  // Actually in Next.js API routes we can use node-html-parser
  return <HtmlRenderer html={html} ctx={ctx} />;
}

// Client-side component (for preview only)
function HtmlRenderer({ html, ctx }: { html: string; ctx: ParseContext }) {
  return null; // Not used directly
}

// Server-side: parse with node-html-parser
export async function parseHtmlForPdf(
  html: string,
  ctx: ParseContext
): Promise<React.ReactNode> {
  if (!html) return null;

  const { parse } = await import("node-html-parser");
  const root = parse(html);

  const nodes: PdfNode[] = [];
  root.childNodes.forEach((node: unknown, i: number) => {
    // node-html-parser nodes have compatible interface
    const child = node as ChildNode;
    const result = renderBlock(child, ctx, i);
    if (result) nodes.push(result);
  });

  return <>{nodes}</>;
}
