"use client";

import type { ResumeDataApi } from "@/hooks/useResumeData";
import { Field, TextInput } from "./ui/Field";
import { BulletEditor, RepeatableCard, RepeatableList } from "./ui/RepeatableList";

export function ExperienceSection({ api }: { api: ResumeDataApi }) {
  const { data } = api;
  return (
    <RepeatableList
      title="Histórico Profissional"
      addLabel="+ Adicionar experiência"
      onAdd={api.addExperience}
    >
      {data.experiences.map((exp, i) => (
        <RepeatableCard
          key={i}
          onRemove={() => api.removeExperience(i)}
          removeLabel="Remover experiência"
        >
          <div className="space-y-3">
            <Field label="Período">
              <TextInput
                value={exp.dateRange}
                onChange={(e) =>
                  api.updateExperience(i, { dateRange: e.target.value })
                }
                placeholder="MM/AAAA - MM/AAAA"
              />
            </Field>
            <Field label="Cargo">
              <TextInput
                value={exp.title}
                onChange={(e) =>
                  api.updateExperience(i, { title: e.target.value })
                }
                placeholder="Ex.: Professor alfabetizador"
              />
            </Field>
            <Field label="Empresa / Instituição e local">
              <TextInput
                value={exp.subtitle}
                onChange={(e) =>
                  api.updateExperience(i, { subtitle: e.target.value })
                }
                placeholder="Empresa - Cidade, Estado"
              />
            </Field>
            <BulletEditor
              bullets={exp.bullets}
              onChange={(b) => api.setExperienceBullets(i, b)}
            />
          </div>
        </RepeatableCard>
      ))}
    </RepeatableList>
  );
}
