import { ArrowLeft, ChevronRight, Flag } from "lucide-react";
import { cn } from "cn";
import type { ProductDetail } from "../../lib/api";
import { HealthBadge } from "../products/HealthBadge";
import { Button } from "../ui/button";

type Props = {
  productId: string;
  title: string;
  health?: ProductDetail["health"];
  flagged?: boolean;
  savingFlag?: boolean;
  onBack: () => void;
  onToggleFlag?: () => void;
};

export function DetailChrome({
  productId,
  title,
  health,
  flagged,
  savingFlag,
  onBack,
  onToggleFlag,
}: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-xs">
      <div className="flex min-w-0 items-center gap-2.5">
        <Button
          variant="outline"
          size="sm"
          onClick={onBack}
          className="h-8 gap-1.5 rounded-lg px-2.5 text-xs font-medium"
        >
          <ArrowLeft className="size-3.5" />
          Catalog
        </Button>

        <nav className="hidden min-w-0 items-center gap-1.5 text-xs text-muted-foreground sm:flex">
          <ChevronRight className="size-3.5 shrink-0" />
          <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">
            {productId}
          </span>
          <ChevronRight className="size-3.5 shrink-0" />
          <span className="truncate font-medium text-foreground">{title}</span>
        </nav>
      </div>

      {health && onToggleFlag && (
        <div className="flex flex-wrap items-center gap-2.5">
          <HealthBadge status={health.status} />
          <Button
            variant={flagged ? "default" : "outline"}
            size="sm"
            className="h-8 gap-1.5 rounded-lg px-3 text-xs font-medium"
            disabled={savingFlag}
            onClick={onToggleFlag}
          >
            <Flag className={cn("size-3.5", flagged && "fill-current")} />
            {flagged ? "Flagged for investigation" : "Flag for investigation"}
          </Button>
        </div>
      )}
    </div>
  );
}
