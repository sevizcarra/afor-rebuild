"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslations } from "next-intl";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const t = useTranslations("hero");
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      id="top"
      ref={ref}
      data-nav-dark
      className="relative bg-ink text-paper min-h-[100svh] flex flex-col justify-end overflow-hidden"
    >
      {/* Video a pantalla completa, a color, con velo oscuro para leer el texto */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        <motion.div className="absolute inset-0" style={{ y: videoY, scale: videoScale }}>
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/hero/hero-poster.jpg"
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        </motion.div>
        <div className="absolute inset-0 bg-ink/25" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-ink via-ink/65 to-transparent" />
      </div>

      <div className="relative z-10 px-6 md:px-10 pt-40 pb-12 md:pb-16">
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease }}
          className="font-display font-bold text-paper leading-[0.95] tracking-[-0.035em] max-w-[14ch]"
          style={{ fontSize: "clamp(48px, 8.4vw, 148px)" }}
        >
          {t("eyebrow")}
          <span className="text-accent">.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease }}
          className="mt-8 md:mt-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8"
        >
          <p className="text-paper/80 text-[16px] md:text-[18px] leading-[1.65] max-w-xl">{t("summary")}</p>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a href="#proyectos" className="btn-accent">
              {t("cta1")} <span aria-hidden>→</span>
            </a>
            <a href="#nosotros" className="btn-ghost-light">
              {t("cta2")}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
