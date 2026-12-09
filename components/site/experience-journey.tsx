"use client";

import { useRef } from "react";
import type { CareerRung } from "@/data/portfolio-content";
import { PaperPlane, useFlightPath } from "./flight-path";
import { useLanguage } from "./language-provider";

const KIND_KEYS: Record<CareerRung["kind"], string> = {
  Education: "kind.education",
  "R&D": "kind.rd",
  "AI Engineering": "kind.ai",
  "Enterprise SWE": "kind.enterprise",
  Freelance: "kind.freelance",
};

const EXPERIENCE_PATH =
  "M600 0 C 600 105 300 90 240 190 C 180 290 470 320 410 440 C 350 560 105 560 155 700 C 205 840 610 735 675 860 C 740 985 1015 920 1035 1055 C 1055 1190 710 1190 655 1320 C 600 1450 355 1405 325 1525 C 295 1645 600 1690 600 1900";

export function ExperienceJourney({ rungs }: { rungs: CareerRung[] }) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const coreRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);

  useFlightPath({ sectionRef, pathRef: coreRef, glowRef, planeRef });

  return (
    <section className="xp-journey" ref={sectionRef} aria-label="Career journey">
      <div className="xp-path-wrap" aria-hidden="true">
        <svg viewBox="0 0 1200 1900" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
          <path className="xp-path-base" d={EXPERIENCE_PATH} />
          <path ref={glowRef} className="xp-path-glow" d={EXPERIENCE_PATH} />
          <path ref={coreRef} className="xp-path-core" d={EXPERIENCE_PATH} />
        </svg>
      </div>

      <div className="flight-plane-layer" aria-hidden="true">
        <svg viewBox="0 0 1200 1900" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
          <PaperPlane planeRef={planeRef} />
        </svg>
      </div>

      <div className="xp-steps">
        {rungs.map((rung, index) => (
          <article className={`xp-step${index % 2 === 1 ? " xp-step--r" : ""}`} key={rung.id}>
            <div className="xp-meta">
              <span>{rung.timeframe}</span>
              <span>{t(KIND_KEYS[rung.kind])}</span>
            </div>
            <h2>{t(`xp.${rung.id}.title`)}</h2>
            <p className="xp-org">{rung.organization}</p>
            <p className="xp-impact">{t(`xp.${rung.id}.impact`)}</p>
            <p className="xp-summary">{t(`xp.${rung.id}.summary`)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
