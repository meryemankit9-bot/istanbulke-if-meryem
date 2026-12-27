import { createFileRoute } from "@tanstack/react-router";

import { InfoCardView } from "@/components/info-card";
import { PageHero } from "@/components/page-hero";
import { landmarks } from "@/lib/content";

export const Route = createFileRoute("/tarihi-istanbul")({
  head: () => ({
    meta: [
      { title: "Bin beş yüz yılın izinde — İstanbul'u Keşfet" },
      { name: "description", content: "Ayasofya, Galata Kulesi, Kız Kulesi, Topkapı Sarayı ve Yerebatan Sarnıcı: İstanbul'un en ünlü beş tarihi yapısını yakından tanı." },
      { property: "og:title", content: "Bin beş yüz yılın izinde — İstanbul'u Keşfet" },
      { property: "og:description", content: "Ayasofya, Galata Kulesi, Kız Kulesi, Topkapı Sarayı ve Yerebatan Sarnıcı: İstanbul'un en ünlü beş tarihi yapısını yakından tanı." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TarihiIstanbul,
});

function TarihiIstanbul() {
  return (
    <>
      <PageHero eyebrow="Tarihi İstanbul" title="Bin beş yüz yılın izinde">
        Ayasofya, Galata Kulesi, Kız Kulesi, Topkapı Sarayı ve Yerebatan Sarnıcı: İstanbul'un en ünlü beş tarihi yapısını yakından tanı.
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {landmarks.map((item) => (
            <div key={item.id} id={item.id} className="scroll-mt-24">
              <InfoCardView item={item}  />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
