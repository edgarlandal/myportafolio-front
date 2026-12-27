import Image from "next/image";
import { Fragment } from "react";
import type { Artwork } from "@/data/projects";
import type { Locale } from "@/i18n/locales";

type ProjectArtworkProps = {
  artwork: Artwork;
  locale: Locale;
};

export function ProjectArtwork({ artwork, locale }: ProjectArtworkProps) {
  switch (artwork.kind) {
    case "image":
      return (
        <div className="relative h-full">
          <Image
            src={artwork.src}
            alt={artwork.alt[locale]}
            fill
            sizes="(width >= 64rem) 32rem, 90vw"
            className="object-cover object-left-top"
          />
        </div>
      );
    case "diagram":
      return (
        <ol className="flex h-full flex-col items-center justify-center bg-room p-2 text-base sm:p-4 sm:text-lg font-semibold">
          {artwork.steps.map((step, index) => (
            <Fragment key={step.es}>
              {index > 0 && (
                <li aria-hidden="true">
                  <svg viewBox="0 0 24 40" className="h-6 fill-none stroke-accent stroke-3">
                    <path d="M12 2v34M4 28l8 8 8-8" />
                  </svg>
                </li>
              )}
              <li className="w-full max-w-72 border-2 border-ink bg-paper px-4 py-1 text-center sm:py-2">
                {step[locale]}
              </li>
            </Fragment>
          ))}
        </ol>
      );
    case "code":
      return (
        <pre className="flex h-full items-center overflow-auto bg-ink p-4 font-mono text-sm text-room [scrollbar-width:thin]">
          <code>{artwork.code}</code>
        </pre>
      );
  }
}
