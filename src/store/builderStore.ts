import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import {
  BuilderState, ContentSettings, DateSettings, ExportSettings,
  FeaturedImageSettings, FooterSettings, HeaderSettings, PageLayoutSettings,
  PageNumSettings, PdfDocument, StyleSettings, TitleSettings,
} from "@/types";
import { generateId, getTodayISO } from "@/lib/utils";

interface BuilderActions {
  // Documents
  setDocuments: (documents: PdfDocument[]) => void;
  parseTitles: (raw: string) => void;
  addDocument: () => void;
  removeDocument: (id: string) => void;
  updateDocumentTitle: (id: string, title: string) => void;

  // Content
  setContent: (content: Partial<ContentSettings>) => void;

  // Settings
  setTitleSettings: (s: Partial<TitleSettings>) => void;
  setHeader: (s: Partial<HeaderSettings>) => void;
  setFooter: (s: Partial<FooterSettings>) => void;
  setPageNumbers: (s: Partial<PageNumSettings>) => void;
  setPageLayout: (s: Partial<PageLayoutSettings>) => void;
  setDateSettings: (s: Partial<DateSettings>) => void;
  setFeaturedImage: (s: Partial<FeaturedImageSettings>) => void;
  setStyle: (s: Partial<StyleSettings>) => void;
  setExport: (s: Partial<ExportSettings>) => void;

  // Generation
  setGenerating: (v: boolean) => void;
  setProgress: (v: number) => void;
  setPreviewDocument: (id: string | null) => void;
}

const defaultDocuments: PdfDocument[] = [
  { id: "1", title: "Title One" },
  { id: "2", title: "Title Two" },
  { id: "3", title: "Title Three" },
];

const defaultState: BuilderState = {
  documents: defaultDocuments,
  content: {
    richHtml: "<p>Start writing your content here...</p>",
    metaDescription: "",
    keywords: "",
    canonicalUrl: "",
  },
  featuredImage: {
    enabled: true,
    uploadedFile: null,
    uploadedUrl: "",
    imageLink: "",
    imageSize: 100,
    position: "top",
    alignment: "center",
  },
  titleSettings: {
    show: true,
    bold: true,
    alignment: "left",
    size: 24,
    color: "#2563eb",
  },
  header: {
    enabled: false,
    text: "My Website",
    showLogo: false,
    logoUrl: "",
    backgroundColor: "#2563eb",
    textColor: "#ffffff",
  },
  footer: {
    enabled: true,
    copyrightText: `© ${new Date().getFullYear()} My Website. All rights reserved.`,
    websiteUrl: "",
    customText: "",
  },
  pageNumbers: {
    enabled: true,
    format: "page-n-of-total",
    position: "bottom-center",
  },
  pageLayout: {
    size: "A4",
    orientation: "portrait",
    marginPreset: "medium",
    customTop: 40,
    customRight: 40,
    customBottom: 40,
    customLeft: 40,
  },
  dateSettings: {
    enabled: false,
    format: "long",
    position: "below-title",
    useToday: true,
    customDate: getTodayISO(),
    prefix: "",
  },
  style: {
    contentAlignment: "left",
    primaryColor: "#2563eb",
    fontFamily: "Helvetica",
    fontSize: 11,
  },
  export: {
    separator: "hyphen",
    filenameFormat: "title",
  },
  isGenerating: false,
  generationProgress: 0,
  previewDocumentId: "1",
};

export const useBuilderStore = create<BuilderState & BuilderActions>()(
  devtools(
    persist(
      (set) => ({
        ...defaultState,

        parseTitles: (raw) => {
          const lines = raw.split("\n").map((l) => l.trim()).filter(Boolean);
          const documents: PdfDocument[] = lines.map((title, i) => ({
            id: String(i + 1),
            title,
          }));
          set({ documents, previewDocumentId: documents[0]?.id ?? null });
        },

        setDocuments: (documents) => set({ documents }),

        addDocument: () =>
          set((state) => ({
            documents: [...state.documents, { id: generateId(), title: "New Title" }],
          })),

        removeDocument: (id) =>
          set((state) => ({
            documents: state.documents.filter((d) => d.id !== id),
          })),

        updateDocumentTitle: (id, title) =>
          set((state) => ({
            documents: state.documents.map((d) => d.id === id ? { ...d, title } : d),
          })),

        setContent: (content) =>
          set((state) => ({ content: { ...state.content, ...content } })),

        setTitleSettings: (s) =>
          set((state) => ({ titleSettings: { ...state.titleSettings, ...s } })),

        setHeader: (s) =>
          set((state) => ({ header: { ...state.header, ...s } })),

        setFooter: (s) =>
          set((state) => ({ footer: { ...state.footer, ...s } })),

        setPageNumbers: (s) =>
          set((state) => ({ pageNumbers: { ...state.pageNumbers, ...s } })),

        setPageLayout: (s) =>
          set((state) => ({ pageLayout: { ...state.pageLayout, ...s } })),

        setDateSettings: (s) =>
          set((state) => ({ dateSettings: { ...state.dateSettings, ...s } })),

        setFeaturedImage: (s) =>
          set((state) => ({ featuredImage: { ...state.featuredImage, ...s } })),

        setStyle: (s) =>
          set((state) => ({ style: { ...state.style, ...s } })),

        setExport: (s) =>
          set((state) => ({ export: { ...state.export, ...s } })),

        setGenerating: (isGenerating) => set({ isGenerating }),
        setProgress: (generationProgress) => set({ generationProgress }),
        setPreviewDocument: (previewDocumentId) => set({ previewDocumentId }),
      }),
      {
        name: "pdf-builder",
        partialize: (state) => ({
          documents: state.documents,
          content: state.content,
          featuredImage: { ...state.featuredImage, uploadedFile: undefined },
          titleSettings: state.titleSettings,
          header: state.header,
          footer: state.footer,
          pageNumbers: state.pageNumbers,
          pageLayout: state.pageLayout,
          dateSettings: state.dateSettings,
          style: state.style,
          export: state.export,
          previewDocumentId: state.previewDocumentId,
        }),
      }
    ),
    { name: "pdf-builder" }
  )
);
