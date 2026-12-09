"use client";

import { FormEvent } from "react";
import { useAdminForm } from "@/lib/hooks/useAdminForm";
import { useAutoCloseMessage } from "@/lib/hooks/useAutoCloseMessage";
import { LoadingSkeleton } from "@/components/loading-skeleton";

type Experience = {
  id: string;
  title: string;
  organization: string;
  startDate: string;
  endDate: string | null;
  summary: string;
  achievements: string[];
};

type ExperienceForm = {
  title: string;
  organization: string;
  startDate: string;
  endDate: string;
  summary: string;
  achievements: string;
  displayOrder: number;
};

const initialForm: ExperienceForm = {
  title: "",
  organization: "",
  startDate: "",
  endDate: "",
  summary: "",
  achievements: "",
  displayOrder: 0,
};

export function ExperienceManager() {
  const { items, form, setForm, isLoading, error, setError, reload } =
    useAdminForm<Experience, ExperienceForm>({
      endpoint: "/api/admin/experience",
      initialForm,
    });

  // Auto-dismiss error messages
  useAutoCloseMessage(error, () => setError(null), 5000);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const response = await fetch("/api/admin/experience", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: form.title,
        organization: form.organization,
        startDate: new Date(form.startDate).toISOString(),
        endDate: form.endDate ? new Date(form.endDate).toISOString() : null,
        summary: form.summary,
        achievements: form.achievements
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        displayOrder: form.displayOrder,
      }),
    });

    if (!response.ok) {
      setError("Failed to create experience entry.");
      return;
    }

    setForm(initialForm);
    await reload();
  }

  async function onDelete(id: string) {
    setError(null);
    const response = await fetch(`/api/admin/experience/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      setError("Failed to delete experience entry.");
      return;
    }

    await reload();
  }

  return (
    <section className="admin-section">
      <h2>Experience</h2>

      <form className="admin-form-grid" onSubmit={onSubmit}>
        <label>
          Role / Title
          <input
            value={form.title}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, title: event.target.value }));
            }}
            aria-label="Role or Title"
            required
          />
        </label>

        <label>
          Organization
          <input
            value={form.organization}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, organization: event.target.value }));
            }}
            aria-label="Organization Name"
            required
          />
        </label>

        <label>
          Start Date
          <input
            type="date"
            value={form.startDate}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, startDate: event.target.value }));
            }}
            aria-label="Start Date"
            required
          />
        </label>

        <label>
          End Date (optional)
          <input
            type="date"
            value={form.endDate}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, endDate: event.target.value }));
            }}
            aria-label="End Date"
          />
        </label>

        <label>
          Display Order
          <input
            type="number"
            min={0}
            value={form.displayOrder}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({
                ...prev,
                displayOrder: Number(event.target.value) || 0,
              }));
            }}
            aria-label="Display Order"
          />
        </label>

        <label className="admin-col-span-2">
          Summary
          <textarea
            rows={3}
            value={form.summary}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, summary: event.target.value }));
            }}
            aria-label="Experience Summary"
            required
          />
        </label>

        <label className="admin-col-span-2">
          Highlights (one per line)
          <textarea
            rows={4}
            value={form.achievements}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, achievements: event.target.value }));
            }}
            aria-label="Experience Highlights"
            required
          />
        </label>

        <button type="submit" className="admin-button" aria-label="Add new experience entry">
          Add Experience
        </button>
      </form>

      {error ? (
        <p className="admin-error" role="alert" id="experience-error">
          {error}
        </p>
      ) : null}

      {isLoading ? <LoadingSkeleton variant="row" count={3} /> : null}

      {!isLoading && items.length > 0 ? (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Role</th>
                <th>Organization</th>
                <th>Start</th>
                <th>End</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.organization}</td>
                  <td>{new Date(item.startDate).toLocaleDateString()}</td>
                  <td>
                    {item.endDate ? new Date(item.endDate).toLocaleDateString() : "Present"}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="admin-button admin-button-danger"
                      onClick={() => onDelete(item.id)}
                      aria-label={`Delete ${item.title} at ${item.organization}`}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {!isLoading && items.length === 0 ? (
        <p className="admin-empty-state">No experience entries yet. Create your first one above.</p>
      ) : null}
    </section>
  );
}
