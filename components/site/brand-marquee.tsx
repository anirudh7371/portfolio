"use client";

import { clientBrands } from "@/data/portfolio-content";
import { useLanguage } from "./language-provider";

export function BrandMarquee() {
  const { t } = useLanguage();
  const track = [...clientBrands, ...clientBrands];
  return (
    <section className="s-brands" aria-label="Brands">
      <div className="s-wrap s-brands-row">
        <p className="s-brands-label">{t("brands.label")}</p>
        <div className="s-brands-mask">
          <div className="s-marquee-track">
            {track.map((brand, idx) => (
              <span
                key={`${brand.name}-${idx}`}
                className={`s-brand-mark ${brand.marqueeClass ?? ""}`}
                aria-hidden={idx >= clientBrands.length}
              >
                {brand.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
