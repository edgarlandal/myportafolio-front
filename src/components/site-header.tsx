import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";

const alternateLanguage = {
  es: { locale: "en", label: "English" },
  en: { locale: "es", label: "Español" },
} as const;

type SiteHeaderProps = {
  name: string;
  locale: Locale;
  dictionary: Dictionary;
};

export function SiteHeader({ name, locale, dictionary }: SiteHeaderProps) {
  const alternate = alternateLanguage[locale];

  return (
    <header className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 sm:gap-x-8 pt-4 text-lg font-semibold sm:px-16 lg:h-21 lg:pt-0">
      <a
        href="#contenido"
        className="sr-only bg-ink px-4 py-3 text-paper focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10"
      >
        {dictionary.skipToContent}
      </a>
      <a href="#inicio" className="mr-auto py-2 text-base font-bold sm:text-[1.375rem]">
        {name}
      </a>
      <nav
        aria-label={dictionary.mainNavigation}
        className="order-last flex basis-full gap-6 sm:gap-8 lg:order-none lg:basis-auto"
      >
        <a className="py-2 hover:underline" href="#proyectos">{dictionary.projects}</a>
        <a className="py-2 hover:underline" href="#sobre-mi">{dictionary.about}</a>
        <a className="py-2 hover:underline" href="#contacto">{dictionary.contact}</a>
      </nav>
      <Link
        href={`/${alternate.locale}`}
        hrefLang={alternate.locale}
        lang={alternate.locale}
        className="rounded-[3px] bg-ink px-4 py-2 text-paper transition-colors hover:bg-accent"
      >
        {alternate.label}
      </Link>
    </header>
  );
}
