"use client";

import { FormEvent } from "react";
import { useAdminForm } from "@/lib/hooks/useAdminForm";
import { useAutoCloseMessage } from "@/lib/hooks/useAutoCloseMessage";
import { LoadingSkeleton } from "@/components/loading-skeleton";

type Service = {
  id: string;
  title: string;
  description: string;
  pricingModel: string;
  availability: "OPEN" | "LIMITED" | "CLOSED";
};

type FormState = {
  title: string;
  description: string;
  pricingModel: string;
  availability: "OPEN" | "LIMITED" | "CLOSED";
  displayOrder: number;
};

const initialState: FormState = {
  title: "",
  description: "",
  pricingModel: "Project-based",
  availability: "OPEN",
  displayOrder: 0,
};

export function ServicesManager() {
  const { items: services, form, setForm, isLoading, error, setError, reload } =
    useAdminForm<Service, FormState>({
      endpoint: "/api/admin/services",
      initialForm: initialState,
    });

  // Auto-dismiss error messages
  useAutoCloseMessage(error, () => setError(null), 5000);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const response = await fetch("/api/admin/services", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (!response.ok) {
      setError("Failed to create service.");
      return;
    }

    setForm(initialState);
    await reload();
  }

  async function onDelete(id: string) {
    setError(null);
    const response = await fetch(`/api/admin/services/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      setError("Failed to delete service.");
      return;
    }

    await reload();
  }

  return (
    <section className="admin-section">
      <h2>Services</h2>

      <form className="admin-form-grid" onSubmit={onSubmit}>
        <label>
          Title
          <input
            value={form.title}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, title: event.target.value }));
            }}
            aria-label="Service Title"
            required
          />
        </label>

        <label>
          Pricing Model
          <input
            value={form.pricingModel}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, pricingModel: event.target.value }));
            }}
            aria-label="Pricing Model"
            required
          />
        </label>

        <label>
          Availability
          <select
            value={form.availability}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({
                ...prev,
                availability: event.target.value as FormState["availability"],
              }));
            }}
            aria-label="Service Availability"
          >
            <option value="OPEN">OPEN</option>
            <option value="LIMITED">LIMITED</option>
            <option value="CLOSED">CLOSED</option>
          </select>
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
          Description
          <textarea
            value={form.description}
            onChange={(event) => {
              setError(null);
              setForm((prev) => ({ ...prev, description: event.target.value }));
            }}
            aria-label="Service Description"
            rows={4}
            required
          />
        </label>

        <button type="submit" className="admin-button" aria-label="Add new service">
          Add Service
        </button>
      </form>

      {error ? (
        <p className="admin-error" role="alert" id="services-error">
          {error}
        </p>
      ) : null}

      {isLoading ? <LoadingSkeleton variant="row" count={3} /> : null}

      {!isLoading && services.length > 0 ? (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Pricing</th>
                <th>Availability</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id}>
                  <td>{service.title}</td>
                  <td>{service.pricingModel}</td>
                  <td>{service.availability}</td>
                  <td>
                    <button
                      type="button"
                      className="admin-button admin-button-danger"
                      onClick={() => onDelete(service.id)}
                      aria-label={`Delete ${service.title} service`}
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

      {!isLoading && services.length === 0 ? (
        <p className="admin-empty-state">No services yet. Create your first one above.</p>
      ) : null}
    </section>
  );
}
