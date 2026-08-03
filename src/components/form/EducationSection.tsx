"use client";

import type { ResumeDataApi } from "@/hooks/useResumeData";
import { Field, TextInput } from "./ui/Field";
import { BulletEditor, RepeatableCard, RepeatableList } from "./ui/RepeatableList";

export function EducationSection({ api }: { api: ResumeDataApi }) {
  const { data } = api;
  return (
    <RepeatableList
      title="Formação"
      addLabel="+ Adicionar formação"
      onAdd={api.addEducation}
    >
      {data.education.map((edu, i) => (
        <RepeatableCard
          key={i}
          onRemove={() => api.removeEducation(i)}
          removeLabel="Remover formação"
        >
          <div className="space-y-3">
            <Field label="Data de conclusão">
              <TextInput
                value={edu.date}
                onChange={(e) =>
                  api.updateEducation(i, { date: e.target.value })
                }
                placeholder="MM/AAAA"
              />
            </Field>
            <Field label="Curso / Grau">
              <TextInput
                value={edu.degree}
                onChange={(e) =>
                  api.updateEducation(i, { degree: e.target.value })
                }
                placeholder="Ex.: Licenciatura em Pedagogia"
              />
            </Field>
            <Field label="Instituição e local">
              <TextInput
                value={edu.institution}
                onChange={(e) =>
                  api.updateEducation(i, { institution: e.target.value })
                }
                placeholder="Instituição - Cidade, Estado"
              />
            </Field>
            <BulletEditor
              bullets={edu.bullets}
              onChange={(b) => api.setEducationBullets(i, b)}
            />
          </div>
        </RepeatableCard>
      ))}
    </RepeatableList>
  );
}
