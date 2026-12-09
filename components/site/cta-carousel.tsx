"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "./icons";
import Image from "next/image";
import { caseStudyProjects, clientBrands } from "@/data/portfolio-content";
import { useLanguage } from "./language-provider";

const CARDS = caseStudyProjects.flatMap((project) => {
  const shot = project.shots?.[2];
  return shot ? [{ id: project.id, ...shot }] : [];
});

const AV_COLORS = ["#0f766e", "#6d28d9", "#e11d48", "#1d4ed8", "#b45309"];
const AVATAR_BRANDS = clientBrands.slice(0, AV_COLORS.length);

export function CtaCarousel() {
  const { t } = useLanguage();
  const [phrase, setPhrase] = useState(0);
  const phrases = [t("cta.word1"), t("cta.word2"), t("cta.word3"), t("cta.word4")];
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  // rotating typed phrase
  useEffect(() => {
    const id = window.setInterval(() => setPhrase((v) => (v + 1) % 4), 2600);
    return () => window.clearInterval(id);
  }, []);

  // curved marquee: translate + per-card perspective transform
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    let x = 0;
    let raf = 0;
    const speed = 0.55;

    const tick = () => {
      const first = cardsRef.current[0];
      const repeat = cardsRef.current[CARDS.length];
      const loop = first && repeat ? repeat.offsetLeft - first.offsetLeft : track.scrollWidth / 3;
      const vw = viewport.clientWidth;
      const center = vw / 2;
      x -= speed;
      if (-x >= loop) x += loop;
      track.style.transform = `translateX(${x}px)`;

      const vr = viewport.getBoundingClientRect();
      for (const card of cardsRef.current) {
        if (!card) continue;
        const r = card.getBoundingClientRect();
        const t = Math.max(-1, Math.min(1, (r.left + r.width / 2 - vr.left - center) / center));
        card.style.transform = `rotateY(${-t * 42}deg) translateZ(${-Math.abs(t) * 170}px) scale(${1 - Math.abs(t) * 0.16})`;
      }
      raf = window.requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      window.cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = window.requestAnimationFrame(tick);
    });
    io.observe(viewport);
    return () => {
      io.disconnect();
      window.cancelAnimationFrame(raf);
    };
  }, []);

  const cards = [...CARDS, ...CARDS, ...CARDS];

  return (
    <section className="s-cta" id="contact">
      <div className="s-wrap">
        <div className="cta-card">
          <span className="cta-pill">
            <span className="cta-avs" aria-hidden="true">
              {AVATAR_BRANDS.map((brand, i) => (
                <i key={brand.name} style={{ background: AV_COLORS[i] }}>
                  {brand.initials}
                </i>
              ))}
            </span>
            {clientBrands.length}+ {t("cta.pill")}
          </span>
          <h2 className="cta-h2">
            {t("cta.heading")}
            <br />
            {t("cta.headingPrefix")}{" "}
            <span className="cta-lime" key={phrase}>
              <span className="cta-word">{phrases[phrase]}</span>
            </span>
            <span className="cta-cursor" aria-hidden="true" />
          </h2>
          <p className="cta-sub">
            {t("cta.sub")}
          </p>
          <div className="cta-actions">
            <Link href="/contact" className="s-btn-lime">
              {t("cta.startProject")}
            </Link>
            <Link href="/contact" className="s-arrow-circle" aria-label={t("cta.startProject")}>
              <ArrowRight />
            </Link>
            <a href="mailto:anirudh7371@gmail.com" className="s-text-link cta-msg">
              {t("cta.sendMessage")} <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>

      <div className="curve-section">
        <div className="curve-stage">
          <div className="curve-viewport" ref={viewportRef}>
            <div className="curve-track" ref={trackRef}>
              {cards.map((c, i) => (
                <div
                  key={i}
                  className="curve-card"
                  ref={(el) => {
                    cardsRef.current[i] = el;
                  }}
                >
                  <Image
                    src={c.src}
                    alt=""
                    fill
                    sizes="480px"
                    style={{
                      objectFit: "cover",
                      objectPosition: c.focus,
                      transformOrigin: c.focus,
                      transform: c.zoom ? `scale(${c.zoom})` : undefined,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="curve-fade curve-fade--l" aria-hidden="true" />
          <div className="curve-fade curve-fade--r" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
