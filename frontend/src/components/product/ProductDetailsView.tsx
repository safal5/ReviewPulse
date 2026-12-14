import { AlertTriangle, Compass, MessageSquare, Sparkles, Star } from "lucide-react";
import { cn } from "cn";
import type { ProductDetail } from "../../lib/api";
import { SENTIMENT_BAR_COLOR, SENTIMENT_PILL_STYLE } from "../../styles/style";
import { ProductImage } from "../products/ProductImage";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { DetailChrome } from "./DetailChrome";
import { HighlightReviewCard } from "./HighlightReview";

type Props = {
  product: ProductDetail;
  savingFlag: boolean;
  onBack: () => void;
  onToggleFlag: () => void;
};

export function ProductDetailView({
  product,
  savingFlag,
  onToggleFlag,
  onBack,
}: Props) {
  const totalSentimentCount = product.sentimentBreakdown.reduce(
    (sum, item) => sum + item.count,
    0,
  );
  const maxCategoryCount = product.topCategories.reduce(
    (max, item) => Math.max(max, item.count),
    1,
  );

  return (
    <div className="space-y-6">
      <DetailChrome
        productId={product.productId}
        title={product.name}
        health={product.health}
        flagged={product.flagged}
        savingFlag={savingFlag}
        onBack={onBack}
        onToggleFlag={onToggleFlag}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Sidebar: Authentic Product Photo, SKU Identity, Key Telemetry, Highlight Quote */}
        <aside className="space-y-5 lg:col-span-5 xl:col-span-4">
          <Card className="gap-0 overflow-hidden rounded-2xl border border-border py-0 shadow-xs">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
              <ProductImage
                productId={product.productId}
                name={product.name}
                category={product.category}
                imageUrl={product.imageUrl}
                className="size-full"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                <span className="rounded-md bg-black/70 px-2.5 py-1 font-mono text-xs font-semibold text-white backdrop-blur-xs">
                  {product.productId}
                </span>
                <span className="rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-900">
                  {product.category}
                </span>
              </div>
            </div>

            <div className="space-y-5 p-5">
              <div className="space-y-1.5">
                <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                  {product.name}
                </h1>
                {product.topComplaint && (
                  <p className="text-xs text-muted-foreground">
                    Primary complaint theme:{" "}
                    <span className="font-semibold capitalize text-foreground">
                      {product.topComplaint}
                    </span>
                  </p>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-border bg-muted/40 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Rating
                  </p>
                  <p className="mt-1.5 flex items-center gap-1 text-lg font-bold tabular-nums">
                    <Star className="size-4 fill-amber-400 text-amber-400" />
                    {product.metrics.avgRating != null
                      ? product.metrics.avgRating.toFixed(1)
                      : "—"}
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-muted/40 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Reviews
                  </p>
                  <p className="mt-1.5 flex items-center gap-1 text-lg font-bold tabular-nums">
                    <MessageSquare className="size-3.5 text-muted-foreground" />
                    {product.metrics.reviewCount}
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-muted/40 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Negative
                  </p>
                  <p className="mt-1.5 text-lg font-bold tabular-nums">
                    {product.metrics.negativePct != null
                      ? `${product.metrics.negativePct.toFixed(0)}%`
                      : "—"}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {product.highlightReview && (
            <HighlightReviewCard review={product.highlightReview} />
          )}
        </aside>

        {/* Right Workspace: AI Brief, Action Plan, Proportional Sentiment, Ranked Issues */}
        <section className="space-y-5 lg:col-span-7 xl:col-span-8">
          <div className="grid gap-5 md:grid-cols-2">
            <Card className="rounded-2xl border border-primary/25 bg-card shadow-xs">
              <CardHeader className="border-b border-border/60 pb-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-base font-semibold">
                      AI Diagnostic Summary
                    </CardTitle>
                    <p className="text-xs text-muted-foreground">
                      Synthesized from enriched customer reviews
                    </p>
                  </div>
                  <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Sparkles className="size-4" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-sm leading-relaxed text-foreground sm:text-[15px]">
                  {product.summary}
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border border-teal-500/30 bg-gradient-to-br from-teal-500/[0.06] to-transparent shadow-xs">
              <CardHeader className="border-b border-border/60 pb-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-base font-semibold">
                      Recommended Action
                    </CardTitle>
                    <p className="text-xs text-muted-foreground">
                      Suggested next step for your product team
                    </p>
                  </div>
                  <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs">
                    <Compass className="size-4" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-sm leading-relaxed font-medium text-foreground sm:text-[15px]">
                  {product.nextStep}
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="rounded-2xl border border-border shadow-xs">
            <CardHeader className="border-b border-border/60 pb-3">
              <CardTitle className="text-base font-semibold">
                Sentiment Mix
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Share of positive, neutral, and negative feedback across{" "}
                {totalSentimentCount} tagged reviews
              </p>
            </CardHeader>
            <CardContent className="space-y-4 pt-5">
              {product.sentimentBreakdown.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No sentiment data recorded yet.
                </p>
              ) : (
                <>
                  <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-muted">
                    {product.sentimentBreakdown.map((item) => {
                      const pct =
                        totalSentimentCount > 0
                          ? (item.count / totalSentimentCount) * 100
                          : 0;
                      const barClass =
                        SENTIMENT_BAR_COLOR[item.sentiment.toLowerCase()] ??
                        SENTIMENT_BAR_COLOR.neutral;
                      return (
                        <div
                          key={item.sentiment}
                          style={{ width: `${pct}%` }}
                          className={cn("h-full transition-all", barClass)}
                          title={`${item.sentiment}: ${item.count} (${pct.toFixed(0)}%)`}
                        />
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {product.sentimentBreakdown.map((item) => {
                      const pct =
                        totalSentimentCount > 0
                          ? (item.count / totalSentimentCount) * 100
                          : 0;
                      const pillStyle =
                        SENTIMENT_PILL_STYLE[item.sentiment.toLowerCase()] ??
                        SENTIMENT_PILL_STYLE.neutral;
                      return (
                        <div
                          key={item.sentiment}
                          className={cn(
                            "flex items-center justify-between rounded-xl border px-4 py-3",
                            pillStyle,
                          )}
                        >
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider">
                              {item.sentiment}
                            </p>
                            <p className="mt-0.5 text-xs opacity-80 tabular-nums">
                              {pct.toFixed(0)}% of reviews
                            </p>
                          </div>
                          <span className="text-2xl font-bold tabular-nums">
                            {item.count}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          <Card className="rounded-2xl border border-border shadow-xs">
            <CardHeader className="border-b border-border/60 pb-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-semibold">
                    Complaint Themes
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Ranked issue categories extracted from customer reviews
                  </p>
                </div>
                <AlertTriangle className="size-4 text-amber-500" />
              </div>
            </CardHeader>
            <CardContent className="pt-5">
              {product.topCategories.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No complaint themes flagged yet.
                </p>
              ) : (
                <div className="space-y-3.5">
                  {product.topCategories.map((item) => {
                    const widthPct = Math.max(
                      8,
                      (item.count / maxCategoryCount) * 100,
                    );
                    return (
                      <div key={item.category} className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium capitalize text-foreground">
                            {item.category}
                          </span>
                          <Badge
                            variant="outline"
                            className="font-mono text-xs tabular-nums"
                          >
                            {item.count} mentions
                          </Badge>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-amber-500 transition-all"
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
