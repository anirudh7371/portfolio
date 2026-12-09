"use client";

import { FormEvent, useEffect, useState } from "react";
import { useAutoCloseMessage } from "@/lib/hooks/useAutoCloseMessage";
import { LoadingSkeleton } from "@/components/loading-skeleton";

type Profile = {
  headline: string;
  subtitle: string;
  heroDescription: string;
  aboutSummary: string;
  aboutDetails: string;
  location: string;
  email: string;
  phone: string;
  resumeUrl: string;
  ctaPrimaryLabel: string;
  ctaPrimaryHref: string;
  ctaSecondaryLabel: string;
  ctaSecondaryHref: string;
};

const initialState: Profile = {
  headline: "",
  subtitle: "",
  heroDescription: "",
  aboutSummary: "",
  aboutDetails: "",
  location: "",
  email: "",
  phone: "",
  resumeUrl: "",
  ctaPrimaryLabel: "",
  ctaPrimaryHref: "",
  ctaSecondaryLabel: "",
  ctaSecondaryHref: "",
};

export function ProfileManager() {
  const [form, setForm] = useState<Profile>(initialState);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Auto-dismiss messages
  useAutoCloseMessage(error, () => setError(null), 5000);
  useAutoCloseMessage(success, () => setSuccess(null), 5000);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      setError(null);
      const response = await fetch("/api/admin/profile");

      if (!response.ok) {
        setError("Failed to load profile.");
        setIsLoading(false);
        return;
      }

      const json = await response.json();
      setForm((json.data as Profile) ?? initialState);
      setIsLoading(false);
    }

    void load();
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setIsSaving(true);

    const response = await fetch("/api/admin/profile", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    setIsSaving(false);

    if (!response.ok) {
      setError("Failed to update profile.");
      return;
    }

    setSuccess("Profile updated successfully.");
  }

  if (isLoading) {
    return <LoadingSkeleton variant="input" count={5} />;
  }

  return (
    <section className="admin-section">
      <h2>Profile Content</h2>

      <form className="admin-form-grid" onSubmit={onSubmit}>
        <label>
          Headline
          <input
            value={form.headline}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, headline: event.target.value }));
            }}
            aria-label="Profile Headline"
            required
          />
        </label>

        <label>
          Subtitle
          <input
            value={form.subtitle}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, subtitle: event.target.value }));
            }}
            aria-label="Profile Subtitle"
            required
          />
        </label>

        <label className="admin-col-span-2">
          Hero Description
          <textarea
            value={form.heroDescription}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, heroDescription: event.target.value }));
            }}
            aria-label="Hero Description"
            rows={4}
            required
          />
        </label>

        <label className="admin-col-span-2">
          About Summary
          <textarea
            value={form.aboutSummary}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, aboutSummary: event.target.value }));
            }}
            aria-label="About Summary"
            rows={3}
            required
          />
        </label>

        <label className="admin-col-span-2">
          About Details
          <textarea
            value={form.aboutDetails}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, aboutDetails: event.target.value }));
            }}
            aria-label="About Details"
            rows={4}
            required
          />
        </label>

        <label>
          Location
          <input
            value={form.location}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, location: event.target.value }));
            }}
            aria-label="Location"
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            value={form.email}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, email: event.target.value }));
            }}
            aria-label="Contact Email"
            required
          />
        </label>

        <label>
          Phone
          <input
            value={form.phone}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, phone: event.target.value }));
            }}
            aria-label="Phone Number"
            required
          />
        </label>

        <label>
          Resume URL
          <input
            value={form.resumeUrl}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, resumeUrl: event.target.value }));
            }}
            aria-label="Resume URL"
            required
          />
        </label>

        <label>
          Primary CTA Label
          <input
            value={form.ctaPrimaryLabel}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, ctaPrimaryLabel: event.target.value }));
            }}
            aria-label="Primary Call-to-Action Button Label"
            required
          />
        </label>

        <label>
          Primary CTA Link
          <input
            value={form.ctaPrimaryHref}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, ctaPrimaryHref: event.target.value }));
            }}
            aria-label="Primary Call-to-Action Link"
            required
          />
        </label>

        <label>
          Secondary CTA Label
          <input
            value={form.ctaSecondaryLabel}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, ctaSecondaryLabel: event.target.value }));
            }}
            aria-label="Secondary Call-to-Action Button Label"
            required
          />
        </label>

        <label>
          Secondary CTA Link
          <input
            value={form.ctaSecondaryHref}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, ctaSecondaryHref: event.target.value }));
            }}
            aria-label="Secondary Call-to-Action Link"
            required
          />
        </label>

        <button 
          className="admin-button" 
          type="submit" 
          disabled={isSaving}
          aria-label={isSaving ? "Saving profile..." : "Save profile changes"}
        >
          {isSaving ? "Saving..." : "Save Profile"}
        </button>
      </form>

      {error ? (
        <p className="admin-error" role="alert" id="profile-error">
          {error}
        </p>
      ) : null}
      {success ? (
        <p className="admin-success" role="status">
          {success}
        </p>
      ) : null}
    </section>
  );
}
