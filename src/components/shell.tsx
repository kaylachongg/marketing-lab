"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BarChart3, Bot, Briefcase, FolderOpen, Gauge, GraduationCap, Megaphone, Menu, Search, Settings, Target, TrendingUp, X } from "lucide-react";
import { dismissError, useStore } from "@/lib/store";
import { cx } from "./ui";

const NAV = [
  { href: "/", label: "Dashboard", icon: Gauge },
  { href: "/academies", label: "Marketing Academies", icon: GraduationCap },
  { href: "/ads-lab", label: "Paid Advertising Lab", icon: Megaphone },
  { href: "/seo-lab", label: "SEO & Search Lab", icon: Search },
  { href: "/analytics", label: "Marketing Analytics", icon: BarChart3 },
  { href: "/missions", label: "Marketing Missions", icon: Target },
  { href: "/ai-marketing", label: "AI Marketing", icon: Bot },
  { href: "/skills", label: "My Skills", icon: TrendingUp },
  { href: "/careers", label: "Career Pathways", icon: Briefcase },
  { href: "/portfolio", label: "My Portfolio", icon: FolderOpen },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden>
        <rect width="28" height="28" rx="7" fill="#1c372f" />
        <rect x="5" y="6" width="18" height="5" rx="1" fill="#fff" />
        <rect x="11.5" y="12" width="5" height="11" rx="1" fill="#2fc49a" />
      </svg>
      MarketingLab
    </Link>
  );
}

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname();
  const item = (href: string, label: string, Icon: typeof Gauge) => {
    const active = href === "/" ? path === "/" : path.startsWith(href);
    return (
      <Link key={href} href={href} onClick={onNavigate} aria-current={active ? "page" : undefined} className={cx("flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium", active ? "bg-rail-raised text-white" : "text-rail-text hover:bg-rail-raised/60 hover:text-white")}>
        <Icon size={18} aria-hidden className={active ? "text-[#2fc49a]" : undefined} />
        {label}
      </Link>
    );
  };
  return (
    <nav aria-label="Main" className="flex flex-1 flex-col gap-0.5">
      {NAV.map((n) => item(n.href, n.label, n.icon))}
      <div className="mt-auto border-t border-rail-raised pt-3">{item("/settings", "Settings & data", Settings)}</div>
    </nav>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  const { error } = useStore();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2">
        Skip to content
      </a>
      <aside className="no-print sticky top-0 hidden h-dvh flex-col gap-6 overflow-y-auto bg-rail px-3 py-5 lg:flex">
        <div className="px-2"><Logo /></div>
        <NavList />
      </aside>
      <div className="no-print sticky top-0 z-30 flex items-center justify-between bg-rail px-4 py-3 lg:hidden">
        <Logo />
        <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" className="rounded-lg p-2 text-white hover:bg-rail-raised">
          <Menu size={22} />
        </button>
      </div>
      <dialog ref={ref} onClose={() => setOpen(false)} onClick={(e) => e.target === ref.current && setOpen(false)} aria-label="Menu" className="m-0 h-dvh max-h-none w-[min(300px,85vw)] max-w-none bg-rail p-0 backdrop:bg-black/50">
        <div className="flex h-full flex-col gap-5 overflow-y-auto px-3 py-4">
          <div className="flex items-center justify-between px-2">
            <Logo />
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="rounded-lg p-2 text-white hover:bg-rail-raised">
              <X size={20} />
            </button>
          </div>
          <NavList onNavigate={() => setOpen(false)} />
        </div>
      </dialog>
      <main id="main" className="mx-auto w-full max-w-[1240px] px-4 py-7 sm:px-8 lg:py-9">
        {error && (
          <div role="alert" className="mb-5 flex items-start justify-between gap-4 rounded-lg bg-bad-soft px-4 py-3 text-sm">
            <span>{error}</span>
            <button type="button" onClick={dismissError} className="font-semibold text-bad hover:underline">Dismiss</button>
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
