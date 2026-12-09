"use client";

import "../site.css";
import { SiteShell } from "@/components/site/site-shell";
import { ExperienceJourney } from "@/components/site/experience-journey";
import { useLanguage } from "@/components/site/language-provider";
import { careerLadderRungs } from "@/data/portfolio-content";

export default function ExperiencePage() {
  const { t } = useLanguage();

  return (
    <SiteShell active="/experience">
      <div className="s-wrap">
        <header className="s-page-head s-page-head--compact">
          <span className="s-eyebrow">{t("experience.eyebrow")}</span>
          <h1>{t("experience.title")}</h1>
          <p className="s-page-sub">{t("experience.subtitle")}</p>
        </header>

        <ExperienceJourney rungs={careerLadderRungs} />
      </div>
    </SiteShell>
  );
}
