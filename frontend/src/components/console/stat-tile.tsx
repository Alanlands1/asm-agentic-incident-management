import Link from "next/link";
import { cn } from "cn";
import { CountUp } from "@/components/console/count-up";
import { Card } from "@/components/ui/card";

interface StatTileProps {
  label: React.ReactNode;
  value: React.ReactNode;
  /** Window or comparison, e.g. "last 7 days". Omit when the data has none. */
  window?: React.ReactNode;
  variant?: "primary" | "secondary";
  /** Small icon in a raised square at the top left. */
  icon?: React.ComponentType<{ className?: string }>;
  /** Makes the whole tile a link. */
  href?: string;
  /** A shorter tile with a smaller number, for pages where the tiles sit above a dense grid. */
  compact?: boolean;
  /** Shown beside the value, e.g. a <DeltaChip>. */
  delta?: React.ReactNode;
  className?: string;
}

export function StatTile({ label, value, window, variant = "secondary", icon: Icon, href, compact, delta, className }: StatTileProps) {
  const tile = (
    <Card
      size="sm"
      className={cn(
        compact ? "gap-1.5 px-4 py-3" : "min-h-32 gap-2.5 p-[18px]",
        "transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(25,29,56,0.14)]",
        className
      )}
    >
      {Icon && (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-raised shadow-raised">
          <Icon className="size-4" />
        </span>
      )}
      <span className="text-[13px] text-muted-foreground">{label}</span>
      <span className="flex flex-wrap items-center gap-2">
        <span
          className={cn(
            "font-medium tabular-nums leading-none",
            variant === "primary" ? "text-critical" : "text-foreground",
            compact ? "text-[22px]" : "text-[26px]"
          )}
        >
          {typeof value === "number" ? <CountUp value={value} /> : value}
        </span>
        {delta}
      </span>
      {window && <span className="mt-auto text-xs text-muted-foreground">{window}</span>}
    </Card>
  );
  if (!href) return tile;
  return (
    <Link
      href={href}
      className="rounded-[20px] outline-none transition-colors duration-[80ms] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background [&>*]:h-full"
    >
      {tile}
    </Link>
  );
}
