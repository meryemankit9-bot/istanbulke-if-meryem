import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section className="bg-sea text-navy-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-turquoise">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold text-balance md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-foreground/80">{children}</p>
      </div>
    </section>
  );
}
