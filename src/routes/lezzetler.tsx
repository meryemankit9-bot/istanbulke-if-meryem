import { createFileRoute } from "@tanstack/react-router";

import { InfoCardView } from "@/components/info-card";
import { PageHero } from "@/components/page-hero";
import { foods } from "@/lib/content";

export const Route = createFileRoute("/lezzetler")({
  head: () => ({
    meta: [
      { title: "Sokakta başlayan lezzet turu — İstanbul'u Keşfet" },
      { name: "description", content: "Balık ekmek, simit, Kanlıca yoğurdu, Sultanahmet köftesi ve daha fazlası: İstanbul'u tadarak öğren." },
      { property: "og:title", content: "Sokakta başlayan lezzet turu — İstanbul'u Keşfet" },
      { property: "og:description", content: "Balık ekmek, simit, Kanlıca yoğurdu, Sultanahmet köftesi ve daha fazlası: İstanbul'u tadarak öğren." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Lezzetler,
});

function Lezzetler() {
  return (
    <>
      <PageHero eyebrow="İstanbul'un Lezzetleri" title="Sokakta başlayan lezzet turu">
        Balık ekmek, simit, Kanlıca yoğurdu, Sultanahmet köftesi ve daha fazlası: İstanbul'u tadarak öğren.
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {foods.map((item) => (
            <div key={item.id} id={item.id} className="scroll-mt-24">
              <InfoCardView item={item} chips />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
