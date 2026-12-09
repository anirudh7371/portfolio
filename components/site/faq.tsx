"use client";

import { useState } from "react";
import { BrandMark, PlusIcon, XIcon } from "./icons";
import { useLanguage } from "./language-provider";

const FAQ_KEYS = ["1", "2", "3", "4", "5"] as const;

export function Faq() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(0);

  return (
    <section className="s-faq" id="faq">
      <div className="s-wrap s-faq-grid">
        <div className="s-faq-sticky">
          <span className="s-eyebrow">{t("faq.eyebrow")}</span>
          <h2 className="s-h2">{t("faq.title")}</h2>
          <p>{t("faq.side")}</p>
        </div>
        <div className="faq-list">
          {FAQ_KEYS.map((key, i) => {
            const isOpen = open === i;
            return (
              <div className="faq-item" key={key} data-open={isOpen}>
                <div className="faq-pocket" aria-hidden="true" />
                <div className="faq-card">
                  <button
                    type="button"
                    className="faq-head"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="faq-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="faq-q">{t(`faq.q${key}`)}</span>
                    <span className="faq-toggle" aria-hidden="true">
                      {isOpen ? <XIcon /> : <PlusIcon />}
                    </span>
                  </button>
                  <div className="faq-body">
                    <div className="faq-body-inner">
                      <div className="faq-answer">
                        <span className="faq-badge">
                          <BrandMark />
                        </span>
                        <p>{t(`faq.a${key}`)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
