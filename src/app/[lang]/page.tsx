import { notFound } from "next/navigation";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Gallery } from "@/components/gallery";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/data/profile";
import { getProjects } from "@/data/projects";
import { dictionaries } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/locales";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dictionary = dictionaries[lang];
  const projects = await getProjects();

  return (
    <>
      <SiteHeader name={profile.name} locale={lang} dictionary={dictionary} />
      <main id="contenido">
        <Gallery
          name={profile.name}
          role={profile.role}
          projects={projects}
          locale={lang}
          dictionary={dictionary}
        />
        <About
          bio={profile.bio[lang]}
          experience={profile.experience}
          skills={profile.skills}
          education={profile.education}
          locale={lang}
          dictionary={dictionary}
        />
      </main>
      <Contact
        email={profile.email}
        links={profile.links}
        cvHref={profile.cv?.[lang]}
        dictionary={dictionary}
      />
    </>
  );
}
