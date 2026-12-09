"use client";

import Link from "next/link";
import "../site.css";
import { SiteShell } from "@/components/site/site-shell";
import { ArrowRight } from "@/components/site/icons";
import { useLanguage } from "@/components/site/language-provider";
import { serviceOfferings } from "@/data/portfolio-content";

export default function ServicesPage() {
  const { t } = useLanguage();

  return (
    <SiteShell active="/services">
      <div className="s-wrap">
        <header className="s-page-head s-page-head--compact">
          <span className="s-eyebrow">{t("servicesPage.eyebrow")}</span>
          <h1>{t("servicesPage.title")}</h1>
          <p className="s-page-sub">{t("servicesPage.subtitle")}</p>
        </header>

        <div className="service-list-simple">
          {serviceOfferings.map((service) => (
            <article className="svc-row svc-row--simple" key={service.id}>
              <span className="svc-num">{service.index}</span>
              <div className="svc-col-main">
                <div className="svc-title">{t(`offering.${service.id}.title`)}</div>
                <div className="svc-sub">{t(`offering.${service.id}.engagement`)}</div>
              </div>
              <div className="svc-col-side">
                <p className="svc-desc">{t(`offering.${service.id}.summary`)}</p>
                <p className="svc-stack-line">{service.stack.join(" · ")}</p>
              </div>
              <Link href="/contact" className="svc-go" aria-label={`${t("nav.startProject")}: ${t(`offering.${service.id}.title`)}`}>
                <ArrowRight />
              </Link>
            </article>
          ))}
        </div>

        <div className="service-cta-strip">
          <p>{t("servicesPage.notSure")}</p>
          <Link href="/contact" className="s-text-link">
            {t("servicesPage.discovery")} <ArrowRight />
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
