"use client";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Arrow from "./Arrow";

const ease = [0.16, 1, 0.3, 1] as const;

export default function About() {
  const t = useTranslations("about");
  const tP = useTranslations("principles");
  const tHero = useTranslations("hero");
  const tNav = useTranslations("nav");
  const stats = t.raw("stats") as { value: string; label: string }[];
  const principles = [
    { title: tP("p1Title"), body: tP("p1Body") },
    { title: tP("p2Title"), body: tP("p2Body") },
    { title: tP("p3Title"), body: tP("p3Body") },
    { title: tP("p4Title"), body: tP("p4Body") },
  ];

  return (
    <section id="nosotros" className="bg-white text-ink py-16 md:py-24">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="kicker mb-3">{t("eyebrow")}</div>
            <h2 className="h-section">{`${t("titleStart")}${t("titleHighlight")}${t("titleEnd")}`}</h2>
            <p className="mt-6 text-ink/80 text-[17px] leading-[1.7]">{t("p1")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#servicios" className="btn-solid">{tNav("services")} <Arrow /></a>
              <a href="#proyectos" className="btn-line">{tHero("cta1")} <Arrow /></a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="relative overflow-hidden rounded-md aspect-[16/10] bg-anthracite-soft"
          >
            <img src="/images/projects/gt-chile.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </motion.div>
        </div>

        {/* Cifras */}
        <div className="mt-16 md:mt-20 grid grid-cols-3 border-y border-ink/10 py-8">
          {stats.map((s, i) => (
            <div key={i} className={`px-3 md:px-8 ${i > 0 ? "border-l border-ink/10" : "md:pl-0"}`}>
              <div className="font-sans font-bold tabular-nums text-accent leading-none tracking-[-0.02em]" style={{ fontSize: "clamp(34px, 4.4vw, 60px)" }}>
                {s.value}
              </div>
              <div className="mt-2 text-ink/70 text-[13px] md:text-[15px] leading-snug">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Principios */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {principles.map((p, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.06, ease }}
              className="rounded-md bg-[#F4F4F4] border-t-[3px] border-accent p-6"
            >
              <h3 className="font-sans font-bold text-ink text-[17px] leading-tight mb-3">{p.title}</h3>
              <p className="text-ink/70 text-[14px] leading-[1.65]">{p.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
