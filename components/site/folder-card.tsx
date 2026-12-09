"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "./icons";
import { useLanguage } from "./language-provider";
import type { CaseStudyProject } from "@/data/portfolio-content";

export type FolderTint = "teal" | "violet" | "coral" | "blue";

const TINTS: Record<FolderTint, { css: string; glow: string }> = {
  teal: { css: "rgba(20, 184, 166, 0.18)", glow: "rgba(20, 184, 166, 0.3)" },
  violet: { css: "rgba(124, 58, 237, 0.15)", glow: "rgba(124, 58, 237, 0.28)" },
  coral: { css: "rgba(244, 63, 94, 0.14)", glow: "rgba(244, 63, 94, 0.26)" },
  blue: { css: "rgba(37, 99, 235, 0.14)", glow: "rgba(37, 99, 235, 0.26)" },
};

export const FOLDER_TINTS: FolderTint[] = ["blue", "teal", "violet", "coral"];

const SLOTS = ["l", "r", "c"] as const;

export function projectHref(project: CaseStudyProject) {
  return project.liveUrl ?? project.githubUrl;
}

export function FolderCard({ project, tint }: { project: CaseStudyProject; tint: FolderTint }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        io.disconnect();
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const href = projectHref(project);
  const isClient = project.category === "Client Work";
  const liveHost = isClient && project.liveUrl ? new URL(project.liveUrl).hostname.replace(/^www\./, "") : null;

  return (
    <article className="fc-card" ref={ref} data-inview={inView}>
      <div className="fc-stage">
        <div className="fc-peeks" aria-hidden="true">
          {(project.shots ?? []).slice(0, 3).map((shot, i) => (
            <div className={`fc-peek fc-peek--${SLOTS[i]}`} key={i}>
              <Image
                src={shot.src}
                alt=""
                fill
                sizes={shot.zoom && shot.zoom > 1.5 ? "(max-width: 860px) 130vw, 720px" : "(max-width: 860px) 70vw, 420px"}
                style={{
                  objectPosition: shot.focus,
                  transformOrigin: shot.focus,
                  transform: shot.zoom ? `scale(${shot.zoom})` : undefined,
                }}
              />
            </div>
          ))}
        </div>
        <div
          className="fc-pocket"
          style={{ ["--fc-tint" as string]: TINTS[tint].css, ["--fc-glow" as string]: TINTS[tint].glow }}
        />
        <div className="fc-body">
          <div>
            <h3 className="fc-title">{project.title}</h3>
            <p className="fc-sub">{t(`project.${project.id}.subtitle`)}</p>
            <p className="fc-year">
              {isClient ? <span className="fc-client">{t("category.clientWork")}</span> : null}
              <span>{project.year}</span>
              {liveHost ? (
                <span>{liveHost}</span>
              ) : !isClient ? (
                <span>{t(`project.${project.id}.metrics`)}</span>
              ) : null}
            </p>
          </div>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="fc-go"
              aria-label={`${t("projects.open")}: ${project.title}`}
            >
              <ArrowUpRight />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
