"use client";
import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import clsx from "clsx";

const LOCALES = ["es", "en", "pt"] as const;
const SITE_EMAIL = "contacto@afor.cl";
const SECTIONS = [
  { id: "nosotros", key: "about" },
  { id: "proyectos", key: "projects" },
  { id: "servicios", key: "services" },
  { id: "contacto", key: "contact" },
] as const;

export default function Nav() {
  const t = useTranslations("nav");
  const tFooter = useTranslations("footer");
  const tLang = useTranslations("languages");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-[0_1px_8px_rgba(0,0,0,0.12)]">
        {/* Barra utilitaria */}
        <div className="hidden md:block">
          <div className="wrap h-9 flex items-center justify-end gap-6 text-[12.5px] text-ink/70">
            <a href="https://intranet.afor.cl" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
              {tFooter("links.team")} ↗
            </a>
            <a href={`mailto:${SITE_EMAIL}`} className="hover:text-accent transition-colors">{SITE_EMAIL}</a>
            <div className="flex items-center gap-2 pl-6 border-l border-ink/15">
              {LOCALES.map((l) => (
                <button
                  key={l}
                  onClick={() => router.replace(pathname, { locale: l })}
                  className={clsx("transition-colors", l === locale ? "text-ink font-semibold" : "text-ink/45 hover:text-ink")}
                >
                  {tLang(l as "es" | "en" | "pt")}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Barra principal */}
        <nav className="wrap h-16 md:h-[68px] flex items-center justify-between">
          <Link href="/" aria-label="aFor" onClick={() => setOpen(false)} className="font-brand text-ink text-[22px] tracking-[0.04em]">
            aFor<span className="text-accent">.</span>
          </Link>

          <div className="hidden md:flex items-center gap-9 text-[15px] font-medium">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-current={active === s.id ? "true" : undefined}
                className={clsx(
                  "relative py-6 transition-colors",
                  active === s.id ? "text-accent" : "text-ink hover:text-accent"
                )}
              >
                {t(s.key)}
                <span
                  aria-hidden
                  className={clsx(
                    "absolute left-0 right-0 bottom-0 h-[3px] bg-accent transition-opacity",
                    active === s.id ? "opacity-100" : "opacity-0"
                  )}
                />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? t("close") : t("menu")}
            className="md:hidden w-11 h-11 -mr-2 flex flex-col items-center justify-center gap-[6px] text-ink"
          >
            <span className={clsx("block w-6 h-[1.5px] bg-current transition-transform duration-300", open && "translate-y-[3.75px] rotate-45")} />
            <span className={clsx("block w-6 h-[1.5px] bg-current transition-transform duration-300", open && "-translate-y-[3.75px] -rotate-45")} />
          </button>
        </nav>
      </header>

      {/* Menú móvil */}
      <div
        id="menu-movil"
        className={clsx(
          "md:hidden fixed inset-0 z-40 bg-white px-6 pt-24 pb-10 flex flex-col justify-between transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        aria-hidden={!open}
      >
        <div className="flex flex-col">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="py-4 border-b border-ink/10 font-sans font-bold text-ink text-[24px] tracking-[-0.01em]"
            >
              {t(s.key)}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-5">
          {LOCALES.map((l) => (
            <button
              key={l}
              tabIndex={open ? 0 : -1}
              onClick={() => {
                setOpen(false);
                router.replace(pathname, { locale: l });
              }}
              className={clsx("text-[15px] py-2", l === locale ? "text-ink font-semibold" : "text-ink/45")}
            >
              {tLang(l as "es" | "en" | "pt")}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
