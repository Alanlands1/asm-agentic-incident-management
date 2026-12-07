import { cn } from "cn";

// Empty, then the five steps of the sequential palette (it reverses in the dark theme, so more is always stronger).
const LEVELS = ["bg-muted", "bg-[var(--viz-seq-1)]", "bg-[var(--viz-seq-2)]", "bg-[var(--viz-seq-3)]", "bg-[var(--viz-seq-4)]", "bg-[var(--viz-seq-5)]"];
const WEEKDAYS = ["Mon", "", "Wed", "", "Fri", "", ""];

const dayLabel = (iso: string) => new Date(iso).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });

/** 0 for nothing, else 1 to 5 by share of the busiest day. */
export const level = (value: number, max: number) => (value > 0 ? Math.max(1, Math.ceil((value / max) * 5)) : 0);

/** A calendar of days, one column per week (Monday at the top), each day shaded by its count. */
export function DayHeatmap({ days, values, unit }: { days: string[]; values: number[]; unit: string }) {
  const max = Math.max(1, ...values);
  const lead = (new Date(days[0]).getDay() + 6) % 7; // blank cells before the first day, so it lands on its weekday row
  return (
    <div className="flex flex-col gap-3 px-4 py-3 text-xs text-muted-foreground">
      <div className="flex gap-2 overflow-x-auto">
        <div className="grid grid-rows-7 gap-1 leading-5" aria-hidden="true">
          {WEEKDAYS.map((d, i) => (
            <span key={i} className="h-5">
              {d}
            </span>
          ))}
        </div>
        <ul role="list" className="grid grid-flow-col grid-rows-7 gap-1">
          {Array.from({ length: lead }, (_, i) => (
            <li key={`blank-${i}`} className="size-5" aria-hidden="true" />
          ))}
          {days.map((day, i) => (
            <li
              key={day}
              role="img"
              title={`${dayLabel(day)}: ${values[i].toLocaleString()} ${unit}`}
              aria-label={`${dayLabel(day)}: ${values[i].toLocaleString()} ${unit}`}
              className={cn("cell-pop size-5 rounded-[4px]", LEVELS[level(values[i], max)])}
              style={{ animationDelay: `${Math.round(i * Math.min(15, 600 / days.length))}ms` }}
            />
          ))}
        </ul>
      </div>
      <div className="flex items-center gap-1" aria-hidden="true">
        <span className="mr-1">Fewer</span>
        {LEVELS.map((fill) => (
          <span key={fill} className={cn("size-3 rounded-[3px]", fill)} />
        ))}
        <span className="ml-1">More (busiest day: {max.toLocaleString()})</span>
      </div>
    </div>
  );
}
