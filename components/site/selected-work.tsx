"use client";

import Link from "next/link";
import { ArrowUpRight, BrandMark } from "./icons";
import { FOLDER_TINTS, FolderCard } from "./folder-card";
import { caseStudyProjects } from "@/data/portfolio-content";
import { useLanguage } from "./language-provider";

const PROJECTS = caseStudyProjects.filter((project) => project.shots?.length).slice(0, 4);

export function SelectedWork() {
  const { t } = useLanguage();
  return (
    <section className="s-work" id="work">
      <div className="s-wrap">
        <div className="s-sec-head">
          <div>
            <span className="s-eyebrow">
              <BrandMark className="s-mark-spin" />
              {t("selected.eyebrow")}
            </span>
            <h2 className="s-h2" style={{ marginTop: 18 }}>
              {t("selected.title")}
            </h2>
          </div>
          <div className="s-sec-head-side">
            <p>
              {t("selected.side")}
            </p>
            <Link href="/projects" className="s-text-link" style={{ color: "var(--s-forest)" }}>
              {t("selected.viewAll")} <ArrowUpRight />
            </Link>
          </div>
        </div>
        <div className="s-work-grid">
          {PROJECTS.map((project, i) => (
            <FolderCard key={project.id} project={project} tint={FOLDER_TINTS[i % FOLDER_TINTS.length]} />
          ))}
        </div>
      </div>
    </section>
  );
}
