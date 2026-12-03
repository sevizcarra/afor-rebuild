"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import clsx from "clsx";

const ease = [0.16, 1, 0.3, 1] as const;

type Sub = { title: string; body: string };
type Area = { n: string; featured: boolean; title: string; tagline: string; subs: Sub[] };

// Una imagen por área, tomada de proyectos propios
const AREA_IMAGES = [
  { src: "/images/projects/las-yacas.jpg", position: "50% 50%", zoom: 1.12 },
  { src: "/images/projects/edificio-cho.jpg", position: "50% 50%", zoom: 1 },
  { src: "/images/projects/cubierta-dti.jpg", position: "50% 70%", zoom: 1 },
];
const ROW = ["lg:row-start-1", "lg:row-start-2", "lg:row-start-3"];

export default function Services() {
  const t = useTranslations("services");
  const areas = t.raw("areas") as Area[];
  const transversal = t.raw("transversal") as string[];
  const [active, setActive] = useState(0);

  return (
    <section id="servicios" className="relative bg-anthracite text-ink pt-14 md:pt-20">
      <div className="px-6 md:px-10">
        <div className="mb-12 md:mb-16">
          <div className="mono-cap text-ink/60 flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            {t("eyebrow")}
          </div>
          <h2
            className="font-display font-bold text-ink leading-[1.02] tracking-[-0.03em]"
            style={{ fontSize: "clamp(38px, 5vw, 76px)" }}
          >
            {t("heading")}<span className="text-accent">.</span>
          </h2>
          <p className="mt-6 text-ink/60 text-[15px] leading-[1.7] max-w-xl">{t("intro")}</p>
        </div>

        {/* Selector de área a la izquierda, detalle a la derecha.
            En móvil el mismo marcado se apila como acordeón. */}
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-10 lg:grid-rows-[auto_auto_auto_1fr]">
          {areas.map((area, i) => {
            const isActive = active === i;
            const img = AREA_IMAGES[i % AREA_IMAGES.length];
            return (
              <div key={area.n} className="contents">
                <button
                  type="button"
                  id={`area-tab-${i}`}
                  aria-expanded={isActive}
                  aria-controls={`area-panel-${i}`}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={clsx(
                    "group w-full text-left flex items-baseline gap-5 py-5 lg:py-6 lg:col-start-1 lg:col-span-5",
                    ROW[i]
                  )}
                >
                  <span
                    className={clsx(
                      "font-display font-semibold tabular-nums text-[14px] transition-colors duration-300",
                      isActive ? "text-accent" : "text-ink/30"
                    )}
                  >
                    {area.n}
                  </span>
                  <span className="flex-1">
                    <span
                      className={clsx(
                        "block font-display font-semibold leading-[1.05] tracking-[-0.02em] transition-colors duration-300",
                        isActive ? "text-ink" : "text-ink/25 group-hover:text-ink/60"
                      )}
                      style={{ fontSize: "clamp(26px, 3.1vw, 46px)" }}
                    >
                      {area.title}
                    </span>
                    <span
                      className={clsx(
                        "grid transition-[grid-template-rows,opacity] duration-500 ease-out",
                        isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <span className="overflow-hidden">
                        <span className="block pt-4 text-ink/55 text-[14px] leading-[1.65] max-w-sm">
                          {area.tagline}
                        </span>
                      </span>
                    </span>
                  </span>
                </button>

                <div
                  id={`area-panel-${i}`}
                  role="region"
                  aria-labelledby={`area-tab-${i}`}
                  hidden={!isActive}
                  className={clsx(
                    "pb-8 lg:pb-0 lg:col-start-6 lg:col-span-7 lg:row-start-1 lg:row-span-4 lg:border-l lg:border-ink/15 lg:pl-10",
                    isActive && "panel-in"
                  )}
                >
                  <div className="group/img relative overflow-hidden bg-anthracite-soft aspect-[16/9] lg:aspect-[2/1]">
                    <img
                      src={img.src}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                      style={{ objectPosition: img.position, transform: `scale(${img.zoom})`, transformOrigin: "0% 0%" }}
                    />
                  </div>

                  <div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
                    {area.subs.map((sub, j) => (
                      <div key={j}>
                        <div className="flex items-baseline gap-3 mb-1.5">
                          <span className="font-sans tabular-nums text-[11.5px] text-ink/35">
                            {area.n}.{j + 1}
                          </span>
                          <h4 className="font-display font-semibold text-ink text-[15px] leading-tight tracking-[-0.01em]">
                            {sub.title}
                          </h4>
                        </div>
                        <p className="text-ink/55 text-[13px] leading-[1.65] pl-[34px]">{sub.body}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10">
                    <a href="#contacto" className="chip">
                      {t("cta")} <span aria-hidden className="text-accent">→</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Capacidades transversales: franja oscura a todo el ancho */}
      <div data-nav-dark className="bg-ink text-paper mt-20 md:mt-28 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease }}
          className="px-6 md:px-10 grid grid-cols-12 gap-y-12 lg:gap-x-10"
        >
          <h3
            className="col-span-12 lg:col-span-4 font-display font-bold text-paper leading-[1.05] tracking-[-0.03em] max-w-sm"
            style={{ fontSize: "clamp(30px, 3.2vw, 48px)" }}
          >
            {t("transversalLabel")}
            <span className="text-accent">.</span>
          </h3>
          <div className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-y-8">
            {transversal.map((item, i) => (
              <div key={i} className="border-l border-paper/20 pl-6 pr-6">
                <div
                  className="font-display font-bold tabular-nums text-accent tracking-[-0.03em] leading-none mb-5"
                  style={{ fontSize: "clamp(34px, 3.4vw, 52px)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="font-display font-semibold text-paper text-[18px] md:text-[20px] leading-[1.25] tracking-[-0.015em]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
