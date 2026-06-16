import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface PageLoadingProps {
  message?: string;
  fullScreen?: boolean;
  className?: string;
}

export function PageLoading({
  message,
  fullScreen = false,
  className,
}: PageLoadingProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex items-center justify-center",
        fullScreen ? "h-screen w-screen" : "py-20",
        className,
      )}
    >
      <div className="flex items-center gap-3 text-muted-foreground">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        {message ? <span>{message}</span> : null}
      </div>
    </div>
  );
}
