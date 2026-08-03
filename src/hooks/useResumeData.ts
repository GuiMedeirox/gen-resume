"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type {
  Education,
  Experience,
  Language,
  ResumeData,
} from "@/types/resume";
import { seedResume } from "@/types/resume";
import {
  clearResumeCache,
  loadResumeCache,
  saveResumeCache,
} from "@/lib/resumeCache";

/**
 * Résumé state with typed, immutable updaters and a local browser cache.
 *
 * Data is kept in localStorage so the user can close the tab and come back to
 * keep editing without re-filling the form. It is still a LOCAL cache, not a
 * backend or account — data never leaves the browser, and there is no server
 * storage of any kind.
 *
 * Hydration-safe: the initial render always uses the seed (matching the server
 * render), then a mount effect swaps in the cached data if present. This avoids
 * a server/client mismatch.
 *
 * The hook owns the repeatable-section logic (experiences, education, skills,
 * languages + nested bullets) so the form components stay presentational.
 */
export function useResumeData(initial: ResumeData = seedResume) {
  const [data, setData] = useState<ResumeData>(initial);

  // Load the cache AFTER mount (not during render) so SSR HTML and the first
  // client render match — avoids hydration mismatches.
  useEffect(() => {
    const cached = loadResumeCache();
    if (cached) setData(cached);
  }, []);

  // Persist on every change, but skip the very first run (the seed) so we
  // don't overwrite a real cache with the seed before loading has settled.
  const isFirstRun = useRef(true);
  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    saveResumeCache(data);
  }, [data]);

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
  // `reset` restores the seed example (and the autosave effect persists it).
  const reset = useCallback(() => setData(seedResume), []);
  // `clearAll` blanks everything AND wipes the local cache so a reload stays
  // empty (otherwise the autosave would immediately rewrite the cache).
  const clearAll = useCallback(() => {
    clearResumeCache();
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
