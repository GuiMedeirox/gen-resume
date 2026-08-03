"use client";

import type { ResumeDataApi } from "@/hooks/useResumeData";
import { Field, TextInput } from "./ui/Field";
import { RepeatableCard, RepeatableList } from "./ui/RepeatableList";

export function LanguagesSection({ api }: { api: ResumeDataApi }) {
  const { data } = api;
  return (
    <RepeatableList
      title="Idiomas"
      addLabel="+ Adicionar idioma"
      onAdd={api.addLanguage}
    >
      {data.languages.map((lang, i) => (
        <RepeatableCard
          key={i}
          onRemove={() => api.removeLanguage(i)}
          removeLabel="Remover idioma"
        >
          <div className="space-y-3">
            <Field label="Idioma">
              <TextInput
                value={lang.name}
                onChange={(e) =>
                  api.updateLanguage(i, { name: e.target.value })
                }
                placeholder="Ex.: Espanhol"
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Nível (CEFR)">
                <TextInput
                  value={lang.level}
                  onChange={(e) =>
                    api.updateLanguage(i, { level: e.target.value })
                  }
                  placeholder="Ex.: B2"
                />
              </Field>
              <Field label="Proficiência (0–100)">
                <TextInput
                  type="number"
                  min={0}
                  max={100}
                  value={lang.percent}
                  onChange={(e) =>
                    api.updateLanguage(i, {
                      percent: Number(e.target.value),
                    })
                  }
                  placeholder="70"
                />
              </Field>
            </div>
            <Field label="Descrição">
              <TextInput
                value={lang.label}
                onChange={(e) =>
                  api.updateLanguage(i, { label: e.target.value })
                }
                placeholder="Ex.: Intermediário"
              />
            </Field>
          </div>
        </RepeatableCard>
      ))}
    </RepeatableList>
  );
}
