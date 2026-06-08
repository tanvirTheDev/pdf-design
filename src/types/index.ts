export type ContentAlignment = "left" | "center" | "right" | "justify";
export type FilenameSeparator = "hyphen" | "underscore";
export type DateFormat = "long" | "day-month-year" | "iso" | "slash" | "full-day";
export type DatePosition = "above-title" | "below-title" | "header" | "footer";
export type PageSize = "A4" | "Letter" | "Legal";
export type Orientation = "portrait" | "landscape";
export type MarginPreset = "small" | "medium" | "large" | "custom";
export type ImagePosition = "top" | "before-title" | "after-title" | "bottom";
export type ImageAlignment = "left" | "center" | "right";
export type PageNumFormat = "number" | "page-n" | "page-n-of-total" | "n-slash-total";
export type PageNumPosition = "bottom-left" | "bottom-center" | "bottom-right";
export type FilenameFormat = "title" | "title-date";

export interface PdfDocument {
  id: string;
  title: string;
}

export interface ContentSettings {
  richHtml: string;
  metaDescription: string;
  keywords: string;
  canonicalUrl: string;
}

export interface TitleSettings {
  show: boolean;
  bold: boolean;
  alignment: "left" | "center" | "right";
  size: number;
  color: string;
}

export interface HeaderSettings {
  enabled: boolean;
  text: string;
  showLogo: boolean;
  logoUrl: string;
  backgroundColor: string;
  textColor: string;
}

export interface FooterSettings {
  enabled: boolean;
  copyrightText: string;
  websiteUrl: string;
  customText: string;
}

export interface PageNumSettings {
  enabled: boolean;
  format: PageNumFormat;
  position: PageNumPosition;
}

export interface PageLayoutSettings {
  size: PageSize;
  orientation: Orientation;
  marginPreset: MarginPreset;
  customTop: number;
  customRight: number;
  customBottom: number;
  customLeft: number;
}

export interface DateSettings {
  enabled: boolean;
  format: DateFormat;
  position: DatePosition;
  useToday: boolean;
  customDate: string;
  prefix: string;
}

export interface FeaturedImageSettings {
  enabled: boolean;
  uploadedFile?: File | null;
  uploadedUrl: string;
  imageLink: string;
  imageSize: number;
  position: ImagePosition;
  alignment: ImageAlignment;
}

export interface StyleSettings {
  contentAlignment: ContentAlignment;
  primaryColor: string;
  fontFamily: string;
  fontSize: number;
}

export interface ExportSettings {
  separator: FilenameSeparator;
  filenameFormat: FilenameFormat;
}

export interface BuilderState {
  documents: PdfDocument[];
  content: ContentSettings;
  featuredImage: FeaturedImageSettings;
  titleSettings: TitleSettings;
  header: HeaderSettings;
  footer: FooterSettings;
  pageNumbers: PageNumSettings;
  pageLayout: PageLayoutSettings;
  dateSettings: DateSettings;
  style: StyleSettings;
  export: ExportSettings;
  isGenerating: boolean;
  generationProgress: number;
  previewDocumentId: string | null;
}

// API types
export interface GenerateRequest {
  documents: PdfDocument[];
  content: ContentSettings;
  featuredImage: Omit<FeaturedImageSettings, "uploadedFile">;
  titleSettings: TitleSettings;
  header: HeaderSettings;
  footer: FooterSettings;
  pageNumbers: PageNumSettings;
  pageLayout: PageLayoutSettings;
  dateSettings: DateSettings;
  style: StyleSettings;
  export: ExportSettings;
}
