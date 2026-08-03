"use client";

import type { ReactNode } from "react";

/**
 * Shell for repeatable sections (experiences, education, languages, skills).
 * Renders a heading, an "add" button, and a list of editable cards.
 */
export function RepeatableList({
  title,
  addLabel,
  onAdd,
  children,
}: {
  title: string;
  addLabel: string;
  onAdd: () => void;
  children: ReactNode;
}) {
  return (
    <section className="rounded-lg border border-gray-200 bg-gray-50/60 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">
          {title}
        </h2>
        <button
          type="button"
          onClick={onAdd}
          className="rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-white transition hover:bg-accent-light"
        >
          {addLabel}
        </button>
      </div>
      {children}
    </section>
  );
}

/** A single repeatable item card with a remove affordance. */
export function RepeatableCard({
  onRemove,
  removeLabel,
  children,
}: {
  onRemove: () => void;
  removeLabel?: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-3 rounded-md border border-gray-200 bg-white p-3 shadow-sm last:mb-0">
      <div className="mb-2 flex justify-end">
        <button
          type="button"
          onClick={onRemove}
          className="text-xs font-medium text-red-600 transition hover:text-red-700"
        >
          {removeLabel ?? "Remover"}
        </button>
      </div>
      {children}
    </div>
  );
}

/** Sub-list of bullet points inside an entry, with add/remove per bullet. */
export function BulletEditor({
  bullets,
  onChange,
}: {
  bullets: string[];
  onChange: (next: string[]) => void;
}) {
  const update = (i: number, value: string) =>
    onChange(bullets.map((b, idx) => (idx === i ? value : b)));
  const remove = (i: number) => onChange(bullets.filter((_, idx) => idx !== i));
  const add = () => onChange([...bullets, ""]);

  return (
    <div className="mt-2">
      <span className="mb-1 block text-xs font-medium text-gray-600">
        Tópicos
      </span>
      <div className="space-y-2">
        {bullets.map((b, i) => (
          <div key={i} className="flex items-start gap-2">
            <span className="mt-2 text-gray-400">•</span>
            <textarea
              value={b}
              onChange={(e) => update(i, e.target.value)}
              rows={2}
              className="flex-1 resize-y rounded-md border border-gray-300 bg-white px-2 py-1.5 text-sm text-gray-900 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
            />
            <button
              type="button"
              onClick={() => remove(i)}
              className="mt-1 text-xs font-medium text-red-600 hover:text-red-700"
              aria-label="Remover tópico"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={add}
        className="mt-2 text-xs font-medium text-accent hover:underline"
      >
        + Adicionar tópico
      </button>
    </div>
  );
}
