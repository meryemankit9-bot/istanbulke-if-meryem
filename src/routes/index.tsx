import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Landmark, MapPinned, Trophy, UtensilsCrossed } from "lucide-react";

import { Button } from "@/components/ui/button";
import { districts, foods, heroImage, landmarks, quizQuestions } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "İstanbul'u Keşfet — Tarih, İlçeler, Lezzetler ve Bilgi Yarışması" },
      { name: "description", content: "İki kıtanın buluştuğu şehri keşfet: tarihi yapılar, ilçeler, yöresel lezzetler ve eğlenceli bir İstanbul bilgi yarışması." },
      { property: "og:title", content: "İstanbul'u Keşfet — Tarih, İlçeler, Lezzetler ve Bilgi Yarışması" },
      { property: "og:description", content: "İki kıtanın buluştuğu şehri keşfet: tarihi yapılar, ilçeler, yöresel lezzetler ve eğlenceli bir İstanbul bilgi yarışması." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const sections = [
  { to: "/tarihi-istanbul", icon: Landmark, title: "Tarihi İstanbul", text: "Ayasofya'dan Yerebatan'a, 1.500 yıllık miras." },
  { to: "/ilceler", icon: MapPinned, title: "İlçeler", text: "İki yakada sekiz farklı İstanbul." },
  { to: "/lezzetler", icon: UtensilsCrossed, title: "Lezzetler", text: "Balık ekmekten Kanlıca yoğurduna." },
  { to: "/yarisma", icon: Trophy, title: "Bilgi Yarışması", text: "10 soruda İstanbul bilgini ölç." },
] as const;

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden text-navy-foreground">
        <img
          src={heroImage}
          alt="İstanbul Boğazı, Rumeli Hisarı ve Boğaz köprüsü"
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/65 to-navy/25" />
        <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-end px-4 pb-14 pt-28 sm:px-6 md:pb-20">
          <p className="w-fit rounded-full bg-turquoise px-4 py-1.5 text-sm font-semibold text-turquoise-foreground">
            İki kıta, tek şehir
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-extrabold leading-[1.02] text-balance sm:text-6xl md:text-7xl lg:text-8xl">
            İstanbul'u Keşfetmeye Hazır mısın?
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-foreground/85 md:text-xl">
            Tarihi yapıları gez, ilçeleri tanı, sokak lezzetlerini öğren. Sonra bilgi yarışmasında kendini dene.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-13 rounded-full bg-sunset px-8 text-base font-semibold text-sunset-foreground shadow-glow hover:bg-sunset/90">
              <Link to="/tarihi-istanbul">
                Keşfe Başla <ArrowRight className="size-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-13 rounded-full border-navy-foreground/40 bg-navy-foreground/10 px-8 text-base font-semibold text-navy-foreground backdrop-blur-sm hover:bg-navy-foreground/20 hover:text-navy-foreground">
              <Link to="/yarisma">Yarışmaya Katıl</Link>
            </Button>
          </div>
          <dl className="mt-12 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-6 border-t border-navy-foreground/20 pt-8 sm:grid-cols-4">
            {[
              ["2", "kıta"],
              ["39", "ilçe"],
              ["1453", "fetih yılı"],
              ["30 km", "Boğaz uzunluğu"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-3xl font-bold text-turquoise md:text-4xl">{v}</dt>
                <dd className="mt-1 text-sm text-navy-foreground/75">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <h2 className="max-w-2xl text-3xl font-bold text-balance md:text-5xl">Nereden başlamak istersin?</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sections.map((s, i) => (
            <Link
              key={s.to}
              to={s.to}
              className="group flex flex-col rounded-3xl border border-border bg-card p-7 shadow-card transition-transform hover:-translate-y-1"
            >
              <span className={`flex size-13 items-center justify-center rounded-2xl ${i % 2 === 0 ? "bg-turquoise text-turquoise-foreground" : "bg-sunset text-sunset-foreground"}`}>
                <s.icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-6 text-2xl font-bold">{s.title}</h3>
              <p className="mt-2 flex-1 text-muted-foreground">{s.text}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                İncele <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold md:text-5xl">Tarihi duraklar</h2>
            <Link to="/tarihi-istanbul" className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
              Tümünü gör <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {landmarks.map((l, i) => (
              <Link
                key={l.id}
                to="/tarihi-istanbul"
                hash={l.id}
                className={`group relative block overflow-hidden rounded-3xl ${i < 2 ? "aspect-[4/3] lg:col-span-6 lg:aspect-[16/10]" : "aspect-[4/3] lg:col-span-4"}`}
              >
                <img src={l.image} alt={l.alt} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-navy-foreground">
                  <p className="text-sm font-medium text-turquoise">{l.tag}</p>
                  <h3 className="mt-1 text-2xl font-bold md:text-3xl">{l.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2">
        <div>
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-bold md:text-4xl">İlçeler</h2>
            <Link to="/ilceler" className="font-semibold text-primary hover:underline">
              Tümü
            </Link>
          </div>
          <ul className="mt-6 divide-y divide-border rounded-3xl border border-border bg-card">
            {districts.slice(0, 5).map((d) => (
              <li key={d.id}>
                <Link to="/ilceler" hash={d.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 p-4 hover:bg-accent/50">
                  <img src={d.image} alt="" loading="lazy" className="size-16 rounded-2xl object-cover" />
                  <span className="min-w-0">
                    <span className="block truncate font-display text-lg font-bold">{d.name}</span>
                    <span className="block truncate text-sm text-muted-foreground">{d.tag}</span>
                  </span>
                  <ArrowRight className="size-4 text-muted-foreground" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-bold md:text-4xl">Lezzetler</h2>
            <Link to="/lezzetler" className="font-semibold text-primary hover:underline">
              Tümü
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4">
            {foods.slice(0, 4).map((f) => (
              <Link key={f.id} to="/lezzetler" hash={f.id} className="group relative block aspect-square overflow-hidden rounded-3xl">
                <img src={f.image} alt={f.alt} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-navy/85 to-transparent" />
                <h3 className="absolute inset-x-0 bottom-0 p-4 text-lg font-bold text-navy-foreground">{f.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 md:pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-sea p-8 text-navy-foreground md:p-14">
          <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-turquoise">Bilgi Yarışması</p>
              <h2 className="mt-3 text-3xl font-bold text-balance md:text-5xl">
                {quizQuestions.length} soru, {quizQuestions.length * 10} puan. Kaçını bileceksin?
              </h2>
              <p className="mt-4 max-w-xl text-navy-foreground/80">
                Çoktan seçmeli soruları yanıtla, her cevaptan sonra kısa bir bilgi öğren.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <Button asChild size="lg" className="h-13 rounded-full bg-sunset px-8 text-base font-semibold text-sunset-foreground hover:bg-sunset/90">
                <Link to="/yarisma">Yarışmayı Başlat</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-13 rounded-full border-navy-foreground/40 bg-transparent px-8 text-base text-navy-foreground hover:bg-navy-foreground/15 hover:text-navy-foreground">
                <Link to="/liderlik-tablosu">Liderlik Tablosu</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
