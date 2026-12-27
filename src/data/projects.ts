import type { Localized } from "@/i18n/locales";

export type Artwork =
  | { kind: "image"; src: string; alt: Localized }
  | { kind: "diagram"; steps: Localized[] }
  | { kind: "code"; code: string };

export type Project = {
  id: string;
  title: Localized;
  summary: Localized;
  company: string;
  period: string;
  stack: string[];
  links: { label: Localized; href: string }[];
  artwork: Artwork;
};

const projects: Project[] = [
  {
    id: "panel-automatizacion",
    title: { es: "Panel de automatización", en: "Automation dashboard" },
    summary: {
      es: "Interfaz interna para herramientas y CLI de automatización. La ejecución pasó de 60 segundos a menos de 3.",
      en: "Internal UI for automation tools and CLIs. Execution time went from 60 seconds to under 3.",
    },
    company: "Samsung Electronics",
    period: "2023 – 2026",
    stack: [],
    links: [],
    artwork: {
      kind: "diagram",
      steps: [
        { es: "Panel interno", en: "Internal dashboard" },
        { es: "Herramientas y CLI", en: "Tools and CLIs" },
        { es: "De 60 s a menos de 3 s", en: "From 60 s to under 3 s" },
      ],
    },
  },
  {
    id: "smart-tv-cliente-servidor",
    title: { es: "Cliente-servidor para Smart TV", en: "Client-server for Smart TV" },
    summary: {
      es: "Aplicaciones escalables con API definidas y componentes multihilo comunicados por IPC.",
      en: "Scalable applications with defined APIs and multi-threaded components communicating over IPC.",
    },
    company: "Samsung Electronics",
    period: "2023 – 2026",
    stack: ["C++"],
    links: [],
    artwork: {
      kind: "diagram",
      steps: [
        { es: "Cliente", en: "Client" },
        { es: "API definida", en: "Defined API" },
        { es: "Servicios multihilo", en: "Multi-threaded services" },
      ],
    },
  },
  {
    id: "aplicaciones-internas-seguros",
    title: { es: "Aplicaciones internas de seguros", en: "Internal insurance applications" },
    summary: {
      es: "Aplicaciones web de negocio adoptadas en toda la empresa, en unos 10 departamentos.",
      en: "Business web applications adopted company-wide, across approximately 10 departments.",
    },
    company: "Seguros de las Californias",
    period: "2023 – 2024",
    stack: ["React", "Next.js", "Django REST Framework", "PostgreSQL"],
    links: [],
    artwork: {
      kind: "diagram",
      steps: [
        { es: "React y Next.js", en: "React and Next.js" },
        { es: "Django REST Framework", en: "Django REST Framework" },
        { es: "PostgreSQL", en: "PostgreSQL" },
      ],
    },
  },
];

// The page only knows this function, so the API can replace this list without touching the UI.
export async function getProjects(): Promise<Project[]> {
  return projects;
}
