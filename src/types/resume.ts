/**
 * The résumé data model. Every field is a plain string so the model stays
 * simple and the user controls exact formatting (dates, levels, etc.).
 *
 * `percent` (0–100) drives the language proficiency bar fill width.
 *
 * Prototype-derived; trimmed to the decision-rich parts (see docs/SPEC.md).
 */
export interface Experience {
  dateRange: string;
  title: string;
  subtitle: string;
  bullets: string[];
}

export interface Education {
  date: string;
  degree: string;
  institution: string;
  bullets: string[];
}

export interface Language {
  /** e.g. "Espanhol" */
  name: string;
  /** CEFR-style code, e.g. "B2" */
  level: string;
  /** Plain-word level, e.g. "Intermediário" */
  label: string;
  /** 0–100 — drives the green/gray proficiency bar */
  percent: number;
}

export interface ResumeData {
  // Header
  name: string;
  title?: string;
  address?: string;
  phone?: string;
  email?: string;

  // Resumo Profissional
  summary: string;

  // Histórico Profissional
  experiences: Experience[];

  // Formação
  education: Education[];

  // Habilidades e Orientações
  skills: string[];

  // Idiomas
  languages: Language[];
}

/** Empty starter — every field blank; used as a reset baseline. */
export const emptyResume: ResumeData = {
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
};

/**
 * Seed data shown on first load so the finished design is visible immediately
 * (the user only overwrites the fields). Fictional person — not real data.
 */
export const seedResume: ResumeData = {
  name: "MARINA ALVES CARDOSO",
  title: "Desenvolvedora Front-end",
  address: "Recife, PE",
  phone: "+55 81 99999-9999",
  email: "marina.cardoso@email.com",
  summary:
    "Desenvolvedora front-end com 5 anos de experiência na construção de aplicações web com React e TypeScript. Foco em performance, acessibilidade e design systems, entregando interfaces robustas e experiências consistentes em produtos de alta escala.",
  experiences: [
    {
      dateRange: "01/2023 - atual",
      title: "Desenvolvedora Front-end Sênior",
      subtitle: "Tech Nova - Recife, Pernambuco",
      bullets: [
        "Liderança técnica do design system usado por mais de 40 produtos internos.",
        "Redução de 35% no tempo de carregamento das páginas após auditoria de performance.",
        "Mentoria de 4 desenvolvedores júnior em práticas de código e revisão.",
      ],
    },
    {
      dateRange: "06/2020 - 12/2022",
      title: "Desenvolvedora Front-end Pleno",
      subtitle: "Digital Lab - Olinda, Pernambuco",
      bullets: [
        "Desenvolvimento de aplicações em React e Next.js para clientes do varejo.",
        "Implementação de testes automatizados elevando a cobertura para 80%.",
      ],
    },
  ],
  education: [
    {
      date: "12/2019",
      degree: "Bacharelado em Ciência da Computação",
      institution: "Universidade Federal de Pernambuco - Recife, Pernambuco",
      bullets: [
        "Ênfase em engenharia de software e interfaces humano-computador.",
      ],
    },
  ],
  skills: [
    "React e Next.js",
    "TypeScript",
    "Acessibilidade (a11y)",
    "Design Systems",
    "Testes automatizados",
    "Performance web",
    "Tailwind CSS",
    "Node.js",
  ],
  languages: [
    {
      name: "Inglês",
      level: "C1",
      label: "Avançado",
      percent: 90,
    },
    {
      name: "Espanhol",
      level: "B2",
      label: "Intermediário",
      percent: 70,
    },
  ],
};
