import { StyleSheet } from "@react-pdf/renderer";

/**
 * Shared PDF theme for the résumé document. This is the single source of truth
 * for colors and typography used by `ResumeDocument`.
 *
 * Uses @react-pdf/renderer's built-in standard fonts only:
 *   - serif    = Times-Roman / Times-Bold     → name + section titles
 *   - sans     = Helvetica / Helvetica-Bold   → body
 * This avoids all custom-font-loading complexity.
 */
export const colors = {
  accent: "#1B4332", // dark green — name, section titles, bar fill
  barEmpty: "#D9D9D9", // light gray — unfilled portion of the language bar
  date: "#9CA3AF", // light gray — dates
  text: "#111111", // near-black body text
};

export const fonts = {
  serif: "Times-Roman",
  serifBold: "Times-Bold",
  sans: "Helvetica",
  sansBold: "Helvetica-Bold",
};

export const styles = StyleSheet.create({
  page: {
    paddingTop: 40,
    paddingBottom: 48,
    paddingHorizontal: 48,
    fontFamily: fonts.sans,
    fontSize: 10,
    color: colors.text,
    lineHeight: 1.5,
  },
  // Header
  name: {
    fontFamily: fonts.serifBold,
    fontSize: 22,
    color: colors.accent,
    textAlign: "center",
  },
  title: {
    fontFamily: fonts.serifBold,
    fontSize: 12,
    color: colors.accent,
    textAlign: "center",
    marginTop: 2,
  },
  contact: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 6,
    marginTop: 4,
    fontSize: 9,
    color: colors.text,
  },
  contactItem: {
    fontFamily: fonts.sans,
  },
  // Section
  section: {
    marginTop: 14,
  },
  sectionTitle: {
    fontFamily: fonts.serifBold,
    fontSize: 12,
    color: colors.accent,
    paddingBottom: 3,
    borderBottomWidth: 1,
    borderBottomColor: colors.barEmpty,
  },
  body: {
    marginTop: 5,
    fontSize: 10,
    lineHeight: 1.5,
  },
  // Entry (experience / education)
  entry: {
    marginTop: 8,
  },
  entryHead: {
    flexDirection: "row",
    gap: 12,
  },
  entryDate: {
    fontFamily: fonts.sans,
    fontSize: 9,
    color: colors.date,
    width: 96,
  },
  entryMain: {
    flex: 1,
  },
  entryTitle: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
    color: colors.text,
  },
  entrySubtitle: {
    fontFamily: fonts.sans,
    fontSize: 9.5,
    color: colors.text,
    marginTop: 1,
  },
  bullets: {
    marginTop: 3,
    paddingLeft: 12,
  },
  bullet: {
    flexDirection: "row",
    marginTop: 2,
  },
  bulletDot: {
    width: 8,
    fontFamily: fonts.sans,
    fontSize: 10,
  },
  bulletText: {
    flex: 1,
    fontFamily: fonts.sans,
    fontSize: 9.5,
    lineHeight: 1.4,
  },
  // Skills (two columns)
  skillsColumns: {
    flexDirection: "row",
    gap: 16,
    marginTop: 6,
  },
  skillColumn: {
    flex: 1,
  },
  // Languages
  language: {
    marginTop: 6,
  },
  languageHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  languageName: {
    fontFamily: fonts.sansBold,
    fontSize: 10,
    color: colors.text,
  },
  languageLevel: {
    fontFamily: fonts.sansBold,
    fontSize: 9,
    color: colors.accent,
  },
  barTrack: {
    marginTop: 4,
    height: 6,
    backgroundColor: colors.barEmpty,
    borderRadius: 3,
  },
  barFill: {
    height: 6,
    backgroundColor: colors.accent,
    borderRadius: 3,
  },
  languageLabel: {
    fontFamily: fonts.sans,
    fontSize: 8.5,
    color: colors.date,
    marginTop: 2,
  },
});
