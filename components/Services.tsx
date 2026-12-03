"use client";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Arrow from "./Arrow";

const ease = [0.16, 1, 0.3, 1] as const;

type Sub = { title: string; body: string };
type Area = { n: string; featured: boolean; title: string; tagline: string; subs: Sub[] };

const AREA_IMAGES = [
  { src: "/images/projects/las-yacas.jpg", zoom: 1.14 },
  { src: "/images/projects/gom-enat.jpg", zoom: 1 },
  { src: "/images/projects/sala-control-smh-spence.jpg", zoom: 1 },
];

export default function Services() {
  const t = useTranslations("services");
  const areas = t.raw("areas") as Area[];
  const transversal = t.raw("transversal") as string[];

  return (
    <section id="servicios" className="bg-white text-ink py-16 md:py-24">
      <div className="wrap">
        <div className="max-w-2xl mb-10 md:mb-12">
          <div className="kicker mb-3">{t("eyebrow")}</div>
          <h2 className="h-section">{t("heading")}</h2>
          <p className="mt-4 text-ink/75 text-[17px] leading-[1.7]">{t("intro")}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {areas.map((area, i) => {
            const img = AREA_IMAGES[i % AREA_IMAGES.length];
            return (
              <motion.article
                key={area.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease }}
                className="group flex flex-col rounded-md overflow-hidden bg-[#F4F4F4] border border-ink/[0.06]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-anthracite-soft">
                  <img
                    src={img.src}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ transform: img.zoom !== 1 ? `scale(${img.zoom})` : undefined, transformOrigin: "0% 0%" }}
                  />
                </div>
                <div className="flex-1 flex flex-col p-6">
                  <div className="kicker !text-ink/55 mb-2">{area.n}</div>
                  <h3 className="font-sans font-bold text-ink text-[21px] leading-tight tracking-[-0.01em]">{area.title}</h3>
                  <p className="mt-3 text-ink/70 text-[14.5px] leading-[1.65]">{area.tagline}</p>
                  <ul className="mt-5 pt-5 border-t border-ink/10 space-y-2.5 flex-1">
                    {area.subs.map((sub, j) => (
                      <li key={j} className="flex gap-3 text-[14px] leading-snug text-ink/85" title={sub.body}>
                        <span aria-hidden className="mt-[7px] w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        {sub.title}
                      </li>
                    ))}
                  </ul>
                  <a href="#contacto" className="mt-6 inline-flex items-center justify-between text-[13px] font-semibold uppercase tracking-[0.06em] text-ink hover:text-accent transition-colors">
                    {t("cta")} <Arrow />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Capacidades transversales */}
        <div className="mt-8 rounded-md bg-[#4d5154] text-white p-6 md:p-8 grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 items-center">
          <div className="font-sans font-bold text-[19px] leading-snug">{t("transversalLabel")}</div>
          {transversal.map((item, i) => (
            <div key={i} className="flex gap-3 text-[14.5px] leading-snug text-white/90 lg:border-l lg:border-white/20 lg:pl-8">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF7A2F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5" aria-hidden><path d="M20 6L9 17l-5-5" /></svg>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
