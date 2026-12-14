import { useState } from "react";
import { ImageOff } from "lucide-react";
import { resolveProductPhoto } from "../../lib/productImages";

export function ProductImage({
  productId,
  name,
  category,
  imageUrl,
  className = "size-full",
}: {
  productId: string;
  name: string;
  category: string;
  imageUrl?: string | null;
  className?: string;
}) {
  const src = resolveProductPhoto({ productId, imageUrl });
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-1.5 bg-muted text-muted-foreground ${className}`}
        role="img"
        aria-label={`${name} photo unavailable`}
      >
        <ImageOff className="size-6 opacity-60" />
        <span className="font-mono text-[10px] uppercase tracking-wider opacity-70">
          {productId}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      onError={() => setFailedSrc(src)}
      className={`object-cover ${className}`}
    />
  );
}
