const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";

export type HealthStatus =
  | "Healthy"
  | "Needs attention"
  | "Critical"
  | "Insufficient data";

export type ProductSummary = {
  productId: string;
  name: string;
  category: string;
  imageUrl?: string | null;
  metrics: {
    reviewCount: number;
    avgRating: number | null;
    negativePct: number | null;
  };
  health: { status: HealthStatus };
  topComplaint: string | null;
  flagged: boolean;
};

export type ProductDetail = ProductSummary & {
  summary: string;
  nextStep: string;
  highlightReview: { text: string; rating: number; sentiment: string } | null;
  topCategories: { category: string; count: number }[];
  sentimentBreakdown: { sentiment: string; count: number }[];
};

export type BackendHealth = {
  status: boolean;
  services: {
    dataBricks: boolean;
    lakeBase: boolean;
  };
};

type RawMetrics = {
  reviewCount?: number | null;
  avgRating?: number | null;
  negativePct?: number | null;
};

type RawProductSummary = {
  productId: string;
  name: string;
  category: string;
  imageUrl?: string | null;
  image_url?: string | null;
  image?: string | null;
  metrics?: RawMetrics;
  health?: { status?: string };
  topComplaint?: string | null;
  flagged?: boolean;
};

type RawProductDetail = RawProductSummary & {
  summary: string;
  nextStep: string;
  highlightReview: { text: string; rating: number; sentiment: string } | null;
  topCategories: { category: string; count: number }[];
  sentimentBreakdown: { sentiment: string; count: number }[];
};

function normalizeHealthStatus(rawStatus?: string): HealthStatus {
  if (
    rawStatus === "Healthy" ||
    rawStatus === "Needs attention" ||
    rawStatus === "Critical" ||
    rawStatus === "Insufficient data"
  ) {
    return rawStatus;
  }
  return "Insufficient data";
}

function normalizeNegativePct(rawPct: number | null | undefined): number | null {
  if (typeof rawPct !== "number" || !Number.isFinite(rawPct)) {
    return null;
  }
  // Backend computes sum(negative)/count(*) as 0..1 fraction; scale to 0..100 for UI.
  return rawPct > 0 && rawPct <= 1 ? rawPct * 100 : rawPct;
}

function formatComplaintCategory(raw: string | null | undefined): string | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed === "string") return parsed;
    if (Array.isArray(parsed)) return parsed.join(", ");
  } catch {
    return raw;
  }
  return raw;
}

function normalizeProductSummary(raw: RawProductSummary): ProductSummary {
  const status = normalizeHealthStatus(raw.health?.status);
  const avgRating =
    typeof raw.metrics?.avgRating === "number" &&
    Number.isFinite(raw.metrics.avgRating)
      ? raw.metrics.avgRating
      : null;

  return {
    productId: raw.productId,
    name: raw.name,
    category: raw.category,
    imageUrl: raw.imageUrl ?? raw.image_url ?? raw.image ?? null,
    metrics: {
      reviewCount: Number(raw.metrics?.reviewCount ?? 0),
      avgRating,
      negativePct: normalizeNegativePct(raw.metrics?.negativePct),
    },
    health: {
      status,
    },
    topComplaint: formatComplaintCategory(raw.topComplaint),
    flagged: Boolean(raw.flagged),
  };
}

function normalizeProductDetail(raw: RawProductDetail): ProductDetail {
  return {
    ...normalizeProductSummary(raw),
    summary: raw.summary,
    nextStep: raw.nextStep,
    highlightReview: raw.highlightReview,
    topCategories: raw.topCategories ?? [],
    sentimentBreakdown: raw.sentimentBreakdown ?? [],
  };
}

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${url}`, init);
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const body = (await response.json()) as { error?: string };
      if (body?.error) message = body.error;
    } catch {
      // ignore non-JSON error body
    }
    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export const api = {
  health: () => fetchJson<BackendHealth>("/api/health"),
  products: async () => {
    const data = await fetchJson<{ products: RawProductSummary[] }>(
      "/api/products",
    );
    return {
      products: data.products.map(normalizeProductSummary),
    };
  },
  flaggedProducts: async () => {
    const data = await fetchJson<{ flaggedProducts: string[] }>(
      "/api/products/flagged",
    );
    return data.flaggedProducts;
  },
  product: async (productId: string) => {
    const data = await fetchJson<RawProductDetail>(
      `/api/products/${encodeURIComponent(productId)}`,
    );
    return normalizeProductDetail(data);
  },
  setFlag: (productId: string, flagged: boolean) =>
    fetchJson<{ productId: string; flagged: boolean }>(
      `/api/products/${encodeURIComponent(productId)}/flag`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ flagged }),
      },
    ),
};

