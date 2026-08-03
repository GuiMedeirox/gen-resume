# 01 — Scaffold project and prove the @react-pdf pipeline

**What to build:** The first tracer bullet that proves the whole risky pipeline end to end on seed data, top to bottom. Scaffold a Next.js 15 (App Router) + TypeScript + Tailwind project, install `@react-pdf/renderer`, and define the `ResumeData` types plus a seed dataset mirroring the reference template. Build a minimal PDF document component (header + professional summary only) that is the single source of truth for the résumé design. Show it live on a page via the library's `<PDFViewer>` and provide a working "Baixar PDF" download button via `<PDFDownloadLink>`, both dynamically imported with `ssr: false`. Stand up the render-test harness with one passing test against the document component. This is intentionally narrow — only two sections — but every layer (types → document → live preview → real-PDF download → test) is wired up and demoable.

**Blocked by:** None — can start immediately.

**Status:** ready-for-agent

- [ ] Next.js 15 + TypeScript + Tailwind project scaffolded in the working directory
- [ ] `@react-pdf/renderer` installed
- [ ] `ResumeData` types and a seed dataset (mirroring the reference template) defined
- [ ] Minimal PDF document component renders header (name centered, dark-green serif) + contact line + "Resumo Profissional" from seed data
- [ ] Page displays the document live via `<PDFViewer>`, imported with `ssr: false`
- [ ] "Baixar PDF" button downloads a real, selectable-text PDF via `<PDFDownloadLink>`
- [ ] Render-test harness in place with at least one passing test that mounts the document from seed data
- [ ] `next build` passes with no SSR/type errors
