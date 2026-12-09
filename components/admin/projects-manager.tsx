"use client";

import { FormEvent, useEffect, useState } from "react";
import { useAdminForm } from "@/lib/hooks/useAdminForm";
import { useAutoCloseMessage } from "@/lib/hooks/useAutoCloseMessage";
import { LoadingSkeleton } from "@/components/loading-skeleton";

type Skill = {
  id: string;
  name: string;
};

type AdminProject = {
  id: string;
  title: string;
  slug: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  featured: boolean;
  skills: Array<{ skill: Skill }>;
};

type ProjectFormState = {
  title: string;
  slug: string;
  summary: string;
  description: string;
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  displayOrder: number;
  skillIds: string[];
};

const initialState: ProjectFormState = {
  title: "",
  slug: "",
  summary: "",
  description: "",
  githubUrl: "",
  liveUrl: "",
  featured: false,
  status: "DRAFT",
  displayOrder: 0,
  skillIds: [],
};

export function ProjectsManager() {
  const { items: projects, form, setForm, isLoading, error, setError, reload } =
    useAdminForm<AdminProject, ProjectFormState>({
      endpoint: "/api/admin/projects",
      initialForm: initialState,
    });

  const [skills, setSkills] = useState<Skill[]>([]);
  const [isLoadingSkills, setIsLoadingSkills] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Auto-dismiss error messages
  useAutoCloseMessage(error, () => setError(null), 5000);

  // Load skills in addition to projects
  useEffect(() => {
    async function loadSkills() {
      try {
        const response = await fetch("/api/admin/skills");
        if (response.ok) {
          const json = await response.json();
          setSkills(json.data ?? []);
        }
      } finally {
        setIsLoadingSkills(false);
      }
    }

    void loadSkills();
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const response = await fetch("/api/admin/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...form,
        liveUrl: form.liveUrl || null,
      }),
    });

    setIsSubmitting(false);

    if (!response.ok) {
      setError("Failed to create project.");
      return;
    }

    setForm(initialState);
    await reload();
  }

  async function onDelete(id: string) {
    setError(null);
    const response = await fetch(`/api/admin/projects/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      setError("Failed to delete project.");
      return;
    }

    await reload();
  }

  async function updateStatus(
    id: string,
    status: "DRAFT" | "PUBLISHED" | "ARCHIVED",
  ) {
    setError(null);
    const response = await fetch(`/api/admin/projects/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      setError("Failed to update project status.");
      return;
    }

    await reload();
  }

  return (
    <section className="admin-section">
      <h2>Projects</h2>
      <p>Create, publish, and retire project entries shown on the public site.</p>

      <form className="admin-form-grid" onSubmit={onSubmit}>
        <label>
          Title
          <input
            value={form.title}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, title: event.target.value }));
            }}
            aria-label="Project Title"
            required
          />
        </label>

        <label>
          Slug
          <input
            value={form.slug}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, slug: event.target.value }));
            }}
            aria-label="Project Slug"
            required
          />
        </label>

        <label>
          GitHub URL
          <input
            value={form.githubUrl}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, githubUrl: event.target.value }));
            }}
            aria-label="GitHub Repository URL"
            required
          />
        </label>

        <label>
          Live URL (optional)
          <input
            value={form.liveUrl}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, liveUrl: event.target.value }));
            }}
            aria-label="Live Project URL"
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

        <label>
          Status
          <select
            value={form.status}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({
                ...prev,
                status: event.target.value as ProjectFormState["status"],
              }));
            }}
            aria-label="Project Status"
          >
            <option value="DRAFT">DRAFT</option>
            <option value="PUBLISHED">PUBLISHED</option>
            <option value="ARCHIVED">ARCHIVED</option>
          </select>
        </label>

        <label className="admin-checkbox-field">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, featured: event.target.checked }));
            }}
            aria-label="Mark as featured"
          />
          Featured
        </label>

        <label className="admin-col-span-2">
          Summary
          <textarea
            value={form.summary}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, summary: event.target.value }));
            }}
            aria-label="Project Summary"
            rows={3}
            required
          />
        </label>

        <label className="admin-col-span-2">
          Description
          <textarea
            value={form.description}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, description: event.target.value }));
            }}
            aria-label="Project Description"
            rows={4}
            required
          />
        </label>

        <fieldset className="admin-col-span-2 admin-fieldset">
          <legend>Associated Skills</legend>
          <div className="admin-checkbox-grid">
            {isLoadingSkills ? (
              <p>Loading skills...</p>
            ) : (
              skills.map((skill) => (
                <label key={skill.id}>
                  <input
                    type="checkbox"
                    checked={form.skillIds.includes(skill.id)}
                    onChange={(event) => {
                      setError(null);
                      setForm((prev) => ({
                        ...prev,
                        skillIds: event.target.checked
                          ? [...prev.skillIds, skill.id]
                          : prev.skillIds.filter((item) => item !== skill.id),
                      }));
                    }}
                    aria-label={`Include ${skill.name} skill`}
                  />
                  {skill.name}
                </label>
              ))
            )}
          </div>
        </fieldset>

        <button 
          className="admin-button" 
          type="submit" 
          disabled={isSubmitting}
          aria-label={isSubmitting ? "Saving project..." : "Create new project"}
        >
          {isSubmitting ? "Saving..." : "Create Project"}
        </button>
      </form>

      {error ? (
        <p className="admin-error" role="alert" id="projects-error">
          {error}
        </p>
      ) : null}

      {isLoading ? <LoadingSkeleton variant="row" count={3} /> : null}

      {!isLoading && projects.length > 0 ? (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Featured</th>
                <th>Tech</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id}>
                  <td>{project.title}</td>
                  <td>{project.status}</td>
                  <td>{project.featured ? "Yes" : "No"}</td>
                  <td>
                    {project.skills.map((entry) => entry.skill.name).join(", ")}
                  </td>
                  <td className="admin-action-cell">
                    <button
                      type="button"
                      className="admin-button admin-button-ghost"
                      onClick={() => updateStatus(project.id, "PUBLISHED")}
                      aria-label={`Publish ${project.title}`}
                    >
                      Publish
                    </button>
                    <button
                      type="button"
                      className="admin-button admin-button-ghost"
                      onClick={() => updateStatus(project.id, "ARCHIVED")}
                      aria-label={`Archive ${project.title}`}
                    >
                      Archive
                    </button>
                    <button
                      type="button"
                      className="admin-button admin-button-danger"
                      onClick={() => onDelete(project.id)}
                      aria-label={`Delete ${project.title}`}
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

      {!isLoading && projects.length === 0 ? (
        <p className="admin-empty-state">No projects yet. Create your first one above.</p>
      ) : null}
    </section>
  );
}
