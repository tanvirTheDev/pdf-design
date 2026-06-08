import { PdfResult } from "@/lib/pdf/generator";

export async function packToZip(files: PdfResult[]): Promise<Buffer> {
  const JSZip = (await import("jszip")).default;
  const zip = new JSZip();

  for (const file of files) {
    zip.file(file.filename, file.buffer);
  }

  const buffer = await zip.generateAsync({
    type: "nodebuffer",
    compression: "DEFLATE",
    compressionOptions: { level: 6 },
  });

  return buffer;
}
