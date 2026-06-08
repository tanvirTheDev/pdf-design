import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { DateFormat, FilenameSeparator } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(title: string, separator: FilenameSeparator): string {
  const sep = separator === "hyphen" ? "-" : "_";
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .replace(/\s+/g, sep);
}

export function autoSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function formatDate(dateStr: string, format: DateFormat): string {
  const d = dateStr ? new Date(dateStr) : new Date();
  if (isNaN(d.getTime())) return dateStr;

  switch (format) {
    case "long":
      return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    case "day-month-year":
      return d.toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
    case "iso":
      return d.toISOString().split("T")[0];
    case "slash":
      return d.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" });
    case "full-day":
      return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
    default:
      return d.toISOString().split("T")[0];
  }
}

export function processVariables(
  text: string,
  vars: { title: string; date: string; slug: string }
): string {
  if (!text) return "";
  return text
    .replace(/\{TITLE\}/g, vars.title)
    .replace(/\{DATE\}/g, vars.date)
    .replace(/\{SLUG\}/g, vars.slug);
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 9);
}

export function getTodayISO(): string {
  return new Date().toISOString().split("T")[0];
}

// Map user-facing font names to @react-pdf/renderer built-in fonts
export const PDF_FONT_MAP: Record<string, string> = {
  Helvetica: "Helvetica",
  Arial: "Helvetica",
  "Times New Roman": "Times-Roman",
  Georgia: "Times-Roman",
  "Courier New": "Courier",
  Courier: "Courier",
  Verdana: "Helvetica",
};

export function getPdfFont(fontFamily: string, bold = false, italic = false): string {
  const base = PDF_FONT_MAP[fontFamily] || "Helvetica";

  if (base === "Times-Roman") {
    if (bold && italic) return "Times-BoldItalic";
    if (bold) return "Times-Bold";
    if (italic) return "Times-Italic";
    return "Times-Roman";
  }
  if (base === "Courier") {
    if (bold && italic) return "Courier-BoldOblique";
    if (bold) return "Courier-Bold";
    if (italic) return "Courier-Oblique";
    return "Courier";
  }
  // Helvetica
  if (bold && italic) return "Helvetica-BoldOblique";
  if (bold) return "Helvetica-Bold";
  if (italic) return "Helvetica-Oblique";
  return "Helvetica";
}

// Page size dimensions in points (72 points = 1 inch)
export const PAGE_SIZES: Record<string, [number, number]> = {
  A4: [595.28, 841.89],
  Letter: [612, 792],
  Legal: [612, 1008],
};

export const MARGIN_PRESETS: Record<string, number> = {
  small: 20,
  medium: 40,
  large: 60,
};
