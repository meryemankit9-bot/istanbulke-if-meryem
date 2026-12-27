import { createFileRoute, Link } from "@tanstack/react-router";
import { Trophy } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { useSessionScore } from "@/lib/session-score";

export const Route = createFileRoute("/liderlik-tablosu")({
  head: () => ({
    meta: [
      { title: "Liderlik Tablosu — İstanbul'u Keşfet" },
      { name: "description", content: "İstanbul bilgi yarışmasında en yüksek puanı alan kullanıcılar." },
      { property: "og:title", content: "Liderlik Tablosu — İstanbul'u Keşfet" },
      { property: "og:description", content: "İstanbul bilgi yarışmasında en yüksek puanı alan kullanıcılar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Liderlik,
});

function Liderlik() {
  const { lastResult } = useSessionScore();
  return (
    <>
      <PageHero eyebrow="Liderlik Tablosu" title="Zirvede kimler var?">
        Bilgi yarışmasında en yüksek puanı alan üyeler burada sıralanır.
      </PageHero>
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 md:py-20">
        {lastResult && (
          <div className="mb-8 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-3xl border border-turquoise/50 bg-accent p-6">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-accent-foreground/70">Son yarışma puanın</p>
              <p className="mt-1 text-accent-foreground">
                {lastResult.total} sorudan {lastResult.correct} doğru
              </p>
            </div>
            <p className="font-display text-5xl font-extrabold text-primary">{lastResult.score}</p>
          </div>
        )}
        <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-card md:p-12">
          <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-sunset text-sunset-foreground">
            <Trophy className="size-8" aria-hidden />
          </span>
          <h2 className="mt-6 text-2xl font-bold md:text-3xl">Henüz kayıtlı puan yok</h2>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            Üyelik sistemi açıldığında yarışmayı tamamlayan üyelerin puanları burada sıralanacak. O zamana kadar pratik yapabilirsin.
          </p>
          <Button asChild size="lg" className="mt-8 h-12 rounded-full bg-sunset px-8 text-base font-semibold text-sunset-foreground hover:bg-sunset/90">
            <Link to="/yarisma">{lastResult ? "Tekrar Oyna" : "Yarışmaya Katıl"}</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
