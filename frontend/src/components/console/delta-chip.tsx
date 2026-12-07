import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "cn";

/** The shared chip look: soft green for a good change, soft red for a bad one, grey when neither. */
export const deltaChip = (good: boolean | null) =>
  cn(
    "inline-flex shrink-0 items-center gap-0.5 rounded-[6px] px-1.5 py-px text-xs font-medium whitespace-nowrap tabular-nums",
    good === true ? "bg-good-soft text-good" : good === false ? "bg-bad-soft text-bad" : "bg-muted text-muted-foreground",
  );

/** The change against an earlier number, as a percentage with an arrow. Say which direction is good to colour it. */
export function DeltaChip({ now, before, goodWhen }: { now: number; before: number; goodWhen?: "up" | "down" }) {
  const Arrow = now > before ? ArrowUpRight : now < before ? ArrowDownRight : Minus;
  const percent = before ? Math.round(((now - before) / before) * 100) : 0;
  const text = before ? `${now > before ? "+" : ""}${percent}%` : now > 0 ? "new" : "0%";
  const words =
    now === before ? "No change" : before ? `${now > before ? "Up" : "Down"} ${Math.abs(percent)}%` : "Up from none";
  return (
    <span role="img" aria-label={words} className={deltaChip(now === before || !goodWhen ? null : (now > before) === (goodWhen === "up"))}>
      <Arrow className="size-3.5 shrink-0" aria-hidden="true" />
      {text}
    </span>
  );
}
