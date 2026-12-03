"use client";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;
const SITE_EMAIL = "contacto@afor.cl";
const WHATSAPP_DISPLAY = "+56 9 6350 1854";
const WHATSAPP_URL = "https://wa.me/56963501854?text=Hola%20AFOR%2C%20me%20interesa%20conversar%20sobre%20un%20proyecto";

export default function Contact() {
  const t = useTranslations("contact");
  const tSite = useTranslations("site");

  return (
    <section id="contacto" className="relative bg-ink text-paper pt-24 md:pt-32 pb-20 md:pb-28">
      <div className="px-6 md:px-10">
        <div className="grid grid-cols-12 gap-y-14 lg:gap-x-10 items-end">
          <div className="col-span-12 lg:col-span-7">
            <div className="mono-cap text-paper/60 flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              {t("eyebrow")}
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease }}
              className="font-display font-semibold text-paper leading-[0.95] tracking-[-0.035em]"
              style={{ fontSize: "clamp(60px, 10.5vw, 176px)" }}
            >
              {t("title")}<span className="text-accent">.</span>
            </motion.h2>
            <p className="mt-8 text-paper/60 text-[16px] leading-[1.7] max-w-md">{t("body")}</p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="col-span-12 lg:col-span-5 lg:border-l lg:border-paper/15 lg:pl-10 flex flex-col gap-9"
          >
            <a href={`mailto:${SITE_EMAIL}`} className="group flex items-start gap-5">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mt-1 shrink-0 text-paper/50 group-hover:text-accent transition-colors" aria-hidden><rect x="2" y="4" width="20" height="16" rx="1" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
              <span className="flex-1 min-w-0">
                <span className="block text-[12.5px] text-paper/45 mb-1">{t("labels.email")}</span>
                <span
                  className="block font-display font-semibold text-paper group-hover:text-accent transition-colors tracking-[-0.02em] leading-tight break-words"
                  style={{ fontSize: "clamp(22px, 2.3vw, 34px)" }}
                >
                  {SITE_EMAIL}
                </span>
              </span>
              <span aria-hidden className="mt-2 text-paper/40 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all">↗</span>
            </a>

            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-5">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="mt-1 shrink-0 text-paper/50 group-hover:text-accent transition-colors" aria-hidden><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.511-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.884 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" /></svg>
              <span className="flex-1 min-w-0">
                <span className="block text-[12.5px] text-paper/45 mb-1">{t("labels.whatsapp")}</span>
                <span
                  className="block font-display font-semibold tabular-nums text-paper group-hover:text-accent transition-colors tracking-[-0.02em] leading-tight"
                  style={{ fontSize: "clamp(22px, 2.3vw, 34px)" }}
                >
                  {WHATSAPP_DISPLAY}
                </span>
              </span>
              <span aria-hidden className="mt-2 text-paper/40 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all">↗</span>
            </a>

            <div className="flex items-start gap-5">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mt-1 shrink-0 text-paper/50" aria-hidden><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
              <span className="flex-1">
                <span className="block text-[12.5px] text-paper/45 mb-1">{t("labels.location")}</span>
                <span className="block text-paper/80 text-[16px] leading-snug">{tSite("address")}</span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
