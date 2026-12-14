import type { ReactNode } from "react";
import { cn } from "cn";

export function AppShell({
  header,
  children,
  className,
}: {
  header?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {header && (
        <div className="sticky top-0 z-20 border-b border-border bg-card/85 backdrop-blur-md">
          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-10">
            {header}
          </div>
        </div>
      )}

      <main
        className={cn(
          "mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-8 lg:px-10",
          className,
        )}
      >
        {children}
      </main>
    </div>
  );
}
