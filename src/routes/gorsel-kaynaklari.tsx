import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/page-hero";
import credits from "@/lib/photo-credits.json";

export const Route = createFileRoute("/gorsel-kaynaklari")({
  head: () => ({
    meta: [
      { title: "Görsel Kaynakları — İstanbul'u Keşfet" },
      { name: "description", content: "Sitede kullanılan fotoğrafların sahipleri ve lisansları." },
      { property: "og:title", content: "Görsel Kaynakları — İstanbul'u Keşfet" },
      { property: "og:description", content: "Sitede kullanılan fotoğrafların sahipleri ve lisansları." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Kaynaklar,
});

function Kaynaklar() {
  return (
    <>
      <PageHero eyebrow="Görsel Kaynakları" title="Fotoğraflar kimin?">
        Sitedeki fotoğraflar Wikimedia Commons'tan alınmıştır ve aşağıdaki lisanslarla kullanılmaktadır.
      </PageHero>
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 md:py-20">
        <ul className="divide-y divide-border rounded-3xl border border-border bg-card">
          {Object.values(credits).map((c) => (
            <li key={c.url} className="p-5">
              <a href={c.url} target="_blank" rel="noreferrer" className="break-words font-medium text-primary hover:underline">
                {c.title}
              </a>
              <p className="mt-1 text-sm text-muted-foreground">
                {c.artist} · {c.license}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">
          Sultanahmet köftesi görseli bu site için özel olarak hazırlanmış bir temsili görseldir.
        </p>
      </section>
    </>
  );
}
