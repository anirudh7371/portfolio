"use client";

import { FormEvent } from "react";
import { useAdminForm } from "@/lib/hooks/useAdminForm";
import { useAutoCloseMessage } from "@/lib/hooks/useAutoCloseMessage";
import { LoadingSkeleton } from "@/components/loading-skeleton";

type Skill = {
  id: string;
  name: string;
  category: string;
  level: number;
};

type SkillForm = {
  name: string;
  category: string;
  level: number;
  displayOrder: number;
};

const initialForm: SkillForm = {
  name: "",
  category: "AI/ML",
  level: 80,
  displayOrder: 0,
};

export function SkillsManager() {
  const { items: skills, form, setForm, isLoading, error, setError, reload } =
    useAdminForm<Skill, SkillForm>({
      endpoint: "/api/admin/skills",
      initialForm,
    });

  // Auto-dismiss error messages
  useAutoCloseMessage(error, () => setError(null), 5000);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const response = await fetch("/api/admin/skills", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (!response.ok) {
      setError("Failed to create skill.");
      return;
    }

    setForm(initialForm);
    await reload();
  }

  async function onDelete(id: string) {
    setError(null);
    const response = await fetch(`/api/admin/skills/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      setError("Failed to delete skill.");
      return;
    }

    await reload();
  }

  return (
    <section className="admin-section">
      <h2>Skills</h2>

      <form className="admin-form-grid" onSubmit={onSubmit}>
        <label>
          Name
          <input
            value={form.name}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, name: event.target.value }));
            }}
            aria-label="Skill Name"
            required
          />
        </label>

        <label>
          Category
          <input
            value={form.category}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, category: event.target.value }));
            }}
            aria-label="Skill Category"
            required
          />
        </label>

        <label>
          Level (0-100)
          <input
            type="number"
            min={0}
            max={100}
            value={form.level}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({
                ...prev,
                level: Number(event.target.value) || 0,
              }));
            }}
            aria-label="Skill Level"
            required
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

        <button type="submit" className="admin-button" aria-label="Add new skill">
          Add Skill
        </button>
      </form>

      {error ? (
        <p className="admin-error" role="alert" id="skills-error">
          {error}
        </p>
      ) : null}

      {isLoading ? <LoadingSkeleton variant="row" count={3} /> : null}

      {!isLoading && skills.length > 0 ? (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Level</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {skills.map((skill) => (
                <tr key={skill.id}>
                  <td>{skill.name}</td>
                  <td>{skill.category}</td>
                  <td>{skill.level}</td>
                  <td>
                    <button
                      type="button"
                      className="admin-button admin-button-danger"
                      onClick={() => onDelete(skill.id)}
                      aria-label={`Delete ${skill.name} skill`}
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

      {!isLoading && skills.length === 0 ? (
        <p className="admin-empty-state">No skills yet. Create your first one above.</p>
      ) : null}
    </section>
  );
}
