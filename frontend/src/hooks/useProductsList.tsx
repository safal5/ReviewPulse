import { useCallback, useEffect, useState } from "react";
import { api, type ProductSummary } from "../lib/api";

export function useProductsList() {
  const [products, setProducts] = useState<ProductSummary[]>([]);
  const [flaggedProductIds, setFlaggedProductIds] = useState<string[]>([]);
  const [flaggedError, setFlaggedError] = useState<string | null>(null);
  const [flaggedLoading, setFlaggedLoading] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = useCallback(() => {
    setLoading(true);
    setFlaggedLoading(true);

    api
      .products()
      .then((response) => {
        setProducts(response.products);
        setError(null);
      })
      .catch((loadError) =>
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Failed to load products",
        ),
      )
      .finally(() => setLoading(false));

    api
      .flaggedProducts()
      .then((ids) => {
        setFlaggedProductIds(ids);
        setFlaggedError(null);
      })
      .catch((loadError) =>
        setFlaggedError(
          loadError instanceof Error
            ? loadError.message
            : "Failed to load flagged products",
        ),
      )
      .finally(() => setFlaggedLoading(false));
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return {
    products,
    flaggedProductIds,
    flaggedError,
    flaggedLoading,
    loading,
    error,
    reload: loadProducts,
  };
}

