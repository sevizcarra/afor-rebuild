"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import clsx from "clsx";
import Arrow from "./Arrow";

type Area = { title: string; tagline: string };

const IMAGES = [
  { src: "/images/projects/facilities-enat.jpg", position: "50% 50%" },
  { src: "/images/projects/santa-alejandra.jpg", position: "30% 50%" },
  { src: "/images/projects/edificio-cho.jpg", position: "50% 50%" },
  { src: "/images/projects/cubierta-dti.jpg", position: "50% 70%" },
];

export default function Hero() {
  const t = useTranslations("hero");
  const tS = useTranslations("services");
  const areas = tS.raw("areas") as Area[];
  const slides = [
    { title: t("eyebrow"), text: t("summary"), cta: t("cta1"), href: "#proyectos" },
    ...areas.slice(0, 3).map((a) => ({ title: a.title, text: a.tagline, cta: t("cta2"), href: "#servicios" })),
  ];
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % n), 6500);
    return () => window.clearInterval(id);
  }, [paused, n]);

  return (
    <section
      id="top"
      className="relative bg-[#4d5154] pt-16 md:pt-[104px] border-b-[3px] border-accent"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div className="relative h-[620px] md:h-[min(72vh,640px)] md:min-h-[520px] overflow-hidden">
        {slides.map((s, k) => {
          const img = IMAGES[k % IMAGES.length];
          const on = k === i;
          return (
            <div
              key={k}
              aria-hidden={!on}
              className={clsx(
                "absolute inset-0 grid grid-rows-[1fr_1fr] md:grid-rows-1 md:grid-cols-[45%_55%] transition-opacity duration-700",
                on ? "opacity-100" : "opacity-0 pointer-events-none"
              )}
            >
              {/* Panel de texto: gris sobre la misma foto, atenuada */}
              <div className="relative order-2 md:order-1 overflow-hidden bg-[#4d5154]">
                <img
                  src={img.src}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-20 grayscale blur-[2px] scale-110"
                />
                <div className="relative h-full flex flex-col justify-center px-6 md:pl-[max(2.5rem,calc((100vw-1200px)/2+2.5rem))] md:pr-12 py-8">
                  {k === 0 ? (
                    <h1 className="font-sans font-bold text-white leading-[1.15] tracking-[-0.015em]" style={{ fontSize: "clamp(28px, 3.2vw, 44px)" }}>
                      {s.title}
                    </h1>
                  ) : (
                    <p className="font-sans font-bold text-white leading-[1.15] tracking-[-0.015em]" style={{ fontSize: "clamp(28px, 3.2vw, 44px)" }}>
                      {s.title}
                    </p>
                  )}
                  <p className="mt-5 text-white/85 text-[15px] md:text-[16px] leading-[1.7] max-w-md">{s.text}</p>
                  <div className="mt-7">
                    <a href={s.href} tabIndex={on ? 0 : -1} className="btn-solid">
                      {s.cta} <Arrow />
                    </a>
                  </div>
                </div>
              </div>
              {/* Foto del proyecto */}
              <div className="relative order-1 md:order-2 overflow-hidden">
                <img
                  src={img.src}
                  alt=""
                  loading={k === 0 ? "eager" : "lazy"}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: img.position }}
                />
              </div>
            </div>
          );
        })}

        {/* Controles */}
        <div className="absolute z-10 bottom-5 left-1/2 -translate-x-1/2 md:left-[45%] flex items-center gap-3">
          <button
            type="button"
            onClick={() => setI((v) => (v - 1 + n) % n)}
            aria-label="‹"
            className="w-9 h-9 rounded-full bg-white text-accent flex items-center justify-center shadow hover:bg-accent hover:text-white transition-colors"
          >
            <svg width="8" height="12" viewBox="0 0 8 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6.5 1L1.5 6l5 5" /></svg>
          </button>
          <span className="text-white text-[13px] font-medium tabular-nums drop-shadow">{i + 1} / {n}</span>
          <button
            type="button"
            onClick={() => setI((v) => (v + 1) % n)}
            aria-label="›"
            className="w-9 h-9 rounded-full bg-white text-accent flex items-center justify-center shadow hover:bg-accent hover:text-white transition-colors"
          >
            <svg width="8" height="12" viewBox="0 0 8 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M1.5 1l5 5-5 5" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
