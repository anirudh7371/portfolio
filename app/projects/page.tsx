"use client";

import "../site.css";
import { SiteShell } from "@/components/site/site-shell";
import { FOLDER_TINTS, FolderCard, projectHref } from "@/components/site/folder-card";
import { ArrowRight } from "@/components/site/icons";
import { useLanguage } from "@/components/site/language-provider";
import { caseStudyProjects } from "@/data/portfolio-content";

const SHOWN = caseStudyProjects.filter((project) => project.shots?.length);
const INDEXED = caseStudyProjects.filter((project) => !project.shots?.length);

export default function ProjectsPage() {
  const { t } = useLanguage();

  return (
    <SiteShell active="/projects">
      <div className="s-wrap">
        <header className="s-page-head">
          <span className="s-eyebrow">{t("projects.eyebrow")}</span>
          <h1>{t("projects.title")}</h1>
          <p className="s-page-sub">{t("projects.subtitle")}</p>
        </header>

        <div className="s-work-grid">
          {SHOWN.map((project, i) => (
            <FolderCard key={project.id} project={project} tint={FOLDER_TINTS[i % FOLDER_TINTS.length]} />
          ))}
        </div>

        <section className="s-more-work">
          <h2 className="s-eyebrow">{t("projects.more")}</h2>
          {INDEXED.map((project, i) => {
            const href = projectHref(project);
            return (
              <article className="svc-row svc-row--simple" key={project.id}>
                <span className="svc-num">{String(i + 1).padStart(2, "0")}</span>
                <div className="svc-col-main">
                  <h3 className="svc-title">{project.title}</h3>
                  <div className="svc-sub">{t(`project.${project.id}.subtitle`)}</div>
                </div>
                <div className="svc-col-side">
                  <p className="svc-desc">
                    {project.year} · {t(`project.${project.id}.metrics`)}
                  </p>
                  <p className="svc-stack-line">{project.tech.join(" · ")}</p>
                </div>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="svc-go"
                    aria-label={`${t("projects.open")}: ${project.title}`}
                  >
                    <ArrowRight />
                  </a>
                ) : null}
              </article>
            );
          })}
        </section>
      </div>
    </SiteShell>
  );
}
