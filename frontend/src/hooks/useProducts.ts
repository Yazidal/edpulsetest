import { useCallback, useState } from "react";
import type { ProductsResponse } from "../types/product";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export function useProducts() {
  const [data, setData] = useState<ProductsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(
    async (params: Record<string, string | number>) => {
      setLoading(true);
      setError(null);
      try {
        const query = new URLSearchParams(
          Object.entries(params).reduce(
            (acc, [k, v]) => {
              if (v !== undefined && v !== "") acc[k] = String(v);
              return acc;
            },
            {} as Record<string, string>,
          ),
        ).toString();
        const res = await fetch(`${API_URL}/products?${query}`);
        if (!res.ok) throw new Error(`Erreur ${res.status}`);
        const json: ProductsResponse = await res.json();
        setData(json);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur inconnue");
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  return { data, loading, error, fetchProducts };
}
