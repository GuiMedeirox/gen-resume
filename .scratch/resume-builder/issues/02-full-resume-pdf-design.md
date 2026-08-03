# 02 — Implement the full résumé PDF design (the design source of truth)

**What to build:** Expand the PDF document component from the minimal two-section version into the complete reference template, keeping it the single source of truth shared by both the live preview and the download. Reproduce the full design: all five sections ("Resumo Profissional", "Histórico Profissional", "Formação", "Habilidades e Orientações", "Idiomas"), dark-green bold serif section titles, thin horizontal dividers between sections, the single-column layout, gray dates beside bold titles with subtitle beneath, bullet lists, the two-column balanced skill split, and the language proficiency bars (filled = dark green, unfilled = light gray, width from `percent`, CEFR code at the bar's right, descriptive label beneath). Both preview and download should render the full example résumé correctly from seed data. Expand the render tests to cover the full dataset and per-section rendering.

**Blocked by:** 01 — Scaffold project and prove the @react-pdf pipeline

**Status:** ready-for-agent

- [ ] All five section titles render in bold dark-green serif with dividers between sections
- [ ] Histórico Profissional renders each experience: gray date range, bold title, subtitle, bullets
- [ ] Formação renders each education entry: gray date, bold degree, institution, bullets
- [ ] Habilidades e Orientações renders skills split across two balanced columns as bullets
- [ ] Idiomas renders each language with a proficiency bar (dark-green fill / light-gray rest) sized by `percent`, CEFR code, and descriptive label
- [ ] Accent color is dark green (`#1B4332`); body text is sans-serif; name and titles are serif
- [ ] Live preview (`<PDFViewer>`) and download (`<PDFDownloadLink>`) both show the identical full résumé from seed data
- [ ] Render tests cover the full dataset and per-section rendering
- [ ] `next build` passes
