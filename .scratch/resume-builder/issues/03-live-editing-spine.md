# 03 — Live editing spine: state hook, split view, personal info & summary

**What to build:** Make the résumé editable in real time for the first time. Introduce the `useResumeData` hook holding ephemeral React state with typed, immutable updaters (no persistence — no localStorage/sessionStorage/database). Build the split-view shell: an editable form on the left, the live PDF preview on the right. In this slice the form only edits the header (name, optional title, address, phone, email) and the "Resumo Profissional" summary — every keystroke updates the preview live. The hook also establishes the add/update/remove patterns that repeatable sections (later tickets) will build on.

**Blocked by:** 02 — Implement the full résumé PDF design

**Status:** ready-for-agent

- [ ] `useResumeData` hook holds `ResumeData` in ephemeral React state with typed immutable updaters
- [ ] No persistence layer exists anywhere (no localStorage/sessionStorage/cookies/server)
- [ ] Split-view shell renders: scrollable form on the left, live PDF preview on the right
- [ ] Editing name updates the centered header in the preview live
- [ ] Editing title/address/phone/email updates the header/contact line live
- [ ] Editing the summary updates the "Resumo Profissional" section live
- [ ] All form labels and placeholders are in Brazilian Portuguese
