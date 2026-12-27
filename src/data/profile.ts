import type { Localized } from "@/i18n/locales";

export type Experience = {
  role: Localized;
  company: string;
  period: Localized;
  highlights: Localized[];
};

export type SkillGroup = {
  name: Localized;
  items: string[];
};

export type Education = {
  title: Localized;
  school: Localized;
  period: string;
};

type Profile = {
  name: string;
  role: string;
  email: string;
  links: { label: string; href: string }[];
  /** Path to the PDF in public/. The download link stays hidden while it is missing. */
  cv?: Localized;
  bio: Localized;
  experience: Experience[];
  skills: SkillGroup[];
  education: Education[];
};

export const profile: Profile = {
  name: "Edgar Miguel Landa Luna",
  role: "Full-Stack Software Engineer",
  email: "mlanda@uabc.edu.mx",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/edgar-miguel-landa-luna-4aa999254" },
    { label: "GitHub", href: "https://github.com/edgarlandal" },
    { label: "GitLab", href: "https://gitlab.com/mlanda2" },
  ],
  bio: {
    es: "Construyo aplicaciones web escalables, sistemas de alto rendimiento en C++ y plataformas de automatización. Trabajo en frontend, backend, nube y programación de sistemas, con atención al rendimiento y al impacto en el negocio.",
    en: "I build scalable web applications, high-performance C++ systems and automation platforms. I work across frontend, backend, cloud and systems programming, with a focus on performance and business impact.",
  },
  experience: [
    {
      role: { es: "Desarrollador Backend", en: "Backend Developer" },
      company: "Certus",
      period: { es: "Nov 2026 – actualidad", en: "Nov 2026 – Present" },
      highlights: [
        {
          es: "Desarrollo y mantengo sistemas de recursos humanos para unos 250 a 300 empleados: asistencia y vacaciones.",
          en: "Build and maintain HR systems for approximately 250–300 employees, covering attendance and vacations.",
        },
        {
          es: "Modernizo un sistema interno heredado migrando sus servicios de Express.js a FastAPI.",
          en: "Modernize a legacy internal system by migrating its backend services from Express.js to FastAPI.",
        },
        {
          es: "Desarrollo el backend de sistemas de inventario y API REST con Python, FastAPI y SQLAlchemy.",
          en: "Develop the backend of inventory systems and REST APIs with Python, FastAPI and SQLAlchemy.",
        },
      ],
    },
    {
      role: { es: "Desarrollador Full-Stack", en: "Full-Stack Developer" },
      company: "Freelance",
      period: { es: "Abr 2026 – nov 2026", en: "Apr 2026 – Nov 2026" },
      highlights: [
        {
          es: "Entregué 2 aplicaciones a la medida para 2 clientes, desde los requisitos hasta el despliegue, con React, Next.js, FastAPI y PostgreSQL.",
          en: "Delivered 2 custom applications for 2 clients, from requirements to deployment, with React, Next.js, FastAPI and PostgreSQL.",
        },
        {
          es: "Construí un CRM para una consultora de TI: contactos, citas, seguimiento de clientes y requisitos de proyectos.",
          en: "Built a CRM for an IT consulting company: contacts, appointments, client progress and project requirements.",
        },
        {
          es: "Desarrollé un sistema de administración para una escuela de tiro con arco: alumnos, tipos de arco y cursos.",
          en: "Developed an administration system for an archery school: students, bow types and courses.",
        },
        {
          es: "Desplegué las aplicaciones en AWS y Vercel con Docker Compose y CI/CD.",
          en: "Deployed the applications on AWS and Vercel with Docker Compose and CI/CD.",
        },
      ],
    },
    {
      role: { es: "Software Engineer", en: "Software Engineer" },
      company: "Samsung Electronics",
      period: { es: "Nov 2023 – mar 2026", en: "Nov 2023 – Mar 2026" },
      highlights: [
        {
          es: "Reduje el uso de memoria de 350 MB a 150 MB y el de CPU de 60% a 20%.",
          en: "Reduced memory usage from 350 MB to 150 MB and CPU utilization from 60% to 20%.",
        },
        {
          es: "Construí canalizaciones de datos que convierten archivos CSV en escenarios de prueba y eliminan su preparación manual.",
          en: "Built data pipelines that turn CSV datasets into test scenarios, eliminating manual preparation.",
        },
        {
          es: "Integré las API de hardware de NVIDIA y AMD en una sola interfaz de configuración.",
          en: "Integrated NVIDIA and AMD hardware APIs into a single configuration interface.",
        },
        {
          es: "Asumí el liderazgo técnico en fases críticas: decisiones de arquitectura, prioridades e investigación.",
          en: "Stepped into technical leadership in critical phases: architecture decisions, priorities and research.",
        },
      ],
    },
    {
      role: { es: "Desarrollador Full-Stack", en: "Full-Stack Developer" },
      company: "Seguros de las Californias",
      period: { es: "Ago 2023 – mar 2024", en: "Aug 2023 – Mar 2024" },
      highlights: [
        {
          es: "Migré procesos en hojas de cálculo a bases de datos PostgreSQL centralizadas.",
          en: "Migrated spreadsheet-based workflows into centralized PostgreSQL databases.",
        },
        {
          es: "Automaticé la importación masiva de más de 1,000 registros operativos.",
          en: "Automated bulk imports of more than 1,000 operational records.",
        },
        {
          es: "Optimicé el procesamiento en backend y reduje cerca de 50% el tiempo de renderizado en frontend.",
          en: "Optimized backend processing, cutting frontend rendering time by approximately 50%.",
        },
      ],
    },
    {
      role: { es: "Software Engineer, prácticas", en: "Software Engineer Intern" },
      company: "McCain Traffic Supply",
      period: { es: "Feb 2023 – jun 2023", en: "Feb 2023 – Jun 2023" },
      highlights: [
        {
          es: "Desarrollé módulos de comunicación en C para exponer funciones de dispositivos en la red.",
          en: "Developed communication modules in C to expose device functionality over the network.",
        },
        {
          es: "Automaticé la validación de software con scripts de Python.",
          en: "Automated software validation with Python scripts.",
        },
      ],
    },
  ],
  skills: [
    { name: { es: "Frontend", en: "Frontend" }, items: ["React", "Next.js", "JavaScript"] },
    {
      name: { es: "Backend y sistemas", en: "Backend and systems" },
      items: ["Python", "Django", "Django REST Framework", "Flask", "C++"],
    },
    { name: { es: "Bases de datos", en: "Databases" }, items: ["PostgreSQL", "MySQL", "MongoDB"] },
    { name: { es: "DevOps", en: "DevOps" }, items: ["Git", "CI/CD", "Linux"] },
  ],
  education: [
    {
      title: { es: "Ingeniería en Computación", en: "B.S. in Computer Engineering" },
      school: {
        es: "Universidad Autónoma de Baja California",
        en: "Autonomous University of Baja California (UABC)",
      },
      period: "2018 – 2023",
    },
    {
      title: { es: "Certificado Full-Stack Web", en: "Full-Stack Web Certificate" },
      school: {
        es: "San Diego Global Knowledge University",
        en: "San Diego Global Knowledge University",
      },
      period: "2023",
    },
    {
      title: { es: "Técnico en Programación", en: "Technical Programmer" },
      school: {
        es: "Colegio de Estudios Científicos y Tecnológicos de Baja California",
        en: "College of Scientific and Technological Studies of Baja California (CECyTE)",
      },
      period: "2015 – 2018",
    },
  ],
};
