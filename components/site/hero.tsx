"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "./icons";
import { LaptopMockup, MonitorMockup, PhoneMockup } from "./mockups";
import { useLanguage } from "./language-provider";

export function Hero() {
  const { t } = useLanguage();
  const [i, setI] = useState(0);
  const words = [t("hero.word1"), t("hero.word2"), t("hero.word3"), t("hero.word4"), t("hero.word5")];

  useEffect(() => {
    const id = window.setInterval(() => setI((v) => (v + 1) % 5), 2400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="s-hero" id="top">
      <h1 className="s-hero-h1">
        <span className="s-hero-line">
          <span>{t("hero.titleA")}</span>
        </span>
        <span className="s-hero-line">
          <span>
            {t("hero.titleB")}{" "}
            <span className="s-rw">
              <span className="s-rw-clip">
                <span className="s-rw-word" key={words[i]}>
                  {words[i]}
                </span>
              </span>
            </span>
          </span>
        </span>
      </h1>

      <p className="s-hero-sub">
        {t("hero.subtitle")}
      </p>

      <div className="s-hero-ctas">
        <Link href="/contact" className="s-btn-lime">
          {t("hero.startProject")}
        </Link>
        <Link href="/contact" className="s-arrow-circle" aria-label={t("hero.startProject")}>
          <ArrowRight />
        </Link>
        <Link href="/projects" className="s-text-link">
          {t("hero.viewWork")} <ArrowRight />
        </Link>
      </div>

      <div className="s-strip" aria-hidden="true">
        <div className="s-strip-track">
          <div className="s-strip-card">
            <MonitorMockup src="/images/projects/biothrust.png" />
          </div>
          <div className="s-strip-card">
            <PhoneMockup tilt="l" src="/images/projects/abnxlab_mobile.png" focus="50% 18%" />
          </div>
          <div className="s-strip-card">
            <LaptopMockup src="/images/projects/nanosapience.png" />
          </div>
          <div className="s-strip-card">
            <PhoneMockup tilt="r" src="/images/projects/nanoparalleldaily_mobile.png" focus="50% 14%" />
          </div>
          <div className="s-strip-card">
            <LaptopMockup tilt src="/images/projects/abnxlabs.png" />
          </div>
          <div className="s-strip-card">
            <PhoneMockup tilt="l" src="/images/projects/biothrust_mobile.png" focus="50% 14%" />
          </div>
        </div>
      </div>
    </section>
  );
}
