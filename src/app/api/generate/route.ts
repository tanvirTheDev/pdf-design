import { NextRequest, NextResponse } from "next/server";
import { generateAllPdfs } from "@/lib/pdf/generator";
import { packToZip } from "@/lib/zip/packager";
import { GenerateRequest } from "@/types";

export const maxDuration = 300;

export async function POST(req: NextRequest) {
  try {
    const body: GenerateRequest = await req.json();
    const { documents } = body;

    if (!documents || documents.length === 0) {
      return NextResponse.json({ success: false, error: "No documents provided" }, { status: 400 });
    }

    const pdfs = await generateAllPdfs(body);

    let base64: string;
    let filename: string;
    let mimeType: string;

    if (pdfs.length === 1) {
      base64 = pdfs[0].buffer.toString("base64");
      filename = pdfs[0].filename;
      mimeType = "application/pdf";
    } else {
      const zipBuffer = await packToZip(pdfs);
      base64 = zipBuffer.toString("base64");
      filename = "pdf-batch.zip";
      mimeType = "application/zip";
    }

    return NextResponse.json({ success: true, base64, filename, mimeType, count: pdfs.length });
  } catch (err) {
    console.error("[/api/generate]", err);
    return NextResponse.json({ success: false, error: String(err) }, { status: 500 });
  }
}
