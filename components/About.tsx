"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useTranslations } from "next-intl";

const ease = [0.16, 1, 0.3, 1] as const;

/** Cifra que cuenta desde cero al entrar en pantalla ("10+" → 0+ … 10+). */
function Stat({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";
  const [n, setN] = useState(target);

  useEffect(() => {
    if (!inView || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1100;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setN(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <div ref={ref}>
      <div className="text-paper/60 text-[13.5px] leading-snug mb-1">{label}</div>
      <div
        className="font-display font-bold tabular-nums text-accent tracking-[-0.04em] leading-[0.95]"
        style={{ fontSize: "clamp(56px, 7vw, 112px)" }}
      >
        {match ? `${n}${suffix}` : value}
      </div>
    </div>
  );
}

export default function About() {
  const t = useTranslations("about");
  const tP = useTranslations("principles");
  const stats = t.raw("stats") as { value: string; label: string }[];
  const principles = [
    { n: "01", title: tP("p1Title"), body: tP("p1Body") },
    { n: "02", title: tP("p2Title"), body: tP("p2Body") },
    { n: "03", title: tP("p3Title"), body: tP("p3Body") },
    { n: "04", title: tP("p4Title"), body: tP("p4Body") },
  ];

  return (
    <section id="nosotros" className="relative">
      {/* Franja oscura: declaración + cifras en naranjo */}
      <div data-nav-dark className="bg-ink text-paper pt-20 md:pt-28 pb-20 md:pb-28">
        <div className="px-6 md:px-10 grid grid-cols-12 gap-y-14 lg:gap-x-10">
          <div className="col-span-12 lg:col-span-7">
            <div className="mono-cap text-paper/60 flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              {t("eyebrow")}
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease }}
              className="font-display font-bold text-paper leading-[1.02] tracking-[-0.03em] max-w-3xl"
              style={{ fontSize: "clamp(38px, 5vw, 76px)" }}
            >
              {`${t("titleStart")}${t("titleHighlight")}${t("titleEnd")}`.replace(/\.\s*$/, "")}
              <span className="text-accent">.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
              className="mt-10 text-paper/80 text-[18px] md:text-[21px] leading-[1.6] max-w-2xl"
            >
              {t("p1")}
            </motion.p>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:border-l lg:border-paper/15 lg:pl-10 flex flex-col justify-between gap-10">
            {stats.map((s, i) => (
              <Stat key={i} value={s.value} label={s.label} />
            ))}
          </div>
        </div>
      </div>

      {/* Bloque blanco: imagen a color + forma de trabajo + principios */}
      <div className="bg-anthracite text-ink pt-16 md:pt-24 pb-14 md:pb-20">
        <div className="px-6 md:px-10">
          <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10 items-end mb-20 md:mb-28">
            <motion.div
              initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.1, ease }}
              className="col-span-12 lg:col-span-7 group relative overflow-hidden bg-anthracite-soft aspect-[16/10]"
            >
              <img
                src="/images/projects/facilities-enat.jpg"
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease }}
              className="col-span-12 lg:col-span-5 text-ink/75 text-[17px] md:text-[19px] leading-[1.65] lg:pb-2"
            >
              {t("p2")}
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-0 gap-y-10">
            {principles.map((p, i) => (
              <motion.article
                key={p.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease }}
                className="border-l border-ink/15 pl-6 pr-6 lg:pr-10"
              >
                <div className="font-display font-semibold tabular-nums text-[13px] text-accent mb-5">{p.n}</div>
                <h3 className="font-display font-semibold text-ink text-[19px] md:text-[21px] leading-tight tracking-[-0.015em] mb-3">
                  {p.title}
                </h3>
                <p className="text-ink/60 text-[14px] leading-[1.7]">{p.body}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
