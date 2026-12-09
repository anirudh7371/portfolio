"use client";

import { FormEvent, useState } from "react";
import { ArrowRight } from "./icons";
import { useLanguage } from "./language-provider";

const PHONE_PATTERN = /^[+]?[\d\s().-]{8,20}$/;

export function CallbackForm() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [formStartedAt] = useState(() => Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!PHONE_PATTERN.test(phone.trim())) {
      setError(t("callback.invalidPhone"));
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "callback",
          name: name.trim(),
          phone: phone.trim(),
          website,
          formStartedAt,
        }),
      });

      setIsSubmitting(false);

      if (!response.ok) {
        setError(t("form.error"));
        return;
      }

      setDone(true);
    } catch {
      setIsSubmitting(false);
      setError(t("form.networkError"));
    }
  }

  if (done) {
    return (
      <p className="s-form-msg s-form-msg--ok cb-done" role="status">
        {t("callback.success")}
      </p>
    );
  }

  return (
    <form className="cb-form" onSubmit={onSubmit}>
      <input
        value={name}
        onChange={(e) => {
          setError(null);
          setName(e.target.value);
        }}
        placeholder={t("callback.namePlaceholder")}
        aria-label={t("callback.namePlaceholder")}
        autoComplete="name"
        required
      />
      <input
        type="tel"
        value={phone}
        onChange={(e) => {
          setError(null);
          setPhone(e.target.value);
        }}
        placeholder={t("callback.phonePlaceholder")}
        aria-label={t("callback.phonePlaceholder")}
        autoComplete="tel"
        required
      />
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
      <button type="submit" className="cb-go" disabled={isSubmitting} aria-label={t("callback.submit")}>
        <ArrowRight />
      </button>
      {error ? (
        <p className="s-form-msg s-form-msg--err cb-err" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}
