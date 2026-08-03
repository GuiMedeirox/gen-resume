# Gerador de Currículo

Crie um currículo profissional em PDF direto do navegador: preencha o formulário, veja a pré-visualização ao vivo e baixe o PDF. **Sem cadastro, sem armazenamento** — tudo acontece no seu navegador.

Create a professional résumé PDF right in the browser: fill the form, watch the live preview, and download the PDF. **No signup, no storage** — everything runs client-side.

## Stack

- **Next.js 15** (App Router) + **TypeScript** + **Tailwind CSS**
- **@react-pdf/renderer** — one `ResumeDocument` component is the single source of truth for the design, shared by both the live preview (`<PDFViewer>`) and the download (`<PDFDownloadLink>`), so what you see is exactly what you download.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Scripts

| Script          | Description                                  |
| --------------- | -------------------------------------------- |
| `npm run dev`   | Start the dev server                         |
| `npm run build` | Production build                             |
| `npm run start` | Run the production build                     |
| `npm test`      | Run the `ResumeDocument` render tests (Vitest) |

## Design

The résumé is a faithful reproduction of a reference template:

- Single-column, A4 portrait
- Dark green (`#1B4332`) accents — name and section titles in serif (Times), body in sans-serif (Helvetica)
- Sections: **Resumo Profissional**, **Histórico Profissional**, **Formação**, **Habilidades e Orientações** (two balanced columns), **Idiomas** (with green/gray proficiency bars)

## State & privacy

Résumé data is cached locally in your browser (`localStorage`) so you can close the tab and come back to keep editing without re-filling the form. There is **no backend, no database, no account** — the cache lives only in your browser, and your data never leaves it. The "Limpar tudo" button wipes the cache too.

---

See [`docs/SPEC.md`](./docs/SPEC.md) for the full specification and [`.scratch/resume-builder/issues/`](./.scratch/resume-builder/issues/) for the ticket breakdown.
