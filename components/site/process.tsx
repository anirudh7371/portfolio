"use client";

import { useRef } from "react";
import { BrandMark } from "./icons";
import { PaperPlane, useFlightPath } from "./flight-path";
import { useLanguage } from "./language-provider";

const PROCESS_PATH =
  "M600 0 C 600 90 340 70 270 150 C 200 230 410 290 340 380 C 270 470 90 500 160 610 C 230 720 610 650 690 760 C 770 870 1010 820 1035 930 C 1060 1040 760 1050 600 1160";

const STEP_KEYS = ["step1", "step2", "step3", "step4"] as const;

export function Process() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const coreRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);

  useFlightPath({ sectionRef, pathRef: coreRef, glowRef, planeRef });

  return (
    <section className="s-process" id="process" ref={sectionRef}>
      <div className="s-process-head">
        <span className="s-eyebrow">
          <BrandMark style={{ width: 30, height: 30, color: "var(--s-lime)" }} />
          {t("process.eyebrow")}
        </span>
        <h2 className="s-h2">{t("process.title")}</h2>
      </div>

      <div className="s-process-stage">
        <div className="pi-path-wrap" aria-hidden="true">
          <svg viewBox="0 0 1200 1160" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
            <path className="pi-path-base" d={PROCESS_PATH} />
            <path ref={glowRef} className="pi-path-glow" d={PROCESS_PATH} />
            <path ref={coreRef} className="pi-path-core" d={PROCESS_PATH} />
          </svg>
        </div>

        <div className="flight-plane-layer" aria-hidden="true">
          <svg viewBox="0 0 1200 1160" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
            <PaperPlane planeRef={planeRef} />
          </svg>
        </div>

        <div className="pi-steps">
          {STEP_KEYS.map((key, i) => (
            <article className={`pi-step${i % 2 === 1 ? " pi-step--r" : ""}`} key={key}>
              <span className="pi-step-num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="pi-step-title">{t(`process.${key}.title`)}</h3>
              <p className="pi-step-desc">{t(`process.${key}.desc`)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
