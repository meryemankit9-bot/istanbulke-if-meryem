import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AccountNotice, AuthShell } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/uye-ol")({
  head: () => ({
    meta: [
      { title: "Üye Ol — İstanbul'u Keşfet" },
      { name: "description", content: "Ücretsiz hesap oluştur, yarışma puanlarını kaydet." },
      { property: "og:title", content: "Üye Ol — İstanbul'u Keşfet" },
      { property: "og:description", content: "Ücretsiz hesap oluştur, yarışma puanlarını kaydet." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: UyeOl,
});

function UyeOl() {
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
    <AuthShell title="Üye Ol" subtitle="Ücretsiz hesap oluştur, yarışma puanlarını kaydet.">
      <AccountNotice />
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="name">Kullanıcı adı</Label>
          <Input id="name" name="name" required minLength={3} maxLength={24} autoComplete="nickname" className="h-12 rounded-xl" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">E-posta</Label>
          <Input id="email" name="email" type="email" required autoComplete="email" className="h-12 rounded-xl" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Şifre</Label>
          <Input id="password" name="password" type="password" required autoComplete="new-password" className="h-12 rounded-xl" />
          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}
        </div>
        <Button type="submit" size="lg" className="h-12 w-full rounded-full bg-sunset text-base font-semibold text-sunset-foreground hover:bg-sunset/90">
          Üye Ol
        </Button>
      </form>
      <p className="text-center text-sm text-muted-foreground">
        Zaten hesabın var mı?{" "}
        <Link to="/giris" className="font-semibold text-primary hover:underline">
          Giriş Yap
        </Link>
      </p>
    </AuthShell>
  );
}
