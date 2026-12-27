import type { ReactNode } from "react";
import type { Education, Experience, SkillGroup } from "@/data/profile";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";

type AboutProps = {
  bio: string;
  experience: Experience[];
  skills: SkillGroup[];
  education: Education[];
  locale: Locale;
  dictionary: Dictionary;
};

export function About({ bio, experience, skills, education, locale, dictionary }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="titulo-sobre-mi"
      className="bg-room px-5 py-20 sm:px-16 lg:py-32"
    >
      <h2 id="titulo-sobre-mi" className="text-5xl font-bold tracking-[-0.03em] lg:text-7xl">
        {dictionary.about}
      </h2>
      <p className="mt-8 max-w-[34ch] text-2xl leading-snug text-pretty sm:max-w-[46ch] lg:text-[2rem]">
        {bio}
      </p>
      <div className="mt-20 grid gap-16 lg:grid-cols-[2fr_1fr] lg:gap-24">
        <AboutList title={dictionary.experience}>
          {experience.map((job) => (
            <li
              key={job.company}
              className="grid gap-x-8 gap-y-2 border-b border-floor py-6 sm:grid-cols-[12rem_1fr]"
            >
              <p className="text-lg text-ink-soft">{job.period[locale]}</p>
              <div>
                <h4 className="text-2xl font-bold">{job.role[locale]}</h4>
                <p className="text-lg font-semibold">{job.company}</p>
                <ul className="mt-3 max-w-[60ch] list-disc space-y-2 pl-5 text-lg leading-relaxed marker:text-accent">
                  {job.highlights.map((highlight) => (
                    <li key={highlight.es}>{highlight[locale]}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </AboutList>
        <div className="space-y-16">
          <AboutList title={dictionary.skills}>
            {skills.map((group) => (
              <li key={group.name.es} className="border-b border-floor py-4 text-lg">
                <h4 className="text-xl font-bold">{group.name[locale]}</h4>
                <p className="mt-1 leading-relaxed">{group.items.join(", ")}</p>
              </li>
            ))}
          </AboutList>
          <AboutList title={dictionary.education}>
            {education.map((degree) => (
              <li key={degree.title.es} className="border-b border-floor py-4 text-lg">
                <h4 className="text-xl font-bold">{degree.title[locale]}</h4>
                <p className="mt-1">{degree.school[locale]}</p>
                <p className="text-ink-soft">{degree.period}</p>
              </li>
            ))}
          </AboutList>
        </div>
      </div>
    </section>
  );
}

function AboutList({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-3xl font-bold">{title}</h3>
      <ul className="mt-6 border-t-2 border-ink">{children}</ul>
    </div>
  );
}
