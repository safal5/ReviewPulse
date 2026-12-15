import { useMemo, useState } from "react";
import { LayoutGrid, List, Search } from "lucide-react";
import type { ProductSummary } from "../../lib/api";
import { Skeleton } from "../ui/skeleton";
import { ProductCard } from "./ProductCard";
import { ProductsTable } from "./ProductsTable";

type ViewMode = "grid" | "table";

export function ProductsPanel({
  products,
  flaggedProductIds,
  flaggedError,
  flaggedLoading,
  loading,
  error,
  onSelectProduct,
}: {
  products: ProductSummary[];
  flaggedProductIds: string[];
  flaggedError: string | null;
  flaggedLoading: boolean;
  loading: boolean;
  error: string | null;
  onSelectProduct: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [showFlaggedOnly, setShowFlaggedOnly] = useState(false);
  const flaggedIdSet = useMemo(() => new Set(flaggedProductIds), [flaggedProductIds]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category))).sort();
    return ["All", ...unique];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory =
        selectedCategory === "All" || p.category === selectedCategory;
      const matchesFlagged =
        !showFlaggedOnly || flaggedIdSet.has(p.productId);
      if (!matchesCategory || !matchesFlagged) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.productId.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.topComplaint?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [products, query, selectedCategory, showFlaggedOnly, flaggedIdSet]);
  const productsWithFlagStatus = filteredProducts.map((product) => ({
    ...product,
    flagged: flaggedIdSet.has(product.productId),
  }));

  const stats = useMemo(() => {
    const rated = products.filter((p) => p.metrics.avgRating != null);
    const avgCatalogRating =
      rated.length > 0
        ? rated.reduce((sum, p) => sum + (p.metrics.avgRating ?? 0), 0) /
        rated.length
        : null;
    const totalReviews = products.reduce(
      (sum, p) => sum + p.metrics.reviewCount,
      0,
    );
    const attentionCount = products.filter(
      (p) =>
        p.health.status === "Critical" ||
        p.health.status === "Needs attention",
    ).length;

    return {
      totalSkus: products.length,
      categoryCount: Math.max(0, categories.length - 1),
      totalReviews,
      avgCatalogRating,
      attentionCount,
    };
  }, [products, categories]);

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-xs lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <span className="inline-flex items-center rounded-md bg-accent px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent-foreground">
            Catalog Overview
          </span>
          <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
            Product Health Monitor
          </h1>
          <p className="max-w-xl text-sm text-muted-foreground">
            Browse every tracked SKU with real customer sentiment scores, and AI-generated diagnostics.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-border bg-background/70 px-4 py-3">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              SKUs
            </p>
            <p className="mt-1 text-xl font-bold tabular-nums">
              {stats.totalSkus}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background/70 px-4 py-3">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Categories
            </p>
            <p className="mt-1 text-xl font-bold tabular-nums">
              {stats.categoryCount}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background/70 px-4 py-3">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Avg Rating
            </p>
            <p className="mt-1 text-xl font-bold tabular-nums">
              {stats.avgCatalogRating != null
                ? stats.avgCatalogRating.toFixed(1)
                : "—"}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background/70 px-4 py-3">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              At Risk
            </p>
            <p className="mt-1 text-xl font-bold tabular-nums">
              {stats.attentionCount}
            </p>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, SKU (PROD-001), or issue…"
            className="h-10 w-full rounded-xl border border-input bg-card pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setShowFlaggedOnly((current) => !current)}
            aria-pressed={showFlaggedOnly}
            className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${showFlaggedOnly
              ? "bg-primary text-primary-foreground shadow-xs"
              : "border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
          >
            Flagged{flaggedLoading ? "…" : ` (${flaggedProductIds.length})`}
          </button>
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${active
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="inline-flex shrink-0 rounded-xl border border-border bg-card p-1">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              className={`cursor-pointer rounded-lg p-1.5 transition-colors ${viewMode === "grid"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
                }`}
            >
              <LayoutGrid className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              aria-label="Table view"
              className={`cursor-pointer rounded-lg p-1.5 transition-colors ${viewMode === "table"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
                }`}
            >
              <List className="size-4" />
            </button>
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      {showFlaggedOnly && flaggedError && (
        <div className="rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          Could not load flagged products: {flaggedError}
        </div>
      )}

      {loading || (showFlaggedOnly && flaggedLoading) ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <Skeleton key={index} className="h-[340px] rounded-2xl" />
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card px-6 py-12 text-center text-sm text-muted-foreground">
          {showFlaggedOnly && !flaggedError
            ? "No flagged products found."
            : products.length === 0
            ? "No products returned by the backend yet."
            : "No products match your search or category filter."}
        </div>
      ) : viewMode === "table" ? (
        <ProductsTable products={productsWithFlagStatus} onSelect={onSelectProduct} />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {productsWithFlagStatus.map((product) => (
            <ProductCard
              key={product.productId}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
}
