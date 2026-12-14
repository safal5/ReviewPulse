import { useProductDetail } from "../../hooks/useProductDetail";
import { DetailChrome } from "./DetailChrome";
import { ProductDetailView } from "./ProductDetailsView";
import { ProductPageLoader } from "./ProductPageLoader";

export function ProductPanel({ productId }: { productId: string }) {
  const { product, loading, savingFlag, error, goBack, toggleFlag } =
    useProductDetail(productId);

  if (loading) {
    return (
      <div className="space-y-5">
        <DetailChrome
          productId={productId}
          title="Loading product…"
          onBack={goBack}
        />
        <ProductPageLoader />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="space-y-5">
        <DetailChrome
          productId={productId}
          title="Product not found"
          onBack={goBack}
        />
        <div className="rounded-2xl border border-destructive/25 bg-destructive/10 p-6 text-sm text-destructive">
          {error ?? "Not found"}
        </div>
      </div>
    );
  }

  return (
    <ProductDetailView
      product={product}
      savingFlag={savingFlag}
      onBack={goBack}
      onToggleFlag={toggleFlag}
    />
  );
}
