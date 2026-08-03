import { Document, Page, Text, View } from "@react-pdf/renderer";
import type { ReactElement } from "react";
import type { Education, Experience, Language, ResumeData } from "@/types/resume";
import { styles } from "./pdfTheme";

/**
 * The résumé document — the SINGLE SOURCE OF TRUTH for the design.
 *
 * Consumed by both:
 *   - the live preview  (via the library's <PDFViewer>)
 *   - the download      (via the library's <PDFDownloadLink>)
 * so the preview is always pixel-identical to the exported PDF.
 *
 * See docs/SPEC.md and the reference template for the design contract.
 */
export function ResumeDocument({ data }: { data: ResumeData }): ReactElement {
  return (
    <Document
      title={`${data.name || "Currículo"}`}
      author={data.name}
    >
      <Page size="A4" style={styles.page}>
        <Header data={data} />
        <SummarySection data={data} />
        <ExperienceSection data={data} />
        <EducationSection data={data} />
        <SkillsSection data={data} />
        <LanguagesSection data={data} />
      </Page>
    </Document>
  );
}

/* ----------------------------- Sections ----------------------------- */

function Header({ data }: { data: ResumeData }) {
  const contactParts = [data.address, data.phone, data.email].filter(
    (p): p is string => !!p && p.trim().length > 0,
  );
  return (
    <View>
      {data.name ? <Text style={styles.name}>{data.name}</Text> : null}
      {data.title ? <Text style={styles.title}>{data.title}</Text> : null}
      {contactParts.length > 0 ? (
        <View style={styles.contact}>
          {contactParts.map((part, i) => (
            <Text key={i} style={styles.contactItem}>
              {part}
              {i < contactParts.length - 1 ? "  •  " : ""}
            </Text>
          ))}
        </View>
      ) : null}
    </View>
  );
}

function SectionTitle({ children }: { children: string }) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
}

function SummarySection({ data }: { data: ResumeData }) {
  if (!data.summary || data.summary.trim().length === 0) return null;
  return (
    <View style={styles.section} wrap={false}>
      <SectionTitle>Resumo Profissional</SectionTitle>
      <Text style={styles.body}>{data.summary}</Text>
    </View>
  );
}

function ExperienceSection({ data }: { data: ResumeData }) {
  if (data.experiences.length === 0) return null;
  return (
    <View style={styles.section}>
      <SectionTitle>Histórico Profissional</SectionTitle>
      {data.experiences.map((exp, i) => (
        <ExperienceEntry key={i} exp={exp} />
      ))}
    </View>
  );
}

function ExperienceEntry({ exp }: { exp: Experience }) {
  const hasTitleOrSubtitle = !!exp.title || !!exp.subtitle;
  const hasContent = hasTitleOrSubtitle || exp.bullets.length > 0;
  if (!hasContent) return null;
  return (
    <View style={styles.entry} wrap={false}>
      <View style={styles.entryHead}>
        {exp.dateRange ? (
          <Text style={styles.entryDate}>{exp.dateRange}</Text>
        ) : null}
        <View style={styles.entryMain}>
          {exp.title ? (
            <Text style={styles.entryTitle}>{exp.title}</Text>
          ) : null}
          {exp.subtitle ? (
            <Text style={styles.entrySubtitle}>{exp.subtitle}</Text>
          ) : null}
        </View>
      </View>
      {exp.bullets.length > 0 ? (
        <View style={styles.bullets}>
          {exp.bullets
            .filter((b) => b.trim().length > 0)
            .map((b, i) => (
              <View key={i} style={styles.bullet}>
                <Text style={styles.bulletDot}>•</Text>
                <Text style={styles.bulletText}>{b}</Text>
              </View>
            ))}
        </View>
      ) : null}
    </View>
  );
}

function EducationSection({ data }: { data: ResumeData }) {
  if (data.education.length === 0) return null;
  return (
    <View style={styles.section}>
      <SectionTitle>Formação</SectionTitle>
      {data.education.map((edu, i) => (
        <EducationEntry key={i} edu={edu} />
      ))}
    </View>
  );
}

function EducationEntry({ edu }: { edu: Education }) {
  const hasTitleOrInst = !!edu.degree || !!edu.institution;
  const hasContent = hasTitleOrInst || edu.bullets.length > 0;
  if (!hasContent) return null;
  return (
    <View style={styles.entry} wrap={false}>
      <View style={styles.entryHead}>
        {edu.date ? <Text style={styles.entryDate}>{edu.date}</Text> : null}
        <View style={styles.entryMain}>
          {edu.degree ? (
            <Text style={styles.entryTitle}>{edu.degree}</Text>
          ) : null}
          {edu.institution ? (
            <Text style={styles.entrySubtitle}>{edu.institution}</Text>
          ) : null}
        </View>
      </View>
      {edu.bullets.length > 0 ? (
        <View style={styles.bullets}>
          {edu.bullets
            .filter((b) => b.trim().length > 0)
            .map((b, i) => (
              <View key={i} style={styles.bullet}>
                <Text style={styles.bulletDot}>•</Text>
                <Text style={styles.bulletText}>{b}</Text>
              </View>
            ))}
        </View>
      ) : null}
    </View>
  );
}

function SkillsSection({ data }: { data: ResumeData }) {
  const skills = data.skills.filter((s) => s.trim().length > 0);
  if (skills.length === 0) return null;

  // Balanced two-column split: first half → col 1, second half → col 2.
  const midpoint = Math.ceil(skills.length / 2);
  const col1 = skills.slice(0, midpoint);
  const col2 = skills.slice(midpoint);

  return (
    <View style={styles.section}>
      <SectionTitle>Habilidades e Orientações</SectionTitle>
      <View style={styles.skillsColumns}>
        <SkillColumn items={col1} />
        <SkillColumn items={col2} />
      </View>
    </View>
  );
}

function SkillColumn({ items }: { items: string[] }) {
  return (
    <View style={styles.skillColumn}>
      {items.map((s, i) => (
        <View key={i} style={styles.bullet}>
          <Text style={styles.bulletDot}>•</Text>
          <Text style={styles.bulletText}>{s}</Text>
        </View>
      ))}
    </View>
  );
}

function LanguagesSection({ data }: { data: ResumeData }) {
  if (data.languages.length === 0) return null;
  return (
    <View style={styles.section}>
      <SectionTitle>Idiomas</SectionTitle>
      {data.languages.map((lang, i) => (
        <LanguageEntry key={i} lang={lang} />
      ))}
    </View>
  );
}

function LanguageEntry({ lang }: { lang: Language }) {
  if (!lang.name || lang.name.trim().length === 0) return null;
  const percent = Math.max(0, Math.min(100, lang.percent || 0));
  return (
    <View style={styles.language}>
      <View style={styles.languageHead}>
        <Text style={styles.languageName}>{lang.name}</Text>
        {lang.level ? (
          <Text style={styles.languageLevel}>{lang.level}</Text>
        ) : null}
      </View>
      <View style={styles.barTrack}>
        <View style={[styles.barFill, { width: `${percent}%` }]} />
      </View>
      {lang.label ? (
        <Text style={styles.languageLabel}>{lang.label}</Text>
      ) : null}
    </View>
  );
}

export default ResumeDocument;
