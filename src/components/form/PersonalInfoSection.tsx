"use client";

import type { ResumeData } from "@/types/resume";
import { Field, TextArea, TextInput } from "./ui/Field";

export function PersonalInfoSection({
  data,
  onChange,
}: {
  data: ResumeData;
  onChange: (patch: Partial<ResumeData>) => void;
}) {
  return (
    <section className="rounded-lg border border-gray-200 bg-gray-50/60 p-4">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
        Dados Pessoais
      </h2>
      <div className="space-y-3">
        <Field label="Nome completo">
          <TextInput
            value={data.name}
            onChange={(e) => onChange({ name: e.target.value })}
            placeholder="Seu nome"
          />
        </Field>
        <Field label="Título profissional (opcional)">
          <TextInput
            value={data.title ?? ""}
            onChange={(e) => onChange({ title: e.target.value })}
            placeholder="Ex.: Pedagoga"
          />
        </Field>
        <Field label="Endereço">
          <TextInput
            value={data.address ?? ""}
            onChange={(e) => onChange({ address: e.target.value })}
            placeholder="Cidade, Estado"
          />
        </Field>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label="Telefone">
            <TextInput
              value={data.phone ?? ""}
              onChange={(e) => onChange({ phone: e.target.value })}
              placeholder="+55 84 99999-9999"
            />
          </Field>
          <Field label="E-mail">
            <TextInput
              type="email"
              value={data.email ?? ""}
              onChange={(e) => onChange({ email: e.target.value })}
              placeholder="voce@email.com"
            />
          </Field>
        </div>
      </div>
    </section>
  );
}

export function SummarySection({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <section className="rounded-lg border border-gray-200 bg-gray-50/60 p-4">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
        Resumo Profissional
      </h2>
      <Field label="Resumo">
        <TextArea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          placeholder="Uma breve descrição da sua trajetória profissional..."
        />
      </Field>
    </section>
  );
}
