# 06 — Polish: resilience, responsive, empty fields, special characters

**What to build:** Harden the app so it degrades gracefully and looks right on first load and across devices. Empty optional fields must be omitted from the PDF output (no stray labels, no empty bullets, no leftover dividers for sections with no content). Portuguese accents and special characters (ã, ç, é, õ, etc.) must render correctly in both the live preview and the downloaded PDF. The split-view layout must be usable on smaller screens (responsive collapse). On first load the seed data mirrors the reference template so the finished design is visible immediately. This is the finishing pass before the feature is considered complete.

**Blocked by:** 04 — Repeatable editing for experience & education; 05 — Editing for skills & languages

**Status:** ready-for-agent

- [ ] Empty optional header fields (title/address/phone/email) are omitted from output, not shown blank
- [ ] A section with no content is omitted (no empty title + bare divider)
- [ ] Empty bullets are not rendered
- [ ] Portuguese accents and special characters render correctly in both preview and downloaded PDF
- [ ] Split-view layout is usable on smaller screens (responsive behavior)
- [ ] First load shows seed data mirroring the reference template
- [ ] Render tests cover an empty dataset, accents, and empty-field omission
- [ ] `next build` passes
