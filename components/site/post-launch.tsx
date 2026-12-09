"use client";

import { useEffect, useRef } from "react";
import { CheckIcon } from "./icons";
import { useLanguage } from "./language-provider";

const LEAD_COLORS = ["#0f766e", "#6d28d9", "#e11d48", "#1d4ed8", "#b45309"];
const LEAD_POS = ["18%", "38%", "55%", "72%", "86%"];

export function PostLaunch() {
  const { language, t } = useLanguage();
  const textRef = useRef<HTMLParagraphElement>(null);
  const secRef = useRef<HTMLElement>(null);

  const words = t("postlaunch.statement").split(" ");
  const accentWords = new Set(language === "en" ? ["after", "launch,"] : []);

  const careTags = [t("postlaunch.care.tag1"), t("postlaunch.care.tag2"), t("postlaunch.care.tag3"), t("postlaunch.care.tag4"), t("postlaunch.care.tag5")];

  useEffect(() => {
    const sec = secRef.current;
    const el = textRef.current;
    if (!sec || !el) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>(".wr-w"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const update = () => {
      raf = 0;
      if (reduce.matches) {
        spans.forEach((s) => (s.dataset.on = "true"));
        return;
      }
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.25)));
      const lit = Math.floor(progress * spans.length * 1.15);
      spans.forEach((s, i) => (s.dataset.on = i < lit ? "true" : "false"));
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [language]);

  return (
    <section className="s-care" ref={secRef}>
      <div className="s-wrap">
        <p className="wr-text" ref={textRef}>
          {words.map((w, i) => (
            <span
              key={i}
              className={`wr-w${accentWords.has(w) ? " wr-accent" : ""}`}
              data-on="false"
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>

        <div className="s-bento">
          {/* Post-launch care */}
          <article className="bento-card">
            <div className="bento-head">
              <span className="s-eyebrow">{t("postlaunch.care.eyebrow")}</span>
              <h3 className="bento-title">{t("postlaunch.care.title")}</h3>
            </div>
            <div className="bento-visual">
              <div className="care-notes" aria-hidden="true">
                <span className="care-note">
                  <CheckIcon /> {t("postlaunch.care.deploy")}
                </span>
                <span className="care-note">
                  <CheckIcon /> {t("postlaunch.care.tests")}
                </span>
                <span className="care-note">
                  <CheckIcon /> {t("postlaunch.care.backup")}
                </span>
              </div>
              <div className="care-banner" aria-hidden="true">
                <span>Anirudh</span>
              </div>
            </div>
            <div className="bento-tags">
              {careTags.map((tag) => (
                <span key={tag} className="s-tag">
                  {tag}
                </span>
              ))}
            </div>
          </article>

          {/* Marketing Strategy */}
          <article className="bento-card mkt-card">
            <div className="bento-head">
              <span className="s-eyebrow">{t("postlaunch.pipeline.eyebrow")}</span>
              <h3 className="bento-title">
                {t("postlaunch.pipeline.title")}
              </h3>
            </div>
            <div className="mkt-visual">
              <div className="mkt-avatars" aria-hidden="true">
                {LEAD_COLORS.map((c, i) => (
                  <span
                    key={i}
                    className="mkt-av"
                    style={{
                      left: LEAD_POS[i],
                      background: c,
                      color: "#fff",
                      animationDelay: `${i * 0.85}s`,
                    }}
                  >
                    {["AK", "SR", "YM", "LB", "NO"][i]}
                  </span>
                ))}
              </div>
              <svg viewBox="0 0 220 180" className="mkt-funnel" aria-hidden="true">
                <path
                  d="M20 20h180l-62 74v52l-56 26V94L20 20Z"
                  fill="rgba(28,28,28,.06)"
                  stroke="#1c1c1c"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <path d="M34 34h152l-52 62H86L34 34Z" fill="rgba(216,255,32,.5)" />
                <path d="M92 108h56M98 122h40" stroke="rgba(28,28,28,.3)" strokeWidth="4" strokeLinecap="round" />
              </svg>
              <div className="mkt-toasts" aria-hidden="true">
                <span className="mkt-toast">{t("postlaunch.toast1")}</span>
                <span className="mkt-toast">{t("postlaunch.toast2")}</span>
                <span className="mkt-toast">{t("postlaunch.toast3")}</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
