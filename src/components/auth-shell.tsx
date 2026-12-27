import { Info } from "lucide-react";
import type { ReactNode } from "react";

import { heroImage } from "@/lib/content";

export function AccountNotice() {
  return (
    <div className="flex gap-3 rounded-2xl border border-turquoise/40 bg-accent p-4 text-sm text-accent-foreground">
      <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
      <p>Üyelik sistemi hazırlanıyor. Çok yakında hesabınla giriş yapıp puanlarını kaydedebileceksin.</p>
    </div>
  );
}

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <img src={heroImage} alt="İstanbul Boğazı" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-navy/60" />
        <div className="relative flex h-full flex-col justify-end p-12 text-navy-foreground">
          <p className="font-display text-4xl font-bold text-balance">Şehri keşfet, puanları topla, zirveye çık.</p>
        </div>
      </div>
      <div className="flex items-center justify-center px-4 py-14 sm:px-6">
        <div className="w-full max-w-md">
          <h1 className="text-4xl font-bold text-foreground">{title}</h1>
          <p className="mt-2 text-muted-foreground">{subtitle}</p>
          <div className="mt-8 space-y-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
