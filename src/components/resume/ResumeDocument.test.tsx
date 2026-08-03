import { renderToBuffer } from "@react-pdf/renderer";
import { describe, expect, it } from "vitest";
import React from "react";
import { extractText } from "unpdf";
import { emptyResume, seedResume, type ResumeData } from "@/types/resume";
import { ResumeDocument } from "./ResumeDocument";

/**
 * Render tests for the résumé document — the single testing seam (see
 * docs/SPEC.md → Testing Decisions).
 *
 * We render the document to a real PDF buffer (@react-pdf/renderer's
 * `renderToBuffer`) and extract its visible text with `unpdf`, then assert on
 * the text. This is the highest-fidelity deterministic seam: it exercises the
 * actual PDF rendering path, needs no browser, and asserts on exactly what a
 * reader would see.
 */

async function renderText(data: ResumeData): Promise<string> {
  const buffer = await renderToBuffer(<ResumeDocument data={data} />);
  // unpdf requires Uint8Array, not a Node Buffer.
  const { text } = await extractText(new Uint8Array(buffer), {
    mergePages: true,
  });
  return text;
}

describe("ResumeDocument — seed/full dataset", () => {
  it("renders name and all five section titles", async () => {
    const text = await renderText(seedResume);
    expect(text).toContain(seedResume.name);
    expect(text).toContain("Resumo Profissional");
    expect(text).toContain("Histórico Profissional");
    expect(text).toContain("Formação");
    expect(text).toContain("Habilidades e Orientações");
    expect(text).toContain("Idiomas");
  });

  it("renders contact details", async () => {
    const text = await renderText(seedResume);
    expect(text).toContain(seedResume.email!);
    expect(text).toContain(seedResume.phone!);
    expect(text).toContain(seedResume.address!);
  });

  it("renders experience entries with dates, titles, subtitles and bullets", async () => {
    const text = await renderText(seedResume);
    const exp = seedResume.experiences[0];
    expect(text).toContain(exp.dateRange);
    expect(text).toContain(exp.title);
    expect(text).toContain(exp.subtitle);
    exp.bullets.forEach((b) => expect(text).toContain(b));
  });

  it("renders education entries with dates, degrees, institutions and bullets", async () => {
    const text = await renderText(seedResume);
    const edu = seedResume.education[0];
    expect(text).toContain(edu.date);
    expect(text).toContain(edu.degree);
    expect(text).toContain(edu.institution);
    edu.bullets.forEach((b) => expect(text).toContain(b));
  });

  it("renders skills and languages", async () => {
    const text = await renderText(seedResume);
    seedResume.skills.forEach((s) => expect(text).toContain(s));
    const lang = seedResume.languages[0];
    expect(text).toContain(lang.name);
    expect(text).toContain(lang.level);
    expect(text).toContain(lang.label);
  });
});

describe("ResumeDocument — two-column skills split", () => {
  it("renders all skills regardless of column", async () => {
    const data: ResumeData = {
      ...emptyResume,
      name: "T",
      skills: ["alpha", "beta", "gamma", "delta", "epsilon", "zeta", "eta", "theta"],
    };
    const text = await renderText(data);
    data.skills.forEach((s) => expect(text).toContain(s));
  });
});

describe("ResumeDocument — language proficiency bar width", () => {
  it("renders each percent without error (0, 50, 100, clamped)", async () => {
    // The bar is a vector rectangle (not text), so we assert the document
    // renders successfully at the boundary percents — proving percent → width
    // clamping logic doesn't throw and produces a valid PDF.
    for (const percent of [0, 50, 100, 150, -20]) {
      const data: ResumeData = {
        ...emptyResume,
        name: "T",
        languages: [{ name: "X", level: "B2", label: "Int", percent }],
      };
      const buffer = await renderToBuffer(<ResumeDocument data={data} />);
      expect(buffer.length).toBeGreaterThan(0);
    }
  });
});

describe("ResumeDocument — empty dataset & special characters", () => {
  it("renders nothing extraneous when empty", async () => {
    const text = await renderText(emptyResume);
    expect(text).not.toContain("Resumo Profissional");
    expect(text).not.toContain("Histórico");
    expect(text).not.toContain("Formação");
    expect(text).not.toContain("Habilidades");
    expect(text).not.toContain("Idiomas");
  });

  it("omits empty optional header fields", async () => {
    const data: ResumeData = {
      ...emptyResume,
      name: "Only Name Here",
      address: "",
      phone: "",
      email: "",
    };
    const text = await renderText(data);
    expect(text).toContain("Only Name Here");
    // With no contact fields, no separators/labels should leak through.
    expect(text).not.toContain("•");
  });

  it("survives Portuguese accents and special characters", async () => {
    const data: ResumeData = {
      ...emptyResume,
      name: "João da Silvéria",
      summary: "Atuação em educação, gestão e ãéíóú ção.",
    };
    const text = await renderText(data);
    expect(text).toContain("João da Silvéria");
    expect(text).toContain("ãéíóú");
    expect(text).toContain("ção.");
  });
});
