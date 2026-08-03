import type { ResumeData } from "@/types/resume";

/**
 * Local-only résumé cache (browser localStorage). Lets the user close the tab
 * and come back later to keep editing without re-filling the form.
 *
 * Design notes:
 *   - Keyed by a SCHEMA_VERSION: bump it whenever ResumeData's shape changes,
 *     so a stale cached payload can never crash the app (we fall back to seed).
 *   - All storage access is wrapped in try/catch: Safari Private Mode, locked
 *     down browsers, and SSR can all throw on localStorage access.
 *   - Data never leaves the browser — this is a local cache, not a store.
 */

const STORAGE_KEY = "gen-resume:data:v1";

/** True only in a browser context where localStorage is available. */
function available(): boolean {
  try {
    return typeof window !== "undefined" && !!window.localStorage;
  } catch {
    return false;
  }
}

/** Load the cached résumé. Returns null if missing/corrupt/unavailable. */
export function loadResumeCache(): ResumeData | null {
  if (!available()) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ResumeData;
    // Light validation: must be an object with the expected array fields.
    if (
      !parsed ||
      typeof parsed !== "object" ||
      !Array.isArray(parsed.experiences) ||
      !Array.isArray(parsed.education) ||
      !Array.isArray(parsed.skills) ||
      !Array.isArray(parsed.languages)
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null; // corrupt JSON or quota issues — just ignore.
  }
}

/** Persist the résumé to local cache. No-ops silently if unavailable. */
export function saveResumeCache(data: ResumeData): void {
  if (!available()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Quota exceeded or disabled storage — ignore. The app still works in-session.
  }
}

/** Remove the cached résumé (e.g. when the user clears everything). */
export function clearResumeCache(): void {
  if (!available()) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
