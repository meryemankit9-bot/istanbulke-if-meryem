import { Link } from "@tanstack/react-router";

import { navLinks } from "@/lib/content";

import { BrandMark } from "./site-header";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <BrandMark />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-foreground/70">
            İki kıtanın buluştuğu şehri tarihiyle, ilçeleriyle ve lezzetleriyle öğrenmenin eğlenceli yolu.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-turquoise">Keşfet</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-navy-foreground/80 hover:text-navy-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-turquoise">Hesap</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/giris" className="text-navy-foreground/80 hover:text-navy-foreground">
                Giriş Yap
              </Link>
            </li>
            <li>
              <Link to="/uye-ol" className="text-navy-foreground/80 hover:text-navy-foreground">
                Üye Ol
              </Link>
            </li>
            <li>
              <Link to="/profil" className="text-navy-foreground/80 hover:text-navy-foreground">
                Profilim
              </Link>
            </li>
            <li>
              <Link to="/gorsel-kaynaklari" className="text-navy-foreground/80 hover:text-navy-foreground">
                Görsel Kaynakları
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-foreground/10 py-5 text-center text-xs text-navy-foreground/60">
        © 2026 İstanbul'u Keşfet
      </div>
    </footer>
  );
}
