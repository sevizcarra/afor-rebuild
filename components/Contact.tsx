"use client";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Arrow from "./Arrow";

const ease = [0.16, 1, 0.3, 1] as const;
const SITE_EMAIL = "contacto@afor.cl";
const WHATSAPP_URL = "https://wa.me/56963501854?text=Hola%20AFOR%2C%20me%20interesa%20conversar%20sobre%20un%20proyecto";

export default function Contact() {
  const t = useTranslations("contact");
  const tSite = useTranslations("site");

  return (
    <section id="contacto" className="bg-[#F0F0F0] text-ink py-16 md:py-24">
      <div className="wrap">
        <div className="kicker mb-4">{t("eyebrow")}</div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
            className="relative overflow-hidden rounded-md aspect-[16/9] bg-anthracite-soft"
          >
            <img src="/images/principios/principio-03-bim.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
          >
            <h2 className="h-section">{`${t("titleStart")}${t("titleHighlight")}${t("titleEnd")}`}</h2>
            <p className="mt-5 text-ink/75 text-[16px] leading-[1.7] max-w-lg">{t("body")}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={`mailto:${SITE_EMAIL}`} className="btn-solid">{SITE_EMAIL} <Arrow /></a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-line">{t("labels.whatsapp")} <Arrow /></a>
            </div>
            <p className="mt-6 text-ink/55 text-[13.5px]">{tSite("address")}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
