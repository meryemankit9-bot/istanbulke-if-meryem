import { Check } from "lucide-react";

import type { InfoCard as Info } from "@/lib/content";

export function InfoCardView({ item, chips = false }: { item: Info; chips?: boolean }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-navy/85 px-3 py-1 text-xs font-semibold text-navy-foreground backdrop-blur-sm">
          {item.tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h2 className="text-2xl font-bold text-foreground">{item.name}</h2>
        <p className="mt-2 leading-relaxed text-muted-foreground">{item.summary}</p>
        {chips ? (
          <ul className="mt-5 flex flex-wrap gap-2">
            {item.facts.map((f) => (
              <li key={f} className="rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground">
                {f}
              </li>
            ))}
          </ul>
        ) : (
          <ul className="mt-5 space-y-2 text-sm text-foreground">
            {item.facts.map((f) => (
              <li key={f} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-sunset" aria-hidden />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
