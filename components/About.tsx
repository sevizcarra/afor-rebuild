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
      <div
        className="font-display font-semibold tabular-nums text-ink tracking-[-0.03em] leading-none"
        style={{ fontSize: "clamp(44px, 5.5vw, 80px)" }}
      >
        {match ? `${n}${suffix}` : value}
      </div>
      <div className="text-ink/50 text-[13px] leading-snug mt-3 max-w-[180px]">{label}</div>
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
    <section id="nosotros" className="relative bg-anthracite text-ink pt-24 md:pt-32 pb-14 md:pb-20">
      <div className="px-6 md:px-10">
        {/* Texto a la izquierda, imagen a la derecha */}
        <div className="grid grid-cols-12 gap-y-12 lg:gap-x-10 mb-20 md:mb-28">
          <div className="col-span-12 lg:col-span-7 flex flex-col">
            <div className="mono-cap text-ink/60 flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              {t("eyebrow")}
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease }}
              className="font-display font-semibold text-ink leading-[1.02] tracking-[-0.025em] max-w-3xl"
              style={{ fontSize: "clamp(38px, 4.6vw, 68px)" }}
            >
              {`${t("titleStart")}${t("titleHighlight")}${t("titleEnd")}`.replace(/\.\s*$/, "")}
              <span className="text-accent">.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
              className="max-w-2xl mt-10 md:mt-14"
            >
              <p className="text-ink/80 text-[17px] md:text-[18px] leading-[1.7]">{t("p1")}</p>
              <p className="mt-6 text-ink/55 text-[14px] leading-[1.75] max-w-xl">{t("p2")}</p>
            </motion.div>

            {/* Cifras: solo divisores verticales */}
            <div className="grid grid-cols-3 mt-14 md:mt-20 lg:mt-auto lg:pt-16">
              {stats.map((s, i) => (
                <div key={i} className={`py-2 pr-4 ${i > 0 ? "pl-5 md:pl-10 border-l border-ink/15" : ""}`}>
                  <Stat value={s.value} label={s.label} />
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.1, ease }}
            className="col-span-12 lg:col-span-5 group relative overflow-hidden bg-anthracite-soft aspect-[4/3] lg:aspect-auto lg:min-h-[560px]"
          >
            <img
              src="/images/principios/principio-03-bim.jpg"
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover grayscale group-hover:grayscale-0 transition-[filter,transform] duration-700 group-hover:scale-[1.03]"
            />
          </motion.div>
        </div>

        {/* Principios: 4 columnas con hairline vertical a la izquierda */}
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
              <h3 className="font-display font-semibold text-ink text-[17px] md:text-[18px] leading-tight tracking-[-0.01em] mb-3">
                {p.title}
              </h3>
              <p className="text-ink/55 text-[13.5px] leading-[1.7]">{p.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
