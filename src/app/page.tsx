"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { MobileNav, MobileTab } from "@/components/layout/MobileNav";
import { Section } from "@/components/ui/Section";
import { TitleList } from "@/components/builder/TitleList";
import { TitleSettingsPanel } from "@/components/builder/TitleSettingsPanel";
import { ContentForm } from "@/components/builder/ContentForm";
import { StylePanel } from "@/components/builder/StylePanel";
import { HeaderPanel } from "@/components/builder/HeaderPanel";
import { FooterPanel } from "@/components/builder/FooterPanel";
import { PageNumberPanel } from "@/components/builder/PageNumberPanel";
import { PageLayoutPanel } from "@/components/builder/PageLayoutPanel";
import { DateSettingsPanel } from "@/components/builder/DateSettingsPanel";
import { ImagePanel } from "@/components/builder/ImagePanel";
import { SEOPanel } from "@/components/builder/SEOPanel";
import { ExportPanel } from "@/components/builder/ExportPanel";
import { PreviewPanel } from "@/components/builder/PreviewPanel";
import { cn } from "@/lib/utils";
import {
  Type, Layout, Calendar, Image, FileText, Search, Download,
  AlignLeft, FileOutput, Eye,
} from "lucide-react";

// ─── Left Sidebar: design/layout settings ──────────────────────────────────
function LeftSidebar() {
  return (
    <div className="p-3 space-y-2">
      <Section title="Page Layout" icon={<Layout size={15} />} defaultOpen={false}>
        <PageLayoutPanel />
      </Section>

      <Section title="Typography & Style" icon={<AlignLeft size={15} />} defaultOpen={true}>
        <StylePanel />
      </Section>

      <Section title="Title Settings" icon={<Type size={15} />} defaultOpen={false}>
        <TitleSettingsPanel />
      </Section>

      <Section title="Header" icon={<FileOutput size={15} />} defaultOpen={false}>
        <HeaderPanel />
      </Section>

      <Section title="Footer" icon={<FileOutput size={15} />} defaultOpen={false}>
        <FooterPanel />
      </Section>

      <Section title="Page Numbers" icon={<FileText size={15} />} defaultOpen={false}>
        <PageNumberPanel />
      </Section>

      <Section title="Date" icon={<Calendar size={15} />} defaultOpen={false}>
        <DateSettingsPanel />
      </Section>

      <Section title="Featured Image" icon={<Image size={15} />} defaultOpen={false}>
        <ImagePanel />
      </Section>
    </div>
  );
}

// ─── Center: Titles + Content + SEO + Export ───────────────────────────────
function CenterContent() {
  return (
    <div className="max-w-2xl mx-auto p-3 space-y-2">
      <Section title="Document Titles" icon={<Type size={15} />} defaultOpen={true} badge={undefined}>
        <TitleList />
      </Section>

      <Section title="Content Editor" icon={<FileText size={15} />} defaultOpen={true}>
        <ContentForm />
      </Section>

      <Section title="SEO" icon={<Search size={15} />} defaultOpen={false}>
        <SEOPanel />
      </Section>

      <Section title="Export" icon={<Download size={15} />} defaultOpen={true}>
        <ExportPanel />
      </Section>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────
export default function Home() {
  const [mobileTab, setMobileTab] = useState<MobileTab>("titles");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex flex-col h-[100dvh] bg-gray-50">
      <Header
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
      />

      {/* Mobile tab nav */}
      <MobileNav active={mobileTab} onChange={setMobileTab} />

      {/* ── MOBILE (< md) ──────────────────────────────── */}
      <div className="md:hidden flex-1 overflow-y-auto">
        {mobileTab === "style" && (
          <div className="p-3 space-y-2 bg-gray-50">
            <LeftSidebar />
          </div>
        )}
        {mobileTab === "titles" && (
          <div className="bg-gray-50">
            <div className="p-3 space-y-2">
              <Section title="Document Titles" icon={<Type size={15} />} defaultOpen={true}>
                <TitleList />
              </Section>
            </div>
          </div>
        )}
        {mobileTab === "content" && (
          <div className="bg-gray-50">
            <div className="p-3 space-y-2">
              <Section title="Content Editor" icon={<FileText size={15} />} defaultOpen={true}>
                <ContentForm />
              </Section>
              <Section title="SEO" icon={<Search size={15} />} defaultOpen={false}>
                <SEOPanel />
              </Section>
              <Section title="Export" icon={<Download size={15} />} defaultOpen={true}>
                <ExportPanel />
              </Section>
            </div>
          </div>
        )}
        {mobileTab === "preview" && (
          <div className="flex flex-col h-[calc(100dvh-96px)]">
            <PreviewPanel />
          </div>
        )}
      </div>

      {/* ── TABLET + DESKTOP (≥ md) ────────────────────── */}
      <div className="hidden md:flex flex-1 overflow-hidden">

        {/* Left sidebar — settings */}
        <aside
          className={cn(
            "shrink-0 bg-gray-50 border-r border-gray-200 overflow-y-auto transition-all duration-200",
            "lg:w-72",
            sidebarOpen ? "w-72" : "w-0 overflow-hidden"
          )}
        >
          <LeftSidebar />
        </aside>

        {/* Center — titles + content + seo + export */}
        <main className="flex-1 overflow-y-auto min-w-0 bg-gray-50">
          <CenterContent />
        </main>

        {/* Right — live preview (desktop only) */}
        <aside className="hidden xl:flex xl:w-[580px] shrink-0 bg-white border-l border-gray-200 flex-col overflow-hidden">
          <PreviewPanel />
        </aside>
      </div>

      {/* Floating Preview drawer for tablet (md → xl) */}
      <PreviewDrawer />
    </div>
  );
}

// ─── Tablet floating preview drawer ───────────────────────────────────────
function PreviewDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={cn(
          "hidden md:flex xl:hidden",
          "fixed bottom-5 right-5 z-40",
          "items-center gap-2 px-4 py-3 rounded-full shadow-lg",
          "bg-blue-600 text-white text-sm font-semibold",
          "hover:bg-blue-700 active:scale-95 transition-all"
        )}
      >
        <Eye size={16} />
        Preview
      </button>

      {open && (
        <div
          className="hidden md:flex xl:hidden fixed inset-0 z-40 bg-black/40"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={cn(
          "hidden md:flex xl:hidden",
          "fixed right-0 top-0 bottom-0 z-50 w-[580px] max-w-full",
          "flex-col bg-white shadow-2xl transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 shrink-0">
          <span className="text-sm font-semibold text-gray-700">Live Preview</span>
          <button
            onClick={() => setOpen(false)}
            className="text-gray-400 hover:text-gray-600 text-lg font-bold leading-none"
          >
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-hidden">
          <PreviewPanel />
        </div>
      </div>
    </>
  );
}
