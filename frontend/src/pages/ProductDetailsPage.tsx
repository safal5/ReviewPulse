import { Navigate, useParams } from "react-router-dom";
import { AppHeader } from "../components/layout/AppHeader";
import { AppShell } from "../components/layout/AppShell";
import { ProductPanel } from "../components/product/ProductPanel";

export function ProductDetailsPage() {
  const { productId } = useParams<{ productId: string }>();

  if (!productId) {
    return <Navigate to="/" replace />;
  }

  return (
    <AppShell header={<AppHeader />}>
      <ProductPanel productId={productId} />
    </AppShell>
  );
}
