import type { Localized } from "@/i18n/locales";

export type Artwork =
  | { kind: "image"; src: string; alt: Localized }
  | { kind: "diagram"; steps: Localized[] }
  | { kind: "code"; code: string };

export type Project = {
  id: string;
  title: Localized;
  summary: Localized;
  origin: Localized;
  period: string;
  stack: string[];
  links: { label: Localized; href: string }[];
  artwork: Artwork;
};

const projects: Project[] = [
  {
    id: "jireh-crm",
    title: { es: "Jireh CRM", en: "Jireh CRM" },
    summary: {
      es: "CRM para una consultora de software y redes: clientes, citas, servicios y tickets. En desarrollo: presupuestos y facturas.",
      en: "CRM for a software and networking consultancy: clients, appointments, services and tickets. In development: quotes and invoices.",
    },
    origin: { es: "Freelance", en: "Freelance" },
    period: "2026",
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Redis"],
    links: [
      { label: { es: "Código backend", en: "Backend code" }, href: "https://github.com/edgarlandal/JirehCRMApi" },
    ],
    artwork: {
      kind: "diagram",
      steps: [
        { es: "Cliente", en: "Client" },
        { es: "Cita", en: "Appointment" },
        { es: "Ticket de servicio", en: "Service ticket" },
      ],
    },
  },
  {
    id: "job-list",
    title: { es: "Job List", en: "Job List" },
    summary: {
      es: "Da seguimiento a postulaciones con estatus, notas y fechas. En desarrollo: agenda de entrevistas y reporte semanal.",
      en: "Tracks job applications with statuses, notes and dates. In development: interview scheduling and weekly reports.",
    },
    origin: { es: "Proyecto personal", en: "Personal project" },
    period: "2026",
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Redis"],
    links: [
      { label: { es: "Código frontend", en: "Frontend code" }, href: "https://github.com/edgarlandal/JobList-Frontend" },
      { label: { es: "Código backend", en: "Backend code" }, href: "https://github.com/edgarlandal/JobListApi" },
    ],
    artwork: {
      kind: "diagram",
      steps: [
        { es: "Postulación", en: "Application" },
        { es: "Entrevista", en: "Interview" },
        { es: "Oferta", en: "Offer" },
      ],
    },
  },
  {
    id: "my-wallet",
    title: { es: "My Wallet", en: "My Wallet" },
    summary: {
      es: "Controla cuentas, rendimientos, tarjetas y deudas, con fechas de corte y pago. En desarrollo: avisos por correo.",
      en: "Tracks accounts, yields, cards and debts, with statement and due dates. In development: email alerts.",
    },
    origin: { es: "Proyecto personal", en: "Personal project" },
    period: "2026",
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL"],
    links: [
      { label: { es: "Código frontend", en: "Frontend code" }, href: "https://github.com/edgarlandal/MyWalletsFE" },
      { label: { es: "Código backend", en: "Backend code" }, href: "https://github.com/edgarlandal/MyWalletsBE" },
    ],
    artwork: {
      kind: "diagram",
      steps: [
        { es: "Cuentas y tarjetas", en: "Accounts and cards" },
        { es: "Fechas de corte y pago", en: "Statement and due dates" },
        { es: "Deuda pagada", en: "Debt paid" },
      ],
    },
  },
  {
    id: "panel-automatizacion",
    title: { es: "Panel de automatización", en: "Automation dashboard" },
    summary: {
      es: "Interfaz interna para herramientas y CLI de automatización. La ejecución pasó de 60 segundos a menos de 3.",
      en: "Internal UI for automation tools and CLIs. Execution time went from 60 seconds to under 3.",
    },
    origin: { es: "Samsung Electronics", en: "Samsung Electronics" },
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
    origin: { es: "Samsung Electronics", en: "Samsung Electronics" },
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
    origin: { es: "Seguros de las Californias", en: "Seguros de las Californias" },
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
