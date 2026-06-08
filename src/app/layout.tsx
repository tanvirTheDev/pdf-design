import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PDF Design Studio — SEO Agency",
  description: "Batch PDF generator for SEO agencies. Generate branded PDFs with SEO metadata.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} antialiased h-full`}>{children}</body>
    </html>
  );
}
