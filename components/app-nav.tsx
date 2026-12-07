"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CalendarDays,
  Flame,
  GraduationCap,
  ListChecks,
  LogOut,
  UserRound,
  Sun,
} from "lucide-react";

import { signOut } from "@/app/auth/actions";
import { cn } from "@/lib/utils";

export const navItems = [
  { href: "/", label: "Today", icon: Sun },
  { href: "/assignments", label: "Assignments", icon: ListChecks },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/grades", label: "Grades", icon: GraduationCap },
  { href: "/habits", label: "Habits", icon: Flame },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

// Desktop: fixed sidebar on the left (md and up)
export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-56 flex-col border-r border-sidebar-border bg-sidebar backdrop-blur-xl md:flex">
      <div className="flex h-20 items-center gap-2.5 px-5 font-heading text-[15px] font-semibold tracking-tight whitespace-nowrap">
        <span className="glow grid size-8 place-items-center rounded-xl bg-primary text-primary-foreground">
          <BookOpen className="size-4" />
        </span>
        Student Dashboard
      </div>
      <nav className="flex flex-col gap-1 px-3">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-all hover:bg-white/5 hover:text-foreground",
                active &&
                  "bg-sidebar-accent font-medium text-sidebar-accent-foreground before:absolute before:inset-y-2 before:-left-3 before:w-1 before:rounded-r-full before:bg-primary before:shadow-[0_0_12px_var(--primary)]"
              )}
            >
              <Icon className={cn("size-4", active && "text-primary drop-shadow-[0_0_6px_var(--primary)]")} />
              {label}
            </Link>
          );
        })}
      </nav>
      <Link
        href="/account"
        aria-current={pathname === "/account" ? "page" : undefined}
        className={cn(
          "mx-3 mt-auto flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-all hover:bg-white/5 hover:text-foreground",
          pathname === "/account" && "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
        )}
      >
        <UserRound className="size-4" />
        Account
      </Link>
      <form action={signOut} className="px-3 pb-4">
        <button
          type="submit"
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-all hover:bg-white/5 hover:text-foreground"
        >
          <LogOut className="size-4" />
          Sign out
        </button>
      </form>
    </aside>
  );
}

// Phone: tab bar fixed to the bottom (below md)
export function BottomTabs() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-5 border-t border-white/10 bg-[oklch(0.15_0.02_268/80%)] pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
      {navItems.map(({ href, label, icon: Icon }) => {
        const active = isActive(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex flex-col items-center gap-1 pt-2.5 pb-2 text-[11px] text-muted-foreground transition-colors",
              active &&
                "font-medium text-primary before:absolute before:top-0 before:h-0.5 before:w-8 before:rounded-b-full before:bg-primary before:shadow-[0_0_12px_var(--primary)]"
            )}
          >
            <Icon className={cn("size-5 transition-transform", active && "scale-110 drop-shadow-[0_0_8px_var(--primary)]")} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
