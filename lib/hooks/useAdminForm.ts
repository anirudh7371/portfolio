import { useCallback, useEffect, useState } from 'react';

export interface UseAdminFormOptions<T, F> {
  endpoint: string;
  initialForm: F;
  onSuccess?: (items: T[]) => void;
  onError?: (error: string) => void;
}

export interface UseAdminFormReturn<T, F> {
  items: T[];
  form: F;
  setForm: React.Dispatch<React.SetStateAction<F>>;
  isLoading: boolean;
  error: string | null;
  setError: (error: string | null) => void;
  reload: () => Promise<void>;
}

/**
 * Reusable hook for admin CRUD forms
 * Handles loading, error state, and form submission patterns
 */
export function useAdminForm<T, F>(
  options: UseAdminFormOptions<T, F>
): UseAdminFormReturn<T, F> {
  const [items, setItems] = useState<T[]>([]);
  const [form, setForm] = useState<F>(options.initialForm);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(options.endpoint);
      if (!response.ok) {
        throw new Error(`Failed to load data from ${options.endpoint}`);
      }
      const json = await response.json();
      const data = json.data ?? [];
      setItems(data);
      options.onSuccess?.(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError(errorMessage);
      options.onError?.(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [options]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return {
    items,
    form,
    setForm,
    isLoading,
    error,
    setError,
    reload,
  };
}
