import { createFileRoute } from "@tanstack/react-router";

import { InfoCardView } from "@/components/info-card";
import { PageHero } from "@/components/page-hero";
import { districts } from "@/lib/content";

export const Route = createFileRoute("/ilceler")({
  head: () => ({
    meta: [
      { title: "Her ilçe ayrı bir şehir — İstanbul'u Keşfet" },
      { name: "description", content: "İstanbul 39 ilçeden oluşur. Tarihi Yarımada'dan Adalar'a, en çok merak edilen sekiz ilçeyi ve öne çıkan duraklarını keşfet." },
      { property: "og:title", content: "Her ilçe ayrı bir şehir — İstanbul'u Keşfet" },
      { property: "og:description", content: "İstanbul 39 ilçeden oluşur. Tarihi Yarımada'dan Adalar'a, en çok merak edilen sekiz ilçeyi ve öne çıkan duraklarını keşfet." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Ilceler,
});

function Ilceler() {
  return (
    <>
      <PageHero eyebrow="İstanbul'un İlçeleri" title="Her ilçe ayrı bir şehir">
        İstanbul 39 ilçeden oluşur. Tarihi Yarımada'dan Adalar'a, en çok merak edilen sekiz ilçeyi ve öne çıkan duraklarını keşfet.
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {districts.map((item) => (
            <div key={item.id} id={item.id} className="scroll-mt-24">
              <InfoCardView item={item} chips />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
