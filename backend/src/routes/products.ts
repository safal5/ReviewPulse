import { Router } from "express";
import { queryDatabricks } from "../databricks/sql.js";
import { catalog } from "../config.js";
import { computeHealthStatus } from "../health/rules.js";
import {
  getFlaggedProductIds,
  isProductFlagged,
  setProductAsFlaggedProduct,
} from "../services/flags.js";
import { getProductInsights } from "../services/brief.js";
import { parseComplaintCategory } from "../utils/complaintCategory.js";

export const productsRouter = Router();

type MetricsRow = {
  review_count: number | null;
  avg_rating: number | null;
  negative_pct: number | null;
};

type ProductListRow = MetricsRow & {
  product_id: string;
  name: string;
  category: string;
  top_complaint: string | null;
};

type ProductRow = {
  product_id: string;
  name: string;
  category: string;
};

type CategoryCountRow = {
  complaint_category: string;
  cnt: number;
};

type SentimentCountRow = {
  sentiment: string;
  cnt: number;
};

type HighlightReviewRow = {
  text: string;
  rating: number;
  sentiment: string;
};

function buildProductMetrics(row: MetricsRow | undefined) {
  const productMetrics = {
    reviewCount: Number(row?.review_count ?? 0),
    avgRating: row?.avg_rating != null ? Number(row?.avg_rating) : null,
    negativePct: row?.negative_pct != null ? Number(row?.negative_pct) : null,
  };
  const healthStatus = computeHealthStatus(productMetrics);
  return {
    metrics: productMetrics,
    health: { status: healthStatus },
  };
}

const METRICS_SUBQUERY = `
select 
        review.product_id,
        count(*) as review_count,
        avg(review.rating) as avg_rating,
        sum(case when enriched.sentiment='negative' then 1 else 0 end)/count(*) as negative_pct
from ${catalog}.core.reviews review
inner join ${catalog}.core.enriched_reviews enriched on review.review_id=enriched.review_id
group by review.product_id
`;

productsRouter.get("/", async (req, res) => {
  try {
    const productRows = await queryDatabricks<ProductListRow>(`
  select product.product_id,
          product.product_name as name,
          product.category,
          (
          select enriched.complaint_category
          from ${catalog}.core.enriched_reviews enriched where enriched.product_id=product.product_id
           and enriched.complaint_category is not null
          group by enriched.complaint_category
          order by count(*) desc 
          limit 1 ) as top_complaint,
          review_count,
          avg_rating,
          negative_pct
          from ${catalog}.core.products product 
          left join (${METRICS_SUBQUERY}) metrics on product.product_id=metrics.product_id 
          order by name
  `);

    res.json({
      products: productRows.map((product) => ({
        productId: product.product_id,
        name: product.name,
        category: product.category,
        topComplaint: parseComplaintCategory(product.top_complaint),
        ...buildProductMetrics(product),
        flagged: false,
      })),
    });
  } catch (error) {
    error instanceof Error
      ? res.status(500).json({ error: error.message })
      : res.status(500).json({ error: "Unknown error" });
  }
});

productsRouter.get("/flagged", async (req, res) => {
  try {
    const flaggedProducts = await getFlaggedProductIds();
    res.json({ flaggedProducts });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to load flagged products";
    res.status(500).json({ error: message });
  }
});


productsRouter.get("/:productId", async (req, res) => {
  const { productId } = req.params;
  try {
    const [
      productRows,
      metricsRows,
      categoryRows,
      sentimentRows,
      worstNegativeReviewRows,
      bestPositiveReviewRows,
      flagged,
      productInsights,
    ] = await Promise.all([
      queryDatabricks<ProductRow>(`
        SELECT product_id, product_name as name, category
        FROM ${catalog}.core.products
        WHERE product_id = '${productId}'
      `),
      queryDatabricks<MetricsRow>(`
        SELECT review_count, avg_rating, negative_pct
        FROM (${METRICS_SUBQUERY}) metrics
        WHERE metrics.product_id = '${productId}'
      `),
      queryDatabricks<CategoryCountRow>(`
        SELECT enriched.complaint_category, COUNT(*) as cnt
        FROM ${catalog}.core.enriched_reviews enriched
        WHERE enriched.product_id = '${productId}'
        and enriched.complaint_category is not null
        GROUP BY enriched.complaint_category
        order by cnt desc
      `),
      queryDatabricks<SentimentCountRow>(`
        select enriched.sentiment, count(*) as cnt
        from ${catalog}.core.enriched_reviews enriched
        where enriched.product_id='${productId}'
        and enriched.sentiment is not null
        group by enriched.sentiment
        order by cnt desc`),
      queryDatabricks<HighlightReviewRow>(`
          select  review.text, review.rating, enriched.sentiment from ${catalog}.core.reviews review
          left join ${catalog}.core.enriched_reviews enriched on review.review_id=enriched.review_id
          where review.product_id='${productId}' and enriched.sentiment='negative'
          order by review.rating asc
          limit 1`),
      queryDatabricks<HighlightReviewRow>(`
          select  review.text, review.rating, enriched.sentiment from ${catalog}.core.reviews review
          left join ${catalog}.core.enriched_reviews enriched on review.review_id=enriched.review_id
          where review.product_id='${productId}' and enriched.sentiment='positive'
          order by review.rating desc
          limit 1`),
      isProductFlagged(productId),

      getProductInsights(productId),
    ]);
    const productRow = productRows[0];

    if (!productRow) {
      res.status(404).json({ error: "Product Not found" });
      return;
    }

    const { metrics, health } = buildProductMetrics(metricsRows[0]);

    const highlightReviewRow =
      health.status === "Healthy"
        ? (bestPositiveReviewRows[0] ?? null)
        : (worstNegativeReviewRows[0] ?? null);

    res.json({
      productId: productRow.product_id,
      name: productRow.name,
      category: productRow.category,
      metrics,
      health,
      flagged,
      summary: productInsights.summary,
      nextStep: productInsights.nextStep,
      highlightReview: highlightReviewRow
        ? {
            text: highlightReviewRow.text,
            rating: Number(highlightReviewRow.rating),
            sentiment: highlightReviewRow.sentiment,
          }
        : null,
      topComplaint: categoryRows[0]
        ? (parseComplaintCategory(categoryRows[0].complaint_category) ??
          categoryRows[0].complaint_category)
        : null,
      topCategories: categoryRows.map((categoryRow) => ({
        category:
          parseComplaintCategory(categoryRow.complaint_category) ??
          categoryRow.complaint_category,
        count: Number(categoryRow.cnt),
      })),

      sentimentBreakdown: sentimentRows.map((sentimentRow) => ({
        sentiment: sentimentRow.sentiment,
        count: Number(sentimentRow.cnt),
      })),
    });
  } catch (error) {
    error instanceof Error
      ? res.status(500).json({ error: error.message })
      : res.status(500).json({ error: "Unknown error" });
  }
});

productsRouter.put("/:productId/flag", async (req, res) => {
  const flagged = Boolean(req.body?.flagged);
  try {
    const updatedFlag = await setProductAsFlaggedProduct(
      req.params.productId,
      flagged,
    );

    res.json({ productId: req.params.productId, flagged: updatedFlag });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load products";
    res.status(500).json({ error: message });
  }
});
