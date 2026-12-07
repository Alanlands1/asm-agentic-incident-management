"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen, Bot, CheckCheck, Inbox, CheckCircle2, ChevronRight, ClipboardList, Database, FileBarChart, FileText, History, LayoutDashboard,
  Library, ListChecks, Plug, Settings, ShieldCheck, SlidersHorizontal, SquareKanban, Ticket, TrendingUp, TriangleAlert, UserCheck, Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";
import { ROLES, useViewAs } from "@/lib/view-as";
import { REVIEW_EVENT } from "@/components/console/review-actions";
import { SidebarFooter } from "@/components/console/sidebar-footer";
import { pipelineService } from "@/services/pipeline-service";

type Child = { label: string; href: string; match: (pathname: string) => boolean };
type NavItem = {
  label: string;
  href: string;
  count?: number;
  match: (pathname: string) => boolean;
  /** A folded entry: a toggle that opens to these pages instead of a link. */
  children?: Child[];
};

const page = (label: string, href: string, exact = false): NavItem => ({
  label, href, match: exact ? (p) => p === href : (p) => p === href || p.startsWith(`${href}/`),
});
const fold = (label: string, href: string, children: NavItem[]): NavItem => ({
  label, href, children, match: (p) => children.some((c) => c.match(p)),
});

// Its count is the live review queue, filled in by the sidebar.
const REVIEW = page("Review queue", "/review");

const AGENTS = [
  page("Data Quality", "/agents/data-quality"),
  page("Rule builder", "/dq-rules"), // Data Quality's rules; its Rules and Runs pages link to each other
  page("Triage", "/agents/triage"),
  page("Resolution", "/agents/resolution"),
  page("Closure Quality", "/agents/closure"),
  page("Knowledge Builder", "/agents/knowledge"),
];
const SETTINGS = [
  page("Jira", "/settings/jira"),
  page("Confluence", "/settings/confluence"),
  page("Reference data", "/settings/reference"),
  page("Change history", "/settings/history"),
];
const REPORTS = [page("Service reports", "/reports"), page("Trends", "/trends")];

// The admin's menu, most urgent first: what is on fire, what waits for a person, who has what, then the ticket views,
// then the folded reports and agents. Settings sits apart at the bottom.
const ADMIN_MAIN: NavItem[] = [
  page("Home", "/", true),
  fold("Work queue", "/work", [page("Incidents", "/incidents"), REVIEW, page("Lead desk", "/lead")]),
  page("Project board", "/board"),
  page("All tickets", "/tickets"),
  fold("Reports", "/reports", REPORTS),
  fold("Agents", "/agents", AGENTS),
];
const ADMIN_BOTTOM: NavItem[] = [fold("Settings", "/settings", SETTINGS)];

const ICONS: Record<string, LucideIcon> = {
  "/": LayoutDashboard, "/incidents": TriangleAlert, "/trends": TrendingUp, "/reports": FileBarChart, "/tickets": Ticket, "/board": SquareKanban, "/review": CheckCircle2,
  "/dq-rules": ListChecks, "/agents": Bot, "/work": Inbox, "/agents/data-quality": ShieldCheck, "/agents/triage": SlidersHorizontal,
  "/agents/resolution": BookOpen, "/agents/closure": CheckCheck, "/agents/knowledge": Library, "/settings": Settings, "/settings/jira": Plug, "/settings/confluence": FileText,
  "/settings/reference": Database, "/settings/history": History, "/team": Users, "/my-tickets": ClipboardList, "/lead": UserCheck,
};

// Every page a persona's menu in lib/view-as.ts can name by href.
const ITEMS: NavItem[] = [
  ...ADMIN_MAIN.flatMap((i) => i.children ?? [i]),
  ...SETTINGS,
  page("Overview", "/team"),
  page("My worklist", "/my-tickets"),
];

// Which folded entries are open; kept across pages, since each page rebuilds the menu. The work queue starts open.
const opened = new Set<string>(["/work"]);

const itemBase =
  "relative flex h-10 items-center gap-2.5 rounded-[10px] px-3 text-sm font-medium text-sidebar-foreground transition-colors duration-[80ms] hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar focus-visible:outline-none";
// cn drops the idle text colour; the gradient covers the hover tint.
const itemActive =
  "gloss-primary font-semibold text-sidebar-primary-foreground";

// Each page renders its own shell, so the menu is rebuilt on every page change: keep where it was scrolled to.
let menuScroll = 0;

interface AppSidebarProps {
  /** Called after a link is followed (used to close the mobile menu). */
  onNavigate?: () => void;
  className?: string;
}

export function AppSidebar({ onNavigate, className }: AppSidebarProps) {
  const pathname = usePathname();
  const role = useViewAs();
  const roleInfo = ROLES.find((r) => r.value === role)!;
  const groups = roleInfo.nav
    ? roleInfo.nav.map((g) => ({
        label: g.label,
        items: g.items.map((e) => {
          const find = (href: string) => ITEMS.find((i) => i.href === href)!;
          return typeof e === "string" ? find(e) : fold(e.fold, "/work", e.items.map(find));
        }),
      }))
    : [{ label: "Pages", items: ADMIN_MAIN }];
  const bottom = roleInfo.nav ? [] : ADMIN_BOTTOM;
  const [, rerender] = useState(0);
  const toggle = (href: string) => {
    if (opened.has(href)) opened.delete(href);
    else opened.add(href);
    rerender((n) => n + 1);
  };

  const renderItem = (item: NavItem) => {
    const active = item.match(pathname);
    const Icon = ICONS[item.href];
    const icon = Icon && <Icon className="size-4 shrink-0" aria-hidden="true" />;
    if (item.children) {
      const open = opened.has(item.href) || active;
      return (
        <li key={item.href}>
          <button type="button" aria-expanded={open} onClick={() => toggle(item.href)} className={cn(itemBase, "w-full", active && "font-semibold")}>
            <span className="flex min-w-0 flex-1 items-center gap-1.5">
              {icon}
              <span>{item.label}</span>
            </span>
            {!open && item.children.includes(REVIEW) && waiting !== undefined && (
              <span className="min-w-6 rounded-[4px] bg-sidebar-primary px-1 py-px text-center text-xs font-semibold tabular-nums text-sidebar-primary-foreground">{waiting}</span>
            )}
            <ChevronRight className={cn("size-4 shrink-0 text-muted-foreground transition-transform duration-200", open && "rotate-90")} aria-hidden="true" />
          </button>
          {open && (
            <ul className="mt-0.5 flex flex-col gap-0.5 border-l border-sidebar-border ml-5 pl-2">
              {item.children.map((child) => {
                const childActive = child.match(pathname);
                return (
                  <li key={child.href}>
                    <Link
                      href={child.href}
                      onClick={onNavigate}
                      aria-current={childActive ? "page" : undefined}
                      className={cn(itemBase, "h-9", childActive && itemActive)}
                    >
                      <span className="flex-1">{child.label}</span>
                      {child === REVIEW && waiting !== undefined && (
                        <span className={cn("min-w-6 rounded-[4px] px-1 py-px text-center text-xs font-semibold tabular-nums text-sidebar-primary-foreground", childActive ? "bg-sidebar-primary-foreground/25" : "bg-sidebar-primary")}>{waiting}</span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </li>
      );
    }
    const count = item === REVIEW ? waiting : item.count;
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          onClick={onNavigate}
          aria-current={pathname === item.href ? "page" : undefined}
          aria-label={item.label}
          title={item.label}
          className={cn(itemBase, active && itemActive)}
        >
          <span className="flex min-w-0 flex-1 items-center gap-1.5">
            {icon}
            <span>{item.label}</span>
          </span>
          {count !== undefined && (
            <span className={cn("ml-auto min-w-6 rounded-[4px] px-1 py-px text-center text-xs font-semibold tabular-nums text-sidebar-primary-foreground", active ? "bg-sidebar-primary-foreground/25" : "bg-sidebar-primary")}>{count}</span>
          )}
        </Link>
      </li>
    );
  };

  const list = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (list.current) list.current.scrollTop = menuScroll;
  }, []);

  const [waiting, setWaiting] = useState<number>();
  useEffect(() => {
    const load = () =>
      pipelineService
        .reviewQueue()
        .then((q) => setWaiting(q.length))
        .catch(() => setWaiting(undefined)); // the link still works without the count
    load();
    window.addEventListener(REVIEW_EVENT, load);
    return () => window.removeEventListener(REVIEW_EVENT, load);
  }, [pathname]);

  return (
    <nav aria-label="Pages" className={cn("flex h-full flex-col gap-3 rounded-[24px] border border-white bg-sidebar p-3 text-sidebar-foreground shadow-panel dark:border-sidebar-border", className)}>
      {/* Only the items scroll; the footer below stays in view. */}
      <div ref={list} onScroll={(e) => { menuScroll = e.currentTarget.scrollTop; }} className="-m-1 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-1 scroll-thin">
        {groups.map((group) => (
          <ul key={group.label} aria-label={group.label} className="flex flex-col gap-0.5">
            {group.items.map(renderItem)}
          </ul>
        ))}
      </div>

      {bottom.length > 0 && (
        <ul aria-label="Settings" className="flex shrink-0 flex-col gap-0.5 border-t border-sidebar-border pt-3">
          {bottom.map(renderItem)}
        </ul>
      )}
      <SidebarFooter onNavigate={onNavigate} />
    </nav>
  );
}
