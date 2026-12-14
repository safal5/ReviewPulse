export type HealthStatus = "Healthy" | "Needs attention" | "Critical" | "Insufficient data";
type ProductMetrics = {
  reviewCount: number;
  avgRating: number | null;
  negativePct: number | null;
};

export function computeHealthStatus(metrics: ProductMetrics): HealthStatus {
  if (metrics.reviewCount < 10) {
    return "Insufficient data";
  }

  const avgRating = metrics.avgRating ?? 0;
  const negativePct = metrics.negativePct ?? 0;

  if (avgRating < 2.5 || negativePct >0.45){
    return "Critical";
  }

  if (avgRating < 3.5 || negativePct >0.3){
    return "Needs attention";
  }

  return "Healthy";
}