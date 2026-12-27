import { createFileRoute, Link } from "@tanstack/react-router";
import { UserRound } from "lucide-react";

import { AccountNotice } from "@/components/auth-shell";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { useSessionScore } from "@/lib/session-score";

export const Route = createFileRoute("/profil")({
  head: () => ({
    meta: [
      { title: "Profilim — İstanbul'u Keşfet" },
      { name: "description", content: "Hesap bilgilerin ve yarışma puanların." },
      { property: "og:title", content: "Profilim — İstanbul'u Keşfet" },
      { property: "og:description", content: "Hesap bilgilerin ve yarışma puanların." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Profil,
});

function Profil() {
  const { lastResult } = useSessionScore();
  return (
    <>
      <PageHero eyebrow="Kullanıcı Hesabı" title="Profilim">
        Hesap bilgilerin ve yarışma puanların burada görünür.
      </PageHero>
      <section className="mx-auto max-w-3xl space-y-6 px-4 py-14 sm:px-6 md:py-20">
        <AccountNotice />
        <div className="rounded-3xl border border-border bg-card p-8 shadow-card">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5">
            <span className="flex size-16 items-center justify-center rounded-full bg-secondary text-primary">
              <UserRound className="size-8" aria-hidden />
            </span>
            <div className="min-w-0">
              <h2 className="text-2xl font-bold">Misafir</h2>
              <p className="text-muted-foreground">Henüz giriş yapmadın.</p>
            </div>
          </div>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-secondary p-5">
              <dt className="text-sm text-muted-foreground">Son yarışma puanın</dt>
              <dd className="mt-1 font-display text-4xl font-extrabold text-primary">{lastResult ? lastResult.score : "—"}</dd>
            </div>
            <div className="rounded-2xl bg-secondary p-5">
              <dt className="text-sm text-muted-foreground">Doğru cevap</dt>
              <dd className="mt-1 font-display text-4xl font-extrabold text-primary">
                {lastResult ? `${lastResult.correct} / ${lastResult.total}` : "—"}
              </dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 rounded-full bg-sunset px-8 text-base font-semibold text-sunset-foreground hover:bg-sunset/90">
              <Link to="/giris">Giriş Yap</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-8 text-base">
              <Link to="/yarisma">Yarışmaya Katıl</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
