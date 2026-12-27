import type { Project } from "@/data/projects";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";
import { GalleryWall } from "./gallery-wall";
import { ProjectWork } from "./project-work";

type GalleryProps = {
  name: string;
  role: string;
  projects: Project[];
  locale: Locale;
  dictionary: Dictionary;
};

export function Gallery({ name, role, projects, locale, dictionary }: GalleryProps) {
  return (
    <GalleryWall
      label={dictionary.projects}
      previousLabel={dictionary.previousProjects}
      nextLabel={dictionary.nextProjects}
    >
      <div id="inicio" className="shrink-0 scroll-mt-28 lg:w-108 lg:pt-5">
        <h1 className="text-[clamp(3.5rem,17vw,6rem)] leading-[0.95] font-bold tracking-[-0.04em] wrap-break-word">
          {name}
        </h1>
        <p className="mt-6 text-[1.75rem] lg:text-[2rem]">{role}</p>
        <a
          href="#proyectos"
          className="mt-8 inline-block rounded-[3px] bg-accent px-7 py-4 text-xl font-semibold text-paper transition-colors hover:bg-accent-deep"
        >
          {dictionary.walkTheRoom}
        </a>
      </div>
      <section id="proyectos" aria-labelledby="titulo-proyectos" className="scroll-mt-6 lg:shrink-0">
        <h2 id="titulo-proyectos" className="mb-6 text-4xl font-bold tracking-tight lg:sr-only">
          {dictionary.projects}
        </h2>
        {projects.length > 0 ? (
          <ul className="flex flex-col gap-16 lg:flex-row lg:gap-20">
            {projects.map((project) => (
              <ProjectWork key={project.id} project={project} locale={locale} />
            ))}
          </ul>
        ) : (
          <p className="max-w-md bg-paper p-6 text-xl shadow-label">{dictionary.noProjects}</p>
        )}
      </section>
    </GalleryWall>
  );
}
