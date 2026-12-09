"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, BrandMark } from "./icons";
import { engineeringAchievements } from "@/data/portfolio-content";
import { useLanguage } from "./language-provider";

const COLORS = ["#0f766e", "#6d28d9", "#e11d48", "#1d4ed8", "#b45309", "#65a30d"];
const ACHIEVEMENT_KEYS = ["naukri", "google", "amazon", "marvels", "devjams", "cp"] as const;

export function Recognition() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const a = engineeringAchievements[active];
  const copyKey = ACHIEVEMENT_KEYS[active] ?? "naukri";

  return (
    <section className="s-testi">
      <div className="s-wrap">
        <div className="testi-card">
          <BrandMark className="testi-mark" />
          <span className="s-eyebrow" style={{ color: "rgba(255,255,255,.55)" }}>
            {t("recognition.eyebrow")}
          </span>
          <blockquote className="testi-quote">
            <span className="testi-quote-anim" key={active}>
              <span className="rec-metric">{a.metric}</span>
              {t(`achievement.${copyKey}.title`)}
            </span>
          </blockquote>
          <p className="testi-attr">{t(`achievement.${copyKey}.detail`)}</p>

          <div className="testi-switch" role="tablist" aria-label="Achievements">
            {engineeringAchievements.map((item, i) => (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={i === active}
                data-active={i === active}
                className="testi-client"
                onClick={() => setActive(i)}
                title={item.title}
              >
                <span className="testi-av" style={{ background: COLORS[i % COLORS.length] }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="testi-name">{item.metric}</span>
              </button>
            ))}
          </div>

          <Link href="/experience" className="testi-link">
            {t("recognition.viewExperience")} <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
