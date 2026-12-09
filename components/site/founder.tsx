"use client";

import {
  ArrowRight,
  CloudIcon,
  DockerIcon,
  FileIcon,
  GithubIcon,
  InIcon,
  LangChainIcon,
  LeetCodeIcon,
  MailIcon,
  NextIcon,
  NodeIcon,
  PostgresIcon,
  PythonIcon,
  ReactIcon,
  TsIcon,
} from "./icons";
import Image from "next/image";
import Link from "next/link";
import { siteMeta } from "@/data/portfolio-content";
import { useLanguage } from "./language-provider";

const SOCIALS = [
  { label: "LinkedIn", Icon: InIcon, href: siteMeta.linkedinUrl },
  { label: "GitHub", Icon: GithubIcon, href: siteMeta.githubUrl },
  { label: "LeetCode", Icon: LeetCodeIcon, href: siteMeta.leetcodeUrl },
  { label: "Email", Icon: MailIcon, href: `mailto:${siteMeta.email}` },
  { label: "Resume", Icon: FileIcon, href: siteMeta.resumeUrl },
];

const TOOLS = [
  { name: "Next.js", Icon: NextIcon },
  { name: "React", Icon: ReactIcon },
  { name: "TypeScript", Icon: TsIcon },
  { name: "Python", Icon: PythonIcon },
  { name: "LangChain", Icon: LangChainIcon },
  { name: "PostgreSQL", Icon: PostgresIcon },
  { name: "Docker", Icon: DockerIcon },
  { name: "Node.js", Icon: NodeIcon },
  { name: "GCP · AWS · Azure", Icon: CloudIcon },
];

export function Founder() {
  const { t } = useLanguage();
  const tiles = [...TOOLS, ...TOOLS];
  return (
    <section className="s-founder" id="about">
      <div className="founder-tail" aria-hidden="true" />
      <div className="s-wrap">
        <div className="s-founder-grid">
          <div>
            <span className="founder-badge">
              <i />
              {t("founder.availability")}
            </span>
            <h2 className="s-founder-h2">
              {t("founder.hello")} <span className="s-hl">Anirudh Sharma</span>
            </h2>
            <p className="founder-role">{t("founder.role")}</p>
            <p className="founder-bio">
              {t("founder.bioLead")} {t("founder.bioDetail")}
            </p>
            <div className="founder-ctas">
              <Link href="/contact" className="s-btn-lime">
                {t("founder.startProject")}
              </Link>
              <Link href="/contact" className="s-arrow-circle" aria-label={t("founder.startProject")}>
                <ArrowRight />
              </Link>
              <a href={siteMeta.resumeUrl} target="_blank" rel="noopener noreferrer" className="s-text-link">
                {t("founder.viewResume")} <ArrowRight />
              </a>
            </div>
            <div className="founder-socials">
              {SOCIALS.map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="founder-soc"
                  aria-label={label}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
          <div className="founder-photo">
            <Image
              src="/images/Image.jpeg"
              alt="Portrait of Anirudh Sharma"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 42vw"
              className="founder-photo-img"
            />
          </div>
        </div>

        <div className="s-tools">
          <div className="s-tools-row">
            <span className="s-tools-label">{t("founder.toolsLabel")}</span>
            <div className="s-tools-mask">
              <div className="s-tools-track">
                {tiles.map(({ name, Icon }, idx) => (
                  <span key={idx} className="s-tool-tile" aria-hidden={idx >= TOOLS.length}>
                    <Icon />
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
