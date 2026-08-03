"use client";

import type { ResumeDataApi } from "@/hooks/useResumeData";
import { EducationSection } from "./EducationSection";
import { ExperienceSection } from "./ExperienceSection";
import { LanguagesSection } from "./LanguagesSection";
import { PersonalInfoSection, SummarySection } from "./PersonalInfoSection";
import { SkillsSection } from "./SkillsSection";

/** Orchestrates all form sections against the résumé state API. */
export function ResumeForm({ api }: { api: ResumeDataApi }) {
  const { data, setHeader } = api;
  return (
    <div className="space-y-4">
      <PersonalInfoSection data={data} onChange={setHeader} />
      <SummarySection value={data.summary} onChange={(v) => setHeader({ summary: v })} />
      <ExperienceSection api={api} />
      <EducationSection api={api} />
      <SkillsSection api={api} />
      <LanguagesSection api={api} />
    </div>
  );
}
