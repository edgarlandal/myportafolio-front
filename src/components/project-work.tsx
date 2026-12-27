import type { Project } from "@/data/projects";
import type { Locale } from "@/i18n/locales";
import { ProjectArtwork } from "./project-artwork";

type ProjectWorkProps = {
  project: Project;
  locale: Locale;
};

export function ProjectWork({ project, locale }: ProjectWorkProps) {
  return (
    <li className="group flex flex-col gap-6 lg:w-122 lg:gap-4 lg:shrink-0 lg:first:w-148">
      <div className="flex items-center lg:h-[clamp(20rem,42svh,28rem)]">
        <div className="frame aspect-4/3 w-full border-[14px] border-ink bg-paper p-4 shadow-frame sm:p-6 lg:aspect-auto lg:p-4 lg:group-first:p-6 lg:h-[82%] lg:group-first:h-full">
          <ProjectArtwork artwork={project.artwork} locale={locale} />
        </div>
      </div>
      <article className="max-w-md bg-paper px-5 py-4 shadow-label">
        <h3 className="text-2xl font-bold">{project.title[locale]}</h3>
        <p className="mt-1 text-lg leading-snug">{project.summary[locale]}</p>
        <p className="mt-2 text-ink-soft">
          {project.origin[locale]}, {project.period}
          {project.stack.length > 0 && <span className="block">{project.stack.join(", ")}</span>}
        </p>
        {project.links.length > 0 && (
          <ul className="mt-1 flex flex-wrap gap-x-6">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-block py-1 font-semibold text-accent underline hover:text-ink"
                >
                  {link.label[locale]}
                  <span className="sr-only">: {project.title[locale]}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </article>
    </li>
  );
}
