"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
import type { ResumeData } from "@/types/resume";
import { ResumeDocument } from "./ResumeDocument";

/**
 * Download button. `<PDFDownloadLink>` is browser-only, so this component is
 * dynamically imported with `ssr: false` from the page. The file name is
 * derived from the person's name (sanitized), falling back to "curriculo".
 */
export function DownloadButton({ data }: { data: ResumeData }) {
  const fileName = `${(data.name || "curriculo")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")}.pdf`;

  return (
    <PDFDownloadLink
      document={<ResumeDocument data={data} />}
      fileName={fileName}
      className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-light disabled:opacity-60"
    >
      {({ loading }) => (loading ? "Gerando PDF..." : "Baixar PDF")}
    </PDFDownloadLink>
  );
}
