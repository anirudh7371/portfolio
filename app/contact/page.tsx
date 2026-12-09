"use client";

import "../site.css";
import { SiteShell } from "@/components/site/site-shell";
import { ContactForm } from "@/components/site/contact-form";
import { FileIcon, GithubIcon, InIcon, LeetCodeIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/site/icons";
import { CallbackForm } from "@/components/site/callback-form";
import { useLanguage } from "@/components/site/language-provider";
import { siteMeta } from "@/data/portfolio-content";

const SOCIALS = [
  { label: "LinkedIn", Icon: InIcon, href: siteMeta.linkedinUrl },
  { label: "GitHub", Icon: GithubIcon, href: siteMeta.githubUrl },
  { label: "LeetCode", Icon: LeetCodeIcon, href: siteMeta.leetcodeUrl },
  { label: "Resume", Icon: FileIcon, href: siteMeta.resumeUrl },
];

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <SiteShell active="/contact">
      <div className="s-wrap">
        <header className="s-page-head">
          <span className="s-eyebrow">{t("contact.eyebrow")}</span>
          <h1>{t("contact.title")}</h1>
          <p className="s-page-sub">{t("contact.subtitle")}</p>
        </header>

        <div className="contact-card">
          <div className="contact-info">
            <h2>{t("contact.direct")}</h2>
            <p>{t("contact.directBody")}</p>
            <ul className="contact-list">
              <li>
                <a href={`mailto:${siteMeta.email}`}>
                  <MailIcon /> {siteMeta.email}
                </a>
              </li>
              <li>
                <a href={`tel:${siteMeta.phone.replace(/\s/g, "")}`}>
                  <PhoneIcon /> {siteMeta.phone}
                </a>
              </li>
              <li>
                <span>
                  <MapPinIcon /> {siteMeta.location}
                </span>
              </li>
            </ul>
            <div className="contact-actions">
              <a
                className="contact-wa"
                href={`https://wa.me/${siteMeta.whatsappNumber}?text=${encodeURIComponent(t("contact.waPrefill"))}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                <span>{t("contact.whatsapp")}</span>
              </a>
              <div className="contact-callback">
                <span className="contact-callback-label">{t("contact.callback")}</span>
                <CallbackForm />
              </div>
            </div>
            <div className="contact-socials">
              {SOCIALS.map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="founder-soc"
                  aria-label={label}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </SiteShell>
  );
}
