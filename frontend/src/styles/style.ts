import type { HealthStatus } from "../lib/api";

export const HEALTH_ACCENT: Record<HealthStatus, string> = {
  "Critical": "border-t-red-500",
  "Needs attention": "border-t-amber-500",
  "Healthy": "border-t-emerald-500",
  "Insufficient data": "border-t-border",
};

export const HEALTH_BADGE_STYLE: Record<HealthStatus, string> = {
  "Critical":
    "border-red-200 bg-red-600 text-white dark:border-red-900 dark:bg-red-600",
  "Needs attention":
    "border-amber-200 bg-amber-500 text-white dark:border-amber-900 dark:bg-amber-500",
  "Healthy":
    "border-emerald-200 bg-emerald-600 text-white dark:border-emerald-900 dark:bg-emerald-600",
  "Insufficient data":
    "border-border bg-secondary text-secondary-foreground",
};

export const SENTIMENT_BAR_COLOR: Record<string, string> = {
  positive: "bg-emerald-500",
  neutral: "bg-zinc-400 dark:bg-zinc-500",
  negative: "bg-rose-500",
};

export const SENTIMENT_PILL_STYLE: Record<string, string> = {
  positive:
    "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  neutral: "border-border bg-muted text-muted-foreground",
  negative:
    "border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300",
};
