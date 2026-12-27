import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AccountNotice, AuthShell } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/giris")({
  head: () => ({
    meta: [
      { title: "Giriş Yap — İstanbul'u Keşfet" },
      { name: "description", content: "Hesabına giriş yap, puanlarını takip et." },
      { property: "og:title", content: "Giriş Yap — İstanbul'u Keşfet" },
      { property: "og:description", content: "Hesabına giriş yap, puanlarını takip et." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Giris,
});

function Giris() {
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const password = String(data.get("password") ?? "");
    if (password.length < 8) {
      setError("Şifre en az 8 karakter olmalı.");
      return;
    }
    setError(null);
    toast.info("Üyelik sistemi henüz açılmadı", {
      description: "Hesaplar çok yakında kullanıma açılacak. Bilgilerin kaydedilmedi.",
    });
  }

  return (
    <AuthShell title="Giriş Yap" subtitle="Hesabına giriş yap, puanlarını takip et.">
      <AccountNotice />
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email">E-posta</Label>
          <Input id="email" name="email" type="email" required autoComplete="email" className="h-12 rounded-xl" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Şifre</Label>
          <Input id="password" name="password" type="password" required autoComplete="current-password" className="h-12 rounded-xl" />
          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}
        </div>
        <Button type="submit" size="lg" className="h-12 w-full rounded-full bg-sunset text-base font-semibold text-sunset-foreground hover:bg-sunset/90">
          Giriş Yap
        </Button>
      </form>
      <p className="text-center text-sm text-muted-foreground">
        Hesabın yok mu?{" "}
        <Link to="/uye-ol" className="font-semibold text-primary hover:underline">
          Üye Ol
        </Link>
      </p>
    </AuthShell>
  );
}
