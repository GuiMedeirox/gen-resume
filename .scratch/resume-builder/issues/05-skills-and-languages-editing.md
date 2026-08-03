# 05 — Editing for skills & languages

**What to build:** Add full editing for the skills and languages sections. Users can add skills one at a time (rendered live as bullets across the two balanced columns) and remove them; and can add language entries — each with a name, a CEFR-style level code (e.g. `B2`), a descriptive label (e.g. `Intermediário`), and a proficiency percent (0–100) that drives the green/gray bar — then edit or remove them. Everything updates the live preview as the user types. Labels and placeholders in Brazilian Portuguese.

**Blocked by:** 03 — Live editing spine: state hook, split view, personal info & summary

**Status:** ready-for-agent

- [ ] User can add a skill and see it appear live as a bullet in the two-column layout
- [ ] User can remove a skill
- [ ] The two-column skill split stays balanced as skills are added/removed
- [ ] User can add a language entry
- [ ] User can edit a language's name, CEFR level code, and descriptive label, updating the preview live
- [ ] User can set a proficiency percent (0–100) that resizes the dark-green fill of that language's bar live
- [ ] User can remove a language entry
- [ ] CEFR placeholder is e.g. `B2`; percent input constrains to 0–100
- [ ] Render tests cover two-column balancing and proficiency-bar widths at boundary percents (0, 50, 100)
