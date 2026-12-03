"use client";
import { useTranslations } from "next-intl";
import Arrow from "./Arrow";

const SITE_EMAIL = "contacto@afor.cl";
const WHATSAPP_URL = "https://wa.me/56963501854?text=Hola%20AFOR%2C%20me%20interesa%20conversar%20sobre%20un%20proyecto";

export default function Footer() {
  const t = useTranslations("footer");
  const tSite = useTranslations("site");
  const tNav = useTranslations("nav");
  const tS = useTranslations("services");
  const tC = useTranslations("contact");
  const areas = tS.raw("areas") as { title: string }[];

  return (
    <footer className="bg-black text-white pt-14 pb-8">
      <div className="wrap">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="font-brand text-[24px] tracking-[0.04em]">aFor<span className="text-accent">.</span></div>
            <p className="mt-4 text-white/75 text-[14px] leading-[1.7] max-w-[240px]">{tSite("slogan")}</p>
            <a href="#contacto" className="btn-solid mt-6">{tNav("contact")} <Arrow /></a>
          </div>
          <div>
            <div className="font-sans font-bold text-[17px] mb-5">{tNav("about")}</div>
            <ul className="space-y-3 text-[14px] text-white/75">
              <li><a href="#nosotros" className="hover:text-white">{tNav("about")}</a></li>
              <li><a href="#proyectos" className="hover:text-white">{tNav("projects")}</a></li>
              <li><a href="https://intranet.afor.cl" target="_blank" rel="noopener noreferrer" className="hover:text-white">{t("links.team")} ↗</a></li>
            </ul>
          </div>
          <div>
            <div className="font-sans font-bold text-[17px] mb-5">{tNav("services")}</div>
            <ul className="space-y-3 text-[14px] text-white/75">
              {areas.map((a, i) => (
                <li key={i}><a href="#servicios" className="hover:text-white">{a.title}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-sans font-bold text-[17px] mb-5">{tNav("contact")}</div>
            <ul className="space-y-3 text-[14px] text-white/75">
              <li><a href={`mailto:${SITE_EMAIL}`} className="hover:text-white">{SITE_EMAIL}</a></li>
              <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">{tC("labels.whatsapp")} · +56 9 6350 1854</a></li>
              <li>{tSite("address")}</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/15 text-[12.5px] text-white/55">
          © {new Date().getFullYear()} AFOR · {t("rights")}
        </div>
      </div>
    </footer>
  );
}
