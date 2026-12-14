import { Quote, Star } from "lucide-react";
import { cn } from "cn";
import { SENTIMENT_PILL_STYLE } from "../../styles/style";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

type Review = { text: string; rating: number; sentiment: string };

export function HighlightReviewCard({ review }: { review: Review }) {
  const isPositive = review.sentiment.toLowerCase() === "positive";
  const pillStyle =
    SENTIMENT_PILL_STYLE[review.sentiment.toLowerCase()] ??
    SENTIMENT_PILL_STYLE.neutral;

  return (
    <Card
      className={cn(
        "rounded-2xl border shadow-xs",
        isPositive
          ? "border-emerald-500/25 bg-emerald-500/[0.04]"
          : "border-rose-500/25 bg-rose-500/[0.04]",
      )}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "flex size-8 items-center justify-center rounded-lg text-white",
                isPositive ? "bg-emerald-600" : "bg-rose-600",
              )}
            >
              <Quote className="size-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold">
                Customer Spotlight
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                {isPositive ? "Strongest positive feedback" : "Strongest negative feedback"}
              </p>
            </div>
          </div>
          <Badge variant="outline" className={cn("capitalize", pillStyle)}>
            {review.sentiment}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <blockquote className="text-sm leading-relaxed font-medium text-foreground">
          &ldquo;{review.text}&rdquo;
        </blockquote>

        <div
          className="flex items-center gap-1"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={cn(
                "size-4",
                i < review.rating
                  ? "fill-amber-400 text-amber-400"
                  : "fill-muted text-muted",
              )}
            />
          ))}
          <span className="ml-1.5 text-xs font-semibold tabular-nums text-muted-foreground">
            {review.rating}.0 / 5.0
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
