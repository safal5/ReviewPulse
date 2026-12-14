import { ArrowUpRight, Flag, MessageSquare, Star } from "lucide-react";
import { cn } from "cn";
import type { ProductSummary } from "../../lib/api";
import { HEALTH_ACCENT } from "../../styles/style";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";
import { HealthBadge } from "./HealthBadge";
import { ProductImage } from "./ProductImage";

export function ProductCard({
  product,
  onSelect,
}: {
  product: ProductSummary;
  onSelect: (id: string) => void;
}) {
  const open = () => onSelect(product.productId);

  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      }}
      className={cn(
        "group flex cursor-pointer flex-col gap-0 overflow-hidden rounded-2xl border border-border border-t-4 bg-card py-0 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        HEALTH_ACCENT[product.health.status],
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <ProductImage
          productId={product.productId}
          name={product.name}
          category={product.category}
          imageUrl={product.imageUrl}
          className="size-full transition-transform duration-300 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />
        <div className="absolute top-3 right-3">
          <HealthBadge
            status={product.health.status}
          />
        </div>
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
          <span className="rounded-md bg-black/65 px-2 py-0.5 font-mono text-[11px] font-medium text-white backdrop-blur-xs">
            {product.productId}
          </span>
          {product.flagged && (
            <span className="inline-flex items-center gap-1 rounded-md bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-foreground shadow-xs">
              <Flag className="size-3 fill-current" />
              Flagged
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
              {product.category}
            </span>
            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary group-hover:opacity-100" />
          </div>
          <h3 className="line-clamp-2 font-heading text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
            {product.name}
          </h3>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
              <Star className="size-3.5 fill-amber-400 text-amber-400" />
              <span className="tabular-nums font-semibold">
                {product.metrics.avgRating != null
                  ? product.metrics.avgRating.toFixed(1)
                  : "—"}
              </span>
              <span className="text-muted-foreground">rating</span>
            </span>

            <span className="h-3.5 w-px bg-border" />

            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <MessageSquare className="size-3.5" />
              <span className="tabular-nums font-semibold text-foreground">
                {product.metrics.reviewCount}
              </span>
              <span>reviews</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {product.topComplaint && (
              <Badge
                variant="outline"
                className="rounded-md border-amber-500/30 bg-amber-500/5 text-[11px] font-medium capitalize text-amber-700 dark:text-amber-300"
              >
                Issue: {product.topComplaint}
              </Badge>
            )}
            {product.metrics.negativePct != null &&
              product.metrics.negativePct > 0 && (
                <Badge
                  variant="outline"
                  className="rounded-md text-[11px] font-normal text-muted-foreground"
                >
                  {product.metrics.negativePct.toFixed(0)}% negative
                </Badge>
              )}
          </div>
        </div>
      </div>
    </Card>
  );
}
