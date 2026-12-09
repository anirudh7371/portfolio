"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "./icons";
import { useLanguage } from "./language-provider";

const SERVICES = [
  {
    key: "fullstack",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    key: "ai",
    tags: ["RAG", "MCP", "Gemini / OpenAI"],
  },
  {
    key: "data",
    tags: ["React", "D3 / Canvas", "Python"],
  },
  {
    key: "cloud",
    tags: ["Docker", "AWS / GCP / Azure", "CI/CD"],
  },
];

export function Services() {
  const { t } = useLanguage();

  return (
    <section className="s-services" id="services">
      <div className="s-wrap">
        <div className="s-sec-head">
          <div>
            <span className="s-eyebrow">{t("services.eyebrow")}</span>
            <h2 className="s-h2" style={{ marginTop: 18 }}>
              {t("services.titleA")}
              <br />
              {t("services.titleB")}
            </h2>
          </div>
          <div className="s-sec-head-side">
            <p>{t("services.side")}</p>
            <Link href="/services" className="s-text-link" style={{ color: "var(--s-forest)" }}>
              {t("services.explore")} <ArrowUpRight />
            </Link>
          </div>
        </div>

        <div>
          {SERVICES.map((service, idx) => (
            <div className="svc-row" key={service.key}>
              <span className="svc-num">{String(idx + 1).padStart(2, "0")}</span>
              <div className="svc-col-main">
                <div className="svc-title">{t(`service.${service.key}.title`)}</div>
                <div className="svc-sub">{t(`service.${service.key}.sub`)}</div>
              </div>
              <div className="svc-col-side">
                <p className="svc-desc">{t(`service.${service.key}.desc`)}</p>
                <div className="svc-tags">
                  {service.tags.map((tag) => (
                    <span key={tag} className="s-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <Link href="/services" className="svc-go" aria-label={`${t("services.explore")}: ${t(`service.${service.key}.title`)}`}>
                <ArrowRight />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
