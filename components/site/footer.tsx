"use client";

import Link from "next/link";
import { ArrowRight, ArrowUp, ArrowUpRight, BrandMark } from "./icons";
import { siteMeta } from "@/data/portfolio-content";
import { useLanguage } from "./language-provider";

const CONNECT = [
  { label: "LinkedIn", href: siteMeta.linkedinUrl },
  { label: "GitHub", href: siteMeta.githubUrl },
  { label: "LeetCode", href: siteMeta.leetcodeUrl },
  { label: "Email", href: `mailto:${siteMeta.email}` },
];

function HalftoneWordmark() {
  return (
    <svg
      className="s-wordmark"
      viewBox="0 0 1400 210"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      <defs>
        <pattern id="s-dots" width="13" height="13" patternUnits="userSpaceOnUse">
          <circle cx="6.5" cy="6.5" r="3.4" fill="#fff" />
        </pattern>
        <mask id="s-word-mask">
          <text
            x="700"
            y="206"
            textAnchor="middle"
            fontFamily="var(--font-geist-sans), sans-serif"
            fontWeight="700"
            fontSize="300"
            letterSpacing="-10"
            fill="#fff"
          >
            anirudh
          </text>
        </mask>
      </defs>
      <rect width="1400" height="210" fill="url(#s-dots)" mask="url(#s-word-mask)" />
    </svg>
  );
}

export function Footer() {
  const { t } = useLanguage();
  const studio = [
    { label: t("nav.projects"), href: "/projects" },
    { label: t("nav.experience"), href: "/experience" },
    { label: t("nav.services"), href: "/services" },
    { label: t("nav.contact"), href: "/contact" },
    { label: t("footer.resume"), href: siteMeta.resumeUrl, external: true },
  ];

  return (
    <footer className="s-footer">
      <div className="s-wrap">
        <div className="s-footer-grid">
          <div>
            <div className="f-brand">
              <BrandMark />
              {t("footer.brand")}
            </div>
            <p className="f-tag">
              {t("footer.tagline1")}
              <br />
              {t("footer.tagline2")}
              <br />
              {t("footer.tagline3")}
            </p>
          </div>

          <div className="f-col">
            <h4>{t("footer.studio")}</h4>
            <ul className="f-list">
              {studio.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                  >
                    {item.label}
                    {item.external ? <ArrowUpRight /> : null}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="f-col">
            <h4>{t("footer.connect")}</h4>
            <ul className="f-list">
              {CONNECT.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.label} <ArrowUpRight />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="f-col f-contact">
            <h4>{t("footer.contact")}</h4>
            <ul className="f-list">
              <li>
                <a href={`mailto:${siteMeta.email}`}>{siteMeta.email}</a>
              </li>
              <li>
                <span>{siteMeta.phone}</span>
              </li>
            </ul>
            <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Link href="/contact" className="s-btn-lime" style={{ minHeight: 48, padding: "0 22px" }}>
                {t("nav.startProject")}
              </Link>
              <Link href="/contact" className="s-arrow-circle" aria-label={t("nav.startProject")} style={{ width: 48, height: 48 }}>
                <ArrowRight />
              </Link>
            </div>
          </div>
        </div>

        <div className="s-footer-bar">
          <div className="f-bar-left">
            <Link href="/projects">{t("footer.work")}</Link>
            <Link href="/services">{t("footer.services")}</Link>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            {t("footer.backToTop")} <ArrowUp />
          </button>
        </div>
      </div>
      <HalftoneWordmark />
    </footer>
  );
}
