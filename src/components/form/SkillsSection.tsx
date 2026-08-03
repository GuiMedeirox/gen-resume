"use client";

import { useState } from "react";
import type { ResumeDataApi } from "@/hooks/useResumeData";
import { RepeatableList } from "./ui/RepeatableList";

export function SkillsSection({ api }: { api: ResumeDataApi }) {
  const { data } = api;
  const [draft, setDraft] = useState("");

  const add = () => {
    if (!draft.trim()) return;
    api.addSkill(draft);
    setDraft("");
  };

  return (
    <RepeatableList
      title="Habilidades e Orientações"
      addLabel="+ Adicionar habilidade"
      onAdd={add}
    >
      {data.skills.length === 0 ? (
        <p className="text-xs text-gray-400">
          Nenhuma habilidade adicionada. Digite abaixo e adicione.
        </p>
      ) : (
        <ul className="space-y-1.5">
          {data.skills.map((skill, i) => (
            <li
              key={i}
              className="flex items-center gap-2 rounded-md border border-gray-200 bg-white px-2 py-1.5"
            >
              <input
                value={skill}
                onChange={(e) => api.updateSkill(i, e.target.value)}
                className="flex-1 bg-transparent text-sm text-gray-900 outline-none"
              />
              <button
                type="button"
                onClick={() => api.removeSkill(i)}
                className="text-xs font-medium text-red-600 hover:text-red-700"
                aria-label="Remover habilidade"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          add();
        }}
        className="mt-3 flex gap-2"
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ex.: Alfabetização e letramento"
          className="flex-1 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
        />
        <button
          type="submit"
          className="rounded-md bg-accent px-3 py-2 text-sm font-medium text-white transition hover:bg-accent-light"
        >
          Adicionar
        </button>
      </form>
    </RepeatableList>
  );
}
