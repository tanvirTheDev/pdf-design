import { NextRequest, NextResponse } from "next/server";
import { generatePdf } from "@/lib/pdf/generator";
import { GenerateRequest } from "@/types";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const body: GenerateRequest & { previewDocumentId?: string } = await req.json();
    const { documents, previewDocumentId } = body;

    const doc = previewDocumentId
      ? documents.find((d) => d.id === previewDocumentId) ?? documents[0]
      : documents[0];

    if (!doc) {
      return NextResponse.json({ success: false, error: "Document not found" }, { status: 400 });
    }

    const buffer = await generatePdf(doc, body);
    const base64 = buffer.toString("base64");

    return NextResponse.json({ success: true, base64, mimeType: "application/pdf" });
  } catch (err) {
    console.error("[/api/preview]", err);
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}
