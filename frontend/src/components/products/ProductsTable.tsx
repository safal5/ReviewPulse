import { ArrowUpRight, Star } from "lucide-react";
import type { ProductSummary } from "../../lib/api";
import { Badge } from "../ui/badge";
import { HealthBadge } from "./HealthBadge";
import { ProductImage } from "./ProductImage";

export function ProductsTable({
  products,
  onSelect,
}: {
  products: ProductSummary[];
  onSelect: (id: string) => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Rating</th>
              <th className="px-4 py-3 text-right">Reviews</th>
              <th className="px-4 py-3">Top Issue</th>
              <th className="w-10 px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {products.map((product) => (
              <tr
                key={product.productId}
                onClick={() => onSelect(product.productId)}
                className="group cursor-pointer transition-colors hover:bg-muted/40"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="size-12 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                      <ProductImage
                        productId={product.productId}
                        name={product.name}
                        category={product.category}
                        imageUrl={product.imageUrl}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-foreground transition-colors group-hover:text-primary">
                        {product.name}
                      </p>
                      <p className="font-mono text-xs text-muted-foreground">
                        {product.productId}
                      </p>
                      {product.flagged && (
                        <Badge variant="secondary" className="mt-1 text-[10px]">
                          Flagged
                        </Badge>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs font-medium text-muted-foreground">
                  {product.category}
                </td>
                <td className="px-4 py-3">
                  <HealthBadge
                    status={product.health.status}
                  />
                </td>
                <td className="px-4 py-3 text-right font-semibold tabular-nums">
                  {product.metrics.avgRating != null ? (
                    <span className="inline-flex items-center justify-end gap-1">
                      <Star className="size-3.5 fill-amber-400 text-amber-400" />
                      {product.metrics.avgRating.toFixed(1)}
                    </span>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </td>
                <td className="px-4 py-3 text-right font-semibold tabular-nums">
                  {product.metrics.reviewCount}
                </td>
                <td className="px-4 py-3">
                  {product.topComplaint ? (
                    <Badge
                      variant="outline"
                      className="rounded-md border-amber-500/30 bg-amber-500/5 text-xs capitalize text-amber-700 dark:text-amber-300"
                    >
                      {product.topComplaint}
                    </Badge>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <ArrowUpRight className="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:text-primary group-hover:opacity-100" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

