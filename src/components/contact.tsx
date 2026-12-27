import type { Dictionary } from "@/i18n/dictionaries";

type ContactProps = {
  email: string;
  links: { label: string; href: string }[];
  cvHref?: string;
  dictionary: Dictionary;
};

export function Contact({ email, links, cvHref, dictionary }: ContactProps) {
  return (
    <footer
      id="contacto"
      aria-labelledby="titulo-contacto"
      className="bg-accent px-5 [&_a]:outline-paper py-20 text-paper selection:bg-paper selection:text-accent sm:px-16 lg:py-28"
    >
      <h2 id="titulo-contacto" className="text-5xl font-bold tracking-[-0.03em] lg:text-8xl">
        {dictionary.contactHeading}
      </h2>
      <p className="mt-6 text-2xl">{dictionary.contactText}</p>
      <a
        href={`mailto:${email}`}
        className="mt-10 inline-block max-w-full text-[clamp(1.5rem,6vw,3.5rem)] leading-tight font-bold wrap-anywhere underline decoration-2 hover:decoration-4"
      >
        {email}
      </a>
      <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-xl font-semibold">
        {cvHref && (
          <li>
            <a href={cvHref} download className="inline-block py-2 hover:underline">
              {dictionary.downloadCv}
            </a>
          </li>
        )}
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="inline-block py-2 hover:underline">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
