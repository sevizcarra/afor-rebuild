"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslations } from "next-intl";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const t = useTranslations("hero");
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative bg-white min-h-[100svh] flex flex-col justify-end overflow-hidden"
    >
      {/* Video de fondo: ocupa la parte alta y se funde a blanco puro hacia el contenido */}
      <div className="absolute inset-x-0 top-0 h-[74%] overflow-hidden" aria-hidden>
        <motion.div className="absolute inset-0" style={{ y: videoY, scale: videoScale }}>
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/hero/hero-poster.jpg"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ filter: "grayscale(100%) contrast(1.05)" }}
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        </motion.div>
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/50 to-transparent pointer-events-none" />
        {/* El tramo inferior es blanco sólido: no queda ningún borde del video a la vista */}
        <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-white from-[14%] via-white/80 to-transparent pointer-events-none" />
      </div>

      <div className="relative z-10 px-6 md:px-10 pt-[38svh] pb-10 md:pb-14">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10 items-end">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease }}
            className="col-span-12 lg:col-span-7 font-brand text-ink leading-[0.82] tracking-[0.02em] -ml-[0.04em]"
            style={{ fontSize: "clamp(92px, 16.5vw, 290px)" }}
          >
            aFor<span className="text-accent">.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease }}
            className="col-span-12 lg:col-span-5 lg:border-l lg:border-ink/15 lg:pl-10 lg:pb-2"
          >
            <p
              className="font-display font-semibold text-ink leading-[1.08] tracking-[-0.02em] max-w-md"
              style={{ fontSize: "clamp(26px, 2.5vw, 38px)" }}
            >
              {t("eyebrow")}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-5 text-ink/60 text-[15px] leading-[1.7] max-w-md">{t("summary")}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#proyectos" className="chip">
                {t("cta1")} <span aria-hidden className="text-accent">→</span>
              </a>
              <a href="#nosotros" className="text-[13.5px] font-medium text-ink/55 hover:text-ink transition-colors px-2 py-2">
                {t("cta2")}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
