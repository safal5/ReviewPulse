import { cn } from "cn";
import type { HealthStatus } from "../../lib/api";
import { HEALTH_BADGE_STYLE } from "../../styles/style";
import { Badge } from "../ui/badge";

export function HealthBadge({
  status,
}: {
  status: HealthStatus;
}) {
  return (
    <Badge
      variant="secondary"
      className={cn(
        "gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-xs",
        HEALTH_BADGE_STYLE[status],
      )}
    >
      <span className="size-1.5 rounded-full bg-current opacity-85" />
      {status}
    </Badge>
  );
}
