import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, type BackendHealth } from "../../lib/api";
import { BrandLogo } from "./BrandLogo";

export function AppHeader() {
  const [health, setHealth] = useState<BackendHealth | null>(null);

  useEffect(() => {
    let active = true;
    api
      .health()
      .then((res) => {
        if (active) setHealth(res);
      })
      .catch(() => {
        if (active) setHealth(null);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <header className="flex h-[70px] items-center justify-between gap-4">
      <Link
        to="/"
        className="flex min-w-0 items-center gap-3 transition-opacity hover:opacity-90"
      >
        <BrandLogo className="size-10 shrink-0 shadow-sm" />
        <div className="min-w-0">
          <p className="font-heading text-lg font-bold tracking-tight text-foreground">
            ReviewPulse
          </p>
          <p className="truncate text-xs text-muted-foreground">
            Catalog health &amp; customer review signals
          </p>
        </div>
      </Link>

      {health && (
        <div className="hidden shrink-0 items-center gap-2 rounded-full border border-border bg-background/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground sm:inline-flex">
          <span
            className={`size-2 rounded-full ${
              health.status ? "bg-emerald-500" : "bg-amber-500"
            }`}
          />
          <span>
            {health.status
              ? "Databricks & Lakebase online"
              : "Partial service connection"}
          </span>
        </div>
      )}
    </header>
  );
}
