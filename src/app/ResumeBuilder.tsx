"use client";

import dynamic from "next/dynamic";
import { useResumeData } from "@/hooks/useResumeData";
import { ResumeForm } from "@/components/form/ResumeForm";

// Browser-only: @react-pdf/renderer's viewer + download link. Import with
// ssr: false so they never run on the server.
const ResumePreview = dynamic(
  () => import("@/components/resume/ResumePreview").then((m) => m.ResumePreview),
  { ssr: false, loading: () => <PreviewLoading /> },
);
const DownloadButton = dynamic(
  () => import("@/components/resume/DownloadButton").then((m) => m.DownloadButton),
  { ssr: false },
);

export function ResumeBuilder() {
  const api = useResumeData();

  return (
    <div className="flex h-screen flex-col">
      {/* Header / chrome */}
      <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-3 shadow-sm">
        <div>
          <h1 className="text-base font-bold text-accent">Gerador de Currículo</h1>
          <p className="text-xs text-gray-500">
            Preencha seus dados e baixe o PDF — sem cadastro, sem armazenamento.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={api.clearAll}
            className="rounded-md px-3 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-100"
          >
            Limpar tudo
          </button>
          <button
            type="button"
            onClick={api.reset}
            className="rounded-md px-3 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-100"
          >
            Exemplo
          </button>
          <DownloadButton data={api.data} />
        </div>
      </header>

      {/* Split view: form left, preview right */}
      <main className="flex flex-1 flex-col overflow-hidden lg:flex-row">
        <section
          aria-label="Formulário"
          className="h-1/2 w-full overflow-y-auto p-6 lg:h-full lg:w-[46%] lg:border-r lg:border-gray-200"
        >
          <ResumeForm api={api} />
        </section>

        <section
          aria-label="Pré-visualização"
          className="h-1/2 w-full bg-gray-200 p-3 lg:h-full lg:w-[54%] lg:p-6"
        >
          <div className="h-full w-full overflow-hidden rounded-lg bg-white shadow-md">
            <ResumePreview data={api.data} />
          </div>
        </section>
      </main>
    </div>
  );
}

function PreviewLoading() {
  return (
    <div className="flex h-full w-full items-center justify-center text-sm text-gray-400">
      Carregando pré-visualização...
    </div>
  );
}
