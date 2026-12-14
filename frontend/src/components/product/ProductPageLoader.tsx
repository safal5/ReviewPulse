import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

const LOADING_MESSAGES = [
  "Querying Databricks catalog…",
  "Computing product health metrics…",
  "Aggregating sentiment distribution…",
  "Extracting top complaint themes…",
  "Generating AI executive brief…",
];

export function ProductPageLoader() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % LOADING_MESSAGES.length),
      2000,
    );
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-card py-24 text-center shadow-xs">
      <Loader2 className="size-9 animate-spin text-primary" strokeWidth={2} />
      <div className="space-y-1.5">
        <p className="text-sm font-medium text-foreground">
          {LOADING_MESSAGES[index]}
        </p>
        <p className="text-xs text-muted-foreground">
          Live SQL + AI brief usually takes a few seconds
        </p>
      </div>
    </div>
  );
}
