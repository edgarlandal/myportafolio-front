import type { Locale } from "./locales";

const es = {
  skipToContent: "Saltar al contenido",
  mainNavigation: "Navegación principal",
  projects: "Proyectos",
  about: "Sobre mí",
  contact: "Contacto",
  walkTheRoom: "Recorrer la sala",
  previousProjects: "Ver proyectos anteriores",
  nextProjects: "Ver proyectos siguientes",
  noProjects: "Los proyectos se están preparando. Mientras tanto, puedes escribirme.",
  experience: "Experiencia",
  skills: "Tecnologías",
  education: "Formación",
  contactHeading: "¿Hablamos?",
  contactText: "Escríbeme si buscas a alguien para tu equipo.",
  downloadCv: "Descargar CV",
};

export type Dictionary = typeof es;

const en: Dictionary = {
  skipToContent: "Skip to content",
  mainNavigation: "Main navigation",
  projects: "Projects",
  about: "About me",
  contact: "Contact",
  walkTheRoom: "Walk the room",
  previousProjects: "See previous projects",
  nextProjects: "See next projects",
  noProjects: "Projects are being prepared. In the meantime, you can write to me.",
  experience: "Experience",
  skills: "Technologies",
  education: "Education",
  contactHeading: "Shall we talk?",
  contactText: "Write to me if you are hiring for your team.",
  downloadCv: "Download CV",
};

export const dictionaries: Record<Locale, Dictionary> = { es, en };
