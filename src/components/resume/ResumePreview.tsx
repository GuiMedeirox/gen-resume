"use client";

import { PDFViewer } from "@react-pdf/renderer";
import type { ResumeData } from "@/types/resume";
import { ResumeDocument } from "./ResumeDocument";

/**
 * Live preview iframe. `<PDFViewer>` is browser-only, so this whole component
 * is dynamically imported with `ssr: false` from the page.
 */
export function ResumePreview({ data }: { data: ResumeData }) {
  return (
    <PDFViewer
      // `showToolbar={false}` keeps it clean; the download button is in the
      // app chrome, not the iframe toolbar.
      showToolbar={false}
      className="h-full w-full"
      style={{ border: "none" }}
    >
      <ResumeDocument data={data} />
    </PDFViewer>
  );
}
