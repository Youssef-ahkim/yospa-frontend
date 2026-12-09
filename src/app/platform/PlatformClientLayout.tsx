"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { apiFetch, getSafeRedirectPath } from "@/lib/api";
import { PaginatedQuoteRequestsResponse } from "@/types";
import { Spinner } from "@/components/ui/Spinner";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useLocale } from "@/i18n";
import {
  Building2,
  Users,
  ShieldAlert,
  User,
  LogOut,
  Shield,
  LifeBuoy,
  FileText,
} from "lucide-react";

interface NavItem {
  id: "spas" | "users" | "quotes" | "tickets" | "audit" | "account";
  nameKey: string;
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const navItems: NavItem[] = [
  { id: "spas", nameKey: "platform.spas", href: "/platform", icon: Building2 },
  { id: "users", nameKey: "platform.users", href: "/platform/users", icon: Users },
  { id: "quotes", nameKey: "platform.quotes", href: "/platform/quotes", icon: FileText },
  { id: "tickets", nameKey: "platform.tickets", href: "/platform/tickets", icon: LifeBuoy },
  { id: "audit", nameKey: "platform.audit", href: "/platform/audit", icon: ShieldAlert },
  { id: "account", nameKey: "platform.account", href: "/platform/account", icon: User },
];

function DesktopNavLinks({ newQuotesCount }: { newQuotesCount: number }) {
  const pathname = usePathname();
  const { t } = useLocale();

  return (
    <nav className="mt-1 flex-1 px-3 space-y-1">
      {navItems.map((item) => {
        const isActive =
          item.href === "/platform"
            ? pathname === "/platform" || pathname.startsWith("/platform/spas")
            : pathname === item.href || pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.id}
            href={item.href}
            className={`flex items-center gap-3 px-3.5 py-2.5 text-sm font-medium rounded-xl transition-all duration-150 ${
              isActive
                ? "bg-[#F0EAF7] text-[#7455A4] font-semibold border border-[#C9B8E2]/50 shadow-xs"
                : "text-[#33283D]/80 hover:bg-[#F0EAF7]/50 hover:text-[#7455A4]"
            }`}
          >
            <Icon
              size={18}
              className={`flex-shrink-0 transition-colors ${
                isActive ? "text-[#7455A4]" : "text-[#9275BC]"
              }`}
            />
            <span className="flex-1 truncate">{t(item.nameKey)}</span>
            {item.id === "quotes" && newQuotesCount > 0 ? (
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#7455A4] text-white tabular-nums">
                {newQuotesCount}
              </span>
            ) : (
              isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#7455A4] flex-shrink-0" />
              )
            )}
          </Link>
        );
      })}
    </nav>
  );
}

function MobileNavLinks({ newQuotesCount }: { newQuotesCount: number }) {
  const pathname = usePathname();
  const { t } = useLocale();

  return (
    <nav
      aria-label="Platform mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 backdrop-blur-md border-t border-[#EAE4F2] flex items-center justify-around px-1 shadow-lg"
    >
      {navItems.map((item) => {
        const isActive =
          item.href === "/platform"
            ? pathname === "/platform" || pathname.startsWith("/platform/spas")
            : pathname === item.href || pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.id}
            href={item.href}
            className={`relative flex-1 min-w-0 flex flex-col items-center justify-center gap-1 py-1 px-1 rounded-xl text-[10px] font-semibold transition-colors min-h-[44px] ${
              isActive ? "text-[#7455A4]" : "text-[#7A6F86] hover:text-[#33283D]"
            }`}
          >
            <div
              className={`relative w-7 h-7 flex items-center justify-center rounded-lg transition-colors ${
                isActive ? "bg-[#F0EAF7]" : ""
              }`}
            >
              <Icon size={18} />
              {item.id === "quotes" && newQuotesCount > 0 && (
                <span className="absolute -top-1 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#7455A4] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                  {newQuotesCount > 9 ? "9+" : newQuotesCount}
                </span>
              )}
            </div>
            <span className="truncate max-w-full text-center">{t(item.nameKey)}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export default function PlatformClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const { t } = useLocale();
  const [newQuotesCount, setNewQuotesCount] = useState(0);

  useEffect(() => {
    if (!isLoading && user?.role === "superuser") {
      let active = true;
      apiFetch<PaginatedQuoteRequestsResponse>("/platform/quote-requests?per_page=1")
        .then((res) => {
          if (active && res.counts) {
            setNewQuotesCount(res.counts.new ?? 0);
          }
        })
        .catch(() => {
          // Badge is non-critical; ignore transient errors
        });
      return () => {
        active = false;
      };
    }
  }, [isLoading, user]);

  useEffect(() => {
    if (!isLoading && !user) {
      if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        const currentPath = window.location.pathname + window.location.search;
        const safeNext = getSafeRedirectPath(currentPath, "superuser");
        router.replace(`/login?next=${encodeURIComponent(safeNext)}`);
      }
    } else if (!isLoading && user?.role !== "superuser") {
      router.replace("/dashboard");
    }
  }, [user, isLoading, router]);

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "SU";

  if (isLoading || !user || user.role !== "superuser") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF8FC]">
        <div className="flex flex-col items-center gap-4">
          <Image
            src="/logo.png"
            alt="Yospa logo"
            height={64}
            width={Math.round((64 * 1672) / 941)}
            className="object-contain"
            priority
          />
          <Spinner className="w-6 h-6 text-[#7455A4]" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8FC] flex text-[#33283D] w-full max-w-full overflow-x-clip">
      {/* ── Desktop & Tablet Sidebar ── */}
      <aside
        aria-label="Platform navigation"
        className="hidden md:flex flex-col md:w-[220px] lg:w-[260px] fixed inset-y-0 left-0 bg-white border-r border-[#EAE4F2] z-30 shadow-xs"
      >
        <div className="flex flex-col h-full">
          {/* Logo header */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-[#EAE4F2]">
            <Link href="/platform" className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="Yospa logo"
                height={52}
                width={Math.round((52 * 1672) / 941)}
                className="object-contain"
                priority
              />
            </Link>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-[#7455A4]/10 text-[#7455A4] border border-[#7455A4]/20">
              <Shield className="w-2.5 h-2.5" />
              Super
            </span>
          </div>

          {/* Superuser context banner */}
          <div className="px-4 pt-4 pb-2 flex-shrink-0">
            <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-gradient-to-r from-[#FAF8FC] to-[#F0EAF7]/60 border border-[#C9B8E2]/60">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7455A4] to-[#9275BC] flex items-center justify-center flex-shrink-0 text-white shadow-xs">
                <Shield className="w-4 h-4" />
              </div>
              <div className="truncate min-w-0">
                <p className="text-[10px] font-semibold text-[#7455A4] uppercase tracking-wider leading-none">
                  YoSpa Core
                </p>
                <p className="text-xs font-semibold text-[#33283D] truncate mt-0.5">
                  {t("platform.title")}
                </p>
              </div>
            </div>
          </div>

          <div className="px-5 pt-3 pb-1 text-[11px] font-semibold text-[#9275BC]/90 uppercase tracking-wider flex-shrink-0">
            {t("nav.mainMenu")}
          </div>

          <Suspense fallback={null}>
            <DesktopNavLinks newQuotesCount={newQuotesCount} />
          </Suspense>

          {/* User profile footer with Language Switcher */}
          <div className="flex-shrink-0 p-4 border-t border-[#EAE4F2] bg-white space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#7A6F86]">Langue / Language</span>
              <LanguageSwitcher />
            </div>

            <div className="flex items-center gap-3 px-2 py-2 rounded-xl bg-[#FAF8FC] border border-[#EAE4F2]/80">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7455A4] to-[#9275BC] flex items-center justify-center flex-shrink-0 shadow-xs">
                <span className="text-white text-xs font-bold">{initials}</span>
              </div>
              <div className="truncate flex-1 min-w-0">
                <p className="text-xs font-semibold text-[#33283D] truncate leading-tight">
                  {user.name}
                </p>
                <p className="text-[11px] text-[#9275BC] truncate leading-tight mt-0.5">
                  {user.email}
                </p>
              </div>
            </div>
            <button
              onClick={logout}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-[#6E627C] hover:text-red-600 hover:bg-red-50/80 border border-[#EAE4F2] hover:border-red-100 transition-all cursor-pointer min-h-[40px]"
            >
              <LogOut className="w-3.5 h-3.5" />
              {t("common.signOut")}
            </button>
          </div>
        </div>
      </aside>

      {/* ── Mobile Top Bar ── */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-40 h-14 bg-white/95 backdrop-blur-md border-b border-[#EAE4F2] flex items-center justify-between px-4 shadow-xs">
        <div className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Yospa logo"
            height={42}
            width={Math.round((42 * 1672) / 941)}
            className="object-contain"
          />
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded bg-[#7455A4]/10 text-[#7455A4] border border-[#7455A4]/20">
            Platform
          </span>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher showIcon={false} />
          <button
            onClick={logout}
            aria-label="Sign out"
            className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold text-[#6E627C] hover:text-red-600 hover:bg-red-50 transition-colors min-h-[40px] cursor-pointer"
          >
            <LogOut size={14} />
            <span className="hidden xs:inline sm:inline">{t("nav.exit")}</span>
          </button>
        </div>
      </header>

      {/* ── Main Content Area ── */}
      <main className="flex-1 md:pl-[220px] lg:pl-[260px] flex flex-col min-h-screen min-w-0 w-full overflow-x-clip">
        <div className="flex-1 pt-18 md:pt-6 pb-24 md:pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto min-w-0">
          {children}
        </div>
      </main>

      {/* ── Mobile Bottom Navigation Bar ── */}
      <Suspense fallback={null}>
        <MobileNavLinks newQuotesCount={newQuotesCount} />
      </Suspense>
    </div>
  );
}
