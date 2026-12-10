"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  GlobeIcon,
  HomeIcon,
  MenuIcon,
  XIcon,
} from "./icons";
import { useLanguage } from "./language-provider";
import type { Language } from "@/data/ui-translations";

const NAV = [
  { labelKey: "nav.home", href: "/", path: "/", icon: true },
  { labelKey: "nav.projects", href: "/projects", path: "/projects" },
  { labelKey: "nav.experience", href: "/experience", path: "/experience" },
  { labelKey: "nav.services", href: "/services", path: "/services" },
  { labelKey: "nav.contact", href: "/contact", path: "/contact" },
];

const LANGUAGES: { code: Language; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "hi", label: "हि" },
];

function NavAvatar() {
  return (
    <Image
      src="/images/Image.jpeg"
      alt=""
      width={52}
      height={52}
      priority
      className="gnav-avatar"
    />
  );
}

export function SiteNav({ active = "/" }: { active?: string }) {
  const { language, setLanguage, t } = useLanguage();
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const currentLanguage = LANGUAGES.find((item) => item.code === language) ?? LANGUAGES[0];

  useEffect(() => {
    if (!langOpen) return;
    const close = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest(".gnav-lang")) setLangOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [langOpen]);

  return (
    <>
      <header className="gnav" aria-label="Primary">
        {/* Desktop: 4 gooey islands */}
        <div className="gnav-inner gnav-desktop">
          <Link href="/" className="gnav-island gnav-logo" aria-label={t("nav.homeLabel")}>
            <NavAvatar />
          </Link>
          <nav className="gnav-island" aria-label="Sections">
            {NAV.map((item) => (
              <Link
                key={item.labelKey}
                href={item.href}
                className="gnav-link"
                data-active={active === item.path}
                aria-current={active === item.path ? "page" : undefined}
              >
                {item.icon ? <HomeIcon /> : null}
                {t(item.labelKey)}
              </Link>
            ))}
          </nav>
          <div className="gnav-island gnav-lang" data-open={langOpen}>
            <button
              type="button"
              className="gnav-lang-btn"
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              aria-label={t("nav.language")}
              onClick={() => setLangOpen((v) => !v)}
            >
              <GlobeIcon />
              {currentLanguage.label}
              <ChevronDown className="gnav-chev" />
            </button>
            <div className="gnav-lang-menu" role="listbox" aria-label={t("nav.language")}>
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  role="option"
                  aria-selected={language === item.code}
                  data-active={language === item.code}
                  className="gnav-lang-item"
                  onClick={() => {
                    setLanguage(item.code);
                    setLangOpen(false);
                  }}
                >
                  {item.label}
                  {language === item.code ? "●" : ""}
                </button>
              ))}
            </div>
          </div>
          <Link href="/contact" className="gnav-cta">
            {t("nav.startProject")}
            <span className="gnav-cta-arrow">
              <ArrowRight />
            </span>
          </Link>
        </div>

        {/* Mobile: 3 compact islands */}
        <div className="gnav-inner gnav-mobile">
          <Link href="/" className="gnav-island gnav-logo" aria-label={t("nav.homeLabel")}>
            <NavAvatar />
          </Link>
          <div className="gnav-island" style={{ padding: 0 }}>
            <button
              type="button"
              className="gnav-menu-btn"
              style={{ width: 52, height: 52 }}
              aria-label={t("nav.openMenu")}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
          <Link href="/contact" className="gnav-cta" style={{ height: 52, padding: "0 5px" }} aria-label={t("nav.startProject")}>
            <span className="gnav-cta-arrow" style={{ width: 42, height: 42 }}>
              <ArrowRight />
            </span>
          </Link>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div className="gnav-mobile-menu" data-open={menuOpen} role="dialog" aria-modal="true" aria-label="Menu">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="gnav-avatar-frame">
            <NavAvatar />
          </div>
          <button
            type="button"
            className="gnav-menu-btn"
            aria-label={t("nav.closeMenu")}
            onClick={() => setMenuOpen(false)}
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <XIcon />
          </button>
        </div>
        <nav>
          {NAV.map((item) => (
            <Link
              key={item.labelKey}
              href={item.href}
              data-active={active === item.path}
              onClick={() => setMenuOpen(false)}
            >
              {t(item.labelKey)}
            </Link>
          ))}
        </nav>
        <div className="gnav-mobile-lang" aria-label={t("nav.language")}>
          {LANGUAGES.map((item) => (
            <button
              key={item.code}
              type="button"
              data-active={language === item.code}
              onClick={() => setLanguage(item.code)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <Link href="/contact" className="s-btn-lime" style={{ justifyContent: "center" }} onClick={() => setMenuOpen(false)}>
          {t("nav.startProject")}
          <ArrowRight />
        </Link>
      </div>
    </>
  );
}
