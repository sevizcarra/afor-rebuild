"use client";
import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import clsx from "clsx";

const LOCALES = ["es", "en", "pt"] as const;
const SECTIONS = [
  { id: "nosotros", key: "about" },
  { id: "proyectos", key: "projects" },
  { id: "servicios", key: "services" },
  { id: "contacto", key: "contact" },
] as const;

export default function Nav() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const tLang = useTranslations("languages");
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [overDark, setOverDark] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolledRatio = h.scrollTop / (h.scrollHeight - h.clientHeight);
      setProgress(Math.min(Math.max(scrolledRatio, 0), 1));
      setScrolled(h.scrollTop > 40);

      // Sección activa: la última cuyo borde superior ya pasó la línea de lectura
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      }
      setActive(current);

      // Sobre el hero y la franja oscura de Nosotros el header va en blanco
      let dark = false;
      for (const el of Array.from(document.querySelectorAll<HTMLElement>("[data-nav-dark]"))) {
        const r = el.getBoundingClientRect();
        if (r.top <= 36 && r.bottom > 36) dark = true;
      }
      setOverDark(dark);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Menú móvil: bloquear scroll y cerrar con ESC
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

  const dark = overDark && !open;

  return (
    <>
      {/* Barra de progreso de scroll */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent">
        <div className="h-full bg-accent transition-[width] duration-100" style={{ width: `${progress * 100}%` }} />
      </div>

      <header
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 transition-colors duration-300",
          open
            ? "bg-white"
            : dark
            ? scrolled ? "bg-ink/70 backdrop-blur-md" : "bg-transparent"
            : scrolled
            ? "bg-white/80 backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        <nav className="relative px-6 md:px-10 py-4 flex items-center justify-between">
          <Link
            href="/"
            aria-label="aFor"
            onClick={() => setOpen(false)}
            className={clsx(
              "font-brand text-base tracking-[0.05em] flex items-baseline gap-1 transition-colors",
              dark ? "text-paper" : "text-ink"
            )}
          >
            aFor<span className="text-accent align-baseline">.</span>
          </Link>

          {/* Atajos de sección, centrados al viewport */}
          <div className="hidden md:flex items-center gap-10 lg:gap-14 text-[13px] tracking-[-0.005em] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-current={active === s.id ? "true" : undefined}
                className={clsx(
                  "relative transition-colors",
                  dark
                    ? active === s.id ? "text-paper" : "text-paper/55 hover:text-paper"
                    : active === s.id ? "text-ink" : "text-ink/55 hover:text-ink"
                )}
              >
                <span
                  aria-hidden
                  className={clsx(
                    "absolute -left-3 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-accent transition-opacity duration-300",
                    active === s.id ? "opacity-100" : "opacity-0"
                  )}
                />
                {t(s.key)}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 mr-2">
              {LOCALES.map((l, i) => (
                <span key={l} className="contents">
                  {i > 0 && <span className={clsx("mono-cap", dark ? "text-paper/25" : "text-ink/25")}>·</span>}
                  <button
                    onClick={() => router.replace(pathname, { locale: l })}
                    className={clsx(
                      "mono-cap transition-colors",
                      dark
                        ? l === locale ? "text-paper" : "text-paper/40 hover:text-paper/70"
                        : l === locale ? "text-ink" : "text-ink/40 hover:text-ink/70"
                    )}
                  >
                    {tLang(l as "es" | "en" | "pt")}
                  </button>
                </span>
              ))}
            </div>
            <a
              href="#contacto"
              className={clsx(
                "chip",
                dark
                  ? "!border-paper/40 !text-paper hover:!bg-paper hover:!text-ink"
                  : "!bg-white/60 !text-ink hover:!bg-ink hover:!text-paper"
              )}
            >
              {t("contact")} <span className="text-accent">→</span>
            </a>

            {/* Botón de menú móvil */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? t("close") : t("menu")}
              className={clsx(
                "md:hidden w-11 h-11 -mr-2 flex flex-col items-center justify-center gap-[6px]",
                dark ? "text-paper" : "text-ink"
              )}
            >
              <span className={clsx("block w-6 h-px bg-current transition-transform duration-300", open && "translate-y-[3.5px] rotate-45")} />
              <span className={clsx("block w-6 h-px bg-current transition-transform duration-300", open && "-translate-y-[3.5px] -rotate-45")} />
            </button>
          </div>
        </nav>
      </header>

      {/* Menú móvil a pantalla completa */}
      <div
        id="menu-movil"
        className={clsx(
          "md:hidden fixed inset-0 z-40 bg-white px-6 pt-28 pb-10 flex flex-col justify-between transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        aria-hidden={!open}
      >
        <div className="flex flex-col gap-5">
          {SECTIONS.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 font-display font-semibold text-ink text-[40px] leading-[1.05] tracking-[-0.025em]"
            >
              <span className="font-sans font-normal tabular-nums text-[12px] text-accent tracking-normal">
                {String(i + 1).padStart(2, "0")}
              </span>
              {t(s.key)}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-4">
          {LOCALES.map((l) => (
            <button
              key={l}
              tabIndex={open ? 0 : -1}
              onClick={() => {
                setOpen(false);
                router.replace(pathname, { locale: l });
              }}
              className={clsx("text-[15px] py-2 pr-2", l === locale ? "text-ink font-medium" : "text-ink/40")}
            >
              {tLang(l as "es" | "en" | "pt")}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
