"use client";

import { useCallback, useState } from "react";
import type {
  Education,
  Experience,
  Language,
  ResumeData,
} from "@/types/resume";
import { seedResume } from "@/types/resume";

/**
 * Ephemeral résumé state with typed, immutable updaters.
 *
 * There is NO persistence layer — no localStorage / sessionStorage / cookies /
 * server. State resets to the seed on reload. Honors the "no store" requirement
 * and keeps the app stateless and private (data never leaves the browser).
 *
 * The hook owns the repeatable-section logic (experiences, education, skills,
 * languages + nested bullets) so the form components stay presentational.
 */
export function useResumeData(initial: ResumeData = seedResume) {
  const [data, setData] = useState<ResumeData>(initial);

  /* ----------------------------- header ----------------------------- */
  const setHeader = useCallback((patch: Partial<ResumeData>) => {
    setData((d) => ({ ...d, ...patch }));
  }, []);

  /* --------------------------- experiences -------------------------- */
  const addExperience = useCallback(() => {
    setData((d) => ({
      ...d,
      experiences: [
        ...d.experiences,
        { dateRange: "", title: "", subtitle: "", bullets: [""] },
      ],
    }));
  }, []);

  const updateExperience = useCallback(
    (index: number, patch: Partial<Experience>) => {
      setData((d) => ({
        ...d,
        experiences: d.experiences.map((x, i) =>
          i === index ? { ...x, ...patch } : x,
        ),
      }));
    },
    [],
  );

  const removeExperience = useCallback((index: number) => {
    setData((d) => ({
      ...d,
      experiences: d.experiences.filter((_, i) => i !== index),
    }));
  }, []);

  /* ---------------------------- education --------------------------- */
  const addEducation = useCallback(() => {
    setData((d) => ({
      ...d,
      education: [
        ...d.education,
        { date: "", degree: "", institution: "", bullets: [""] },
      ],
    }));
  }, []);

  const updateEducation = useCallback(
    (index: number, patch: Partial<Education>) => {
      setData((d) => ({
        ...d,
        education: d.education.map((x, i) =>
          i === index ? { ...x, ...patch } : x,
        ),
      }));
    },
    [],
  );

  const removeEducation = useCallback((index: number) => {
    setData((d) => ({
      ...d,
      education: d.education.filter((_, i) => i !== index),
    }));
  }, []);

  /* --------------------------- nested bullets ----------------------- */
  const setExperienceBullets = useCallback(
    (index: number, bullets: string[]) => {
      updateExperience(index, { bullets });
    },
    [updateExperience],
  );

  const setEducationBullets = useCallback(
    (index: number, bullets: string[]) => {
      updateEducation(index, { bullets });
    },
    [updateEducation],
  );

  /* ----------------------------- skills ----------------------------- */
  const addSkill = useCallback((skill: string) => {
    const trimmed = skill.trim();
    if (!trimmed) return;
    setData((d) => ({ ...d, skills: [...d.skills, trimmed] }));
  }, []);

  const updateSkill = useCallback((index: number, value: string) => {
    setData((d) => ({
      ...d,
      skills: d.skills.map((s, i) => (i === index ? value : s)),
    }));
  }, []);

  const removeSkill = useCallback((index: number) => {
    setData((d) => ({
      ...d,
      skills: d.skills.filter((_, i) => i !== index),
    }));
  }, []);

  /* ---------------------------- languages --------------------------- */
  const addLanguage = useCallback(() => {
    setData((d) => ({
      ...d,
      languages: [
        ...d.languages,
        { name: "", level: "", label: "", percent: 50 },
      ],
    }));
  }, []);

  const updateLanguage = useCallback((index: number, patch: Partial<Language>) => {
    setData((d) => ({
      ...d,
      languages: d.languages.map((x, i) => (i === index ? { ...x, ...patch } : x)),
    }));
  }, []);

  const removeLanguage = useCallback((index: number) => {
    setData((d) => ({
      ...d,
      languages: d.languages.filter((_, i) => i !== index),
    }));
  }, []);

  /* ----------------------------- reset ------------------------------ */
  const reset = useCallback(() => setData(seedResume), []);
  const clearAll = useCallback(() => {
    setData({
      name: "",
      title: "",
      address: "",
      phone: "",
      email: "",
      summary: "",
      experiences: [],
      education: [],
      skills: [],
      languages: [],
    });
  }, []);

  return {
    data,
    setHeader,
    addExperience,
    updateExperience,
    removeExperience,
    setExperienceBullets,
    addEducation,
    updateEducation,
    removeEducation,
    setEducationBullets,
    addSkill,
    updateSkill,
    removeSkill,
    addLanguage,
    updateLanguage,
    removeLanguage,
    reset,
    clearAll,
  };
}

export type ResumeDataApi = ReturnType<typeof useResumeData>;
