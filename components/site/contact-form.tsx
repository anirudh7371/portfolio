"use client";

import { FormEvent, useState } from "react";
import { ArrowRight } from "./icons";
import { useLanguage } from "./language-provider";

const initialForm = {
  name: "",
  email: "",
  projectCategory: "fullstack",
  message: "",
};

const PROJECT_OPTIONS = ["fullstack", "ai", "data", "cloud", "role"] as const;

export function ContactForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState(initialForm);
  const [website, setWebsite] = useState("");
  const [formStartedAt] = useState(() => Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: `Inquiry: ${t(`form.option.${form.projectCategory}`)}`,
          message: form.message,
          website,
          formStartedAt,
        }),
      });

      setIsSubmitting(false);

      if (!response.ok) {
        setError(t("form.error"));
        return;
      }

      setSuccess(t("form.success"));
      setForm(initialForm);
    } catch {
      setIsSubmitting(false);
      setError(t("form.networkError"));
    }
  }

  const set = (k: keyof typeof initialForm) => (
    e: { target: { value: string } },
  ) => {
    setError(null);
    setForm((p) => ({ ...p, [k]: e.target.value }));
  };

  return (
    <form className="s-form" onSubmit={onSubmit}>
      <label className="s-field">
        <span>{t("form.name")}</span>
        <input
          value={form.name}
          onChange={set("name")}
          placeholder="Anirudh Sharma"
          aria-label={t("form.name")}
          required
        />
      </label>

      <label className="s-field">
        <span>{t("form.email")}</span>
        <input
          type="email"
          value={form.email}
          onChange={set("email")}
          placeholder="anirudh@company.com"
          aria-label={t("form.email")}
          required
        />
      </label>

      <label className="hp-field" aria-hidden="true">
        Website
        <input
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          aria-hidden="true"
        />
      </label>

      <label className="s-field">
        <span>{t("form.projectScope")}</span>
        <select value={form.projectCategory} onChange={set("projectCategory")} aria-label={t("form.projectScope")}>
          {PROJECT_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {t(`form.option.${option}`)}
            </option>
          ))}
        </select>
      </label>

      <label className="s-field">
        <span>{t("form.requirements")}</span>
        <textarea
          value={form.message}
          onChange={set("message")}
          placeholder={t("form.messagePlaceholder")}
          aria-label={t("form.requirements")}
          required
        />
      </label>

      <div style={{ display: "flex", alignItems: "center", gap: 2, marginTop: 6 }}>
        <button type="submit" className="s-btn-lime" disabled={isSubmitting}>
          {isSubmitting ? t("form.sending") : t("form.submit")}
        </button>
        <button type="submit" className="s-arrow-circle" disabled={isSubmitting} aria-label={t("form.submit")}>
          <ArrowRight />
        </button>
        <span
          className="s-form-hint"
          style={{
            marginLeft: "auto",
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: 11,
            letterSpacing: "0.08em",
            color: "rgba(255,255,255,.45)",
          }}
        >
          {t("form.replyTime")}
        </span>
      </div>

      {error ? (
        <p className="s-form-msg s-form-msg--err" role="alert">
          {error}
        </p>
      ) : null}
      {success ? (
        <p className="s-form-msg s-form-msg--ok" role="status">
          {success}
        </p>
      ) : null}
    </form>
  );
}
