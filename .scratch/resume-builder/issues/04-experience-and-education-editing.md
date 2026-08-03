# 04 — Repeatable editing for experience & education

**What to build:** Add full editing for the two repeatable, nested-bullet sections. Users can add new experiences and education entries, edit all their fields (date, title/degree, subtitle/institution), add/edit/remove nested bullet points within each entry, and remove an entire entry — all updating the live preview as they type. Field labels and placeholders (e.g. `MM/YYYY - MM/YYYY` for date ranges, `MM/YYYY` for education dates) are in Brazilian Portuguese. This exercises the hook's repeatable-section patterns and proves them on the most complex (nested) data shapes.

**Blocked by:** 03 — Live editing spine: state hook, split view, personal info & summary

**Status:** ready-for-agent

- [ ] User can add a new experience entry
- [ ] User can edit an experience's date range, title, and subtitle, updating the preview live
- [ ] User can add, edit, and remove bullets within an experience, updating the preview live
- [ ] User can remove an entire experience entry
- [ ] User can add a new education entry
- [ ] User can edit an education entry's date, degree, and institution, updating the preview live
- [ ] User can add, edit, and remove bullets within an education entry
- [ ] User can remove an entire education entry
- [ ] Date placeholders use Brazilian-friendly formats (`MM/YYYY - MM/YYYY`, `MM/YYYY`)
- [ ] Render tests cover multiple entries, nested bullets, and removal
