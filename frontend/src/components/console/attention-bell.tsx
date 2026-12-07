"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Bell, Siren, TimerReset } from "lucide-react";
import { cn } from "cn";
import { useAttention } from "@/hooks/use-attention";
import { useViewAs } from "@/lib/view-as";
import { span } from "@/components/console/sync-parts";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { Tabs, TabsIndicator, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { AttentionItem, Storm } from "@/types/incident";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

// What this browser has marked read. A storm counts as new again when more tickets join it.
const READ_KEY = "ams.attention-read";
const stormKey = (s: Storm) => `storm:${s.id}:${s.ticket_count}`;
const ticketKey = (i: AttentionItem) => `ticket:${i.ticket_id}`;
const readListeners = new Set<() => void>();
let readCache: string | null = null;
const readRaw = () => {
  try {
    return (readCache ??= localStorage.getItem(READ_KEY) ?? "[]");
  } catch {
    return "[]"; // storage blocked: nothing is read
  }
};
function markRead(keys: string[]) {
  const next = JSON.stringify([...new Set([...JSON.parse(readRaw()) as string[], ...keys])]);
  readCache = next;
  try {
    localStorage.setItem(READ_KEY, next);
  } catch {
    // storage blocked: read until reload
  }
  readListeners.forEach((l) => l());
}
function useRead(): Set<string> {
  const raw = useSyncExternalStore(
    (l) => (readListeners.add(l), () => readListeners.delete(l)),
    readRaw,
    () => "[]"
  );
  return new Set(JSON.parse(raw) as string[]);
}

const ago = (iso: string) => {
  const min = Math.max(0, Math.round((Date.now() - +new Date(iso)) / 60000));
  if (min < 60) return `${min}m`;
  if (min < 1440) return `${Math.floor(min / 60)}h`;
  return new Date(iso).toLocaleDateString(undefined, { weekday: "short" });
};

type Entry = { key: string; kind: "storm" | "sla"; at: string; title: string; text: string; href: string; action: string };

function entries(storms: Storm[], items: AttentionItem[]): Entry[] {
  const fromStorms: Entry[] = storms.map((s) => ({
    key: stormKey(s),
    kind: "storm",
    at: s.last_ticket_at,
    title: `Storm on ${s.application ?? "several applications"}`,
    text: `${plural(s.ticket_count, "ticket", "tickets")} from ${plural(s.people, "person", "people")}, main ticket ${s.main_ticket_id}.`,
    href: "/incidents",
    action: "Open storm",
  }));
  const fromTickets: Entry[] = items
    .filter((i) => !i.last_sent)
    .map((i) => ({
      key: ticketKey(i),
      kind: "sla",
      at: i.opened_at,
      title: `P${i.priority} ${i.ticket_id} needs a first update`,
      text: `${i.summary} · ${span(i.minutes_left)} ${i.minutes_left < 0 ? "over SLA" : "left"}`,
      href: `/tickets/${encodeURIComponent(i.ticket_id)}`,
      action: "Open ticket",
    }));
  return [...fromStorms, ...fromTickets].sort((a, b) => +new Date(b.at) - +new Date(a.at));
}

/** In the top bar for admin and lead while a storm is open or a P1/P2 has no sent first message. Silent on errors. */
export function AttentionBell() {
  const role = useViewAs();
  const { data } = useAttention();
  const read = useRead();
  const [tab, setTab] = useState("all");
  if (role === "engineer" || !data || data.count === 0) return null;

  const all = entries(data.storms, data.p1_p2);
  const unread = all.filter((e) => !read.has(e.key));
  const shown = tab === "all" ? all : all.filter((e) => e.kind === tab);
  const count = (kind: Entry["kind"]) => all.filter((e) => e.kind === kind).length;
  const label = `Notifications: ${unread.length} unread of ${all.length}`;

  return (
    <Popover>
      <PopoverTrigger
        aria-label={label}
        title={label}
        className="relative grid size-11 shrink-0 place-items-center rounded-[8px] bg-raised text-foreground shadow-raised transition-colors duration-[80ms] hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none data-popup-open:bg-muted"
      >
        <Bell className="size-5" aria-hidden="true" />
        {unread.length > 0 && (
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-background bg-primary px-1 text-[11px] font-bold tabular-nums text-primary-foreground"
          >
            {unread.length}
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={8} className="w-[min(26rem,calc(100vw-2rem))] gap-3 rounded-[20px] bg-card p-3 shadow-panel ring-0">
        <div className="flex items-start justify-between gap-3 px-1 pt-1">
          <div className="flex flex-col gap-0.5">
            <PopoverTitle className="text-lg font-semibold">Notifications</PopoverTitle>
            <PopoverDescription className="text-xs text-muted-foreground">{unread.length} unread</PopoverDescription>
          </div>
          <Button
            size="sm"
            variant="destructive"
            className="rounded-[8px] border-0 bg-bad-soft text-bad"
            disabled={unread.length === 0}
            onClick={() => markRead(all.map((e) => e.key))}
          >
            Mark all read
          </Button>
        </div>

        <Tabs value={tab} onValueChange={(v) => setTab(String(v))}>
          <TabsList variant="pill" aria-label="Show" className="h-9 w-full bg-muted">
            {[
              ["all", "All", all.length],
              ["storm", "Storms", count("storm")],
              ["sla", "First updates", count("sla")],
            ].map(([value, text, n]) => (
              <TabsTrigger key={value} value={String(value)} className="flex-1 gap-1.5">
                {text}
                <span className="rounded-[4px] bg-muted px-1 text-[11px] tabular-nums text-muted-foreground">{n}</span>
              </TabsTrigger>
            ))}
            <TabsIndicator />
          </TabsList>
        </Tabs>

        <ul role="list" className="scroll-thin flex max-h-[min(28rem,70vh)] flex-col gap-2 overflow-y-auto overscroll-contain">
          {shown.length === 0 && <li className="px-2 py-6 text-center text-muted-foreground">Nothing here.</li>}
          {shown.map((e) => {
            const Icon = e.kind === "storm" ? Siren : TimerReset;
            const isUnread = !read.has(e.key);
            return (
              <li key={e.key} className="flex gap-3 rounded-[12px] bg-raised p-3 shadow-raised">
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-full",
                    e.kind === "storm" ? "bg-bad-soft text-bad" : "bg-muted text-foreground"
                  )}
                >
                  <Icon className="size-4" />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold">{e.title}</p>
                    <span className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">
                      {ago(e.at)}
                      {isUnread && <span className="size-2 rounded-full bg-primary" aria-label="unread" />}
                    </span>
                  </div>
                  <p className="text-muted-foreground">{e.text}</p>
                  <div className="mt-1 flex gap-2">
                    <Button
                      size="sm"
                      variant={e.kind === "storm" ? "default" : "secondary"}
                      className="rounded-[8px]"
                      render={<Link href={e.href} />}
                      nativeButton={false}
                      onClick={() => markRead([e.key])}
                    >
                      {e.action}
                    </Button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <Link href="/incidents" className="px-1 pb-1 text-xs font-semibold text-critical underline-offset-4 hover:underline">
          See everything on Incidents
        </Link>
      </PopoverContent>
    </Popover>
  );
}
