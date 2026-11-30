"use client";

import { useEffect, Suspense, useState, useCallback, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { usePermissions } from "@/lib/permissions";
import { getSafeRedirectPath } from "@/lib/api";
import { Spinner } from "@/components/ui/Spinner";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useLocale } from "@/i18n";
import Image from "next/image";
import {
  Users,
  Calendar,
  Settings,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
  Sparkles,
  UserCog,
  MoreHorizontal,
  LifeBuoy,
  Package,
  UsersRound,
} from "lucide-react";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { canManageStaff, canManageTickets } = usePermissions();
  const { t } = useLocale();

  const navItems = [
    { name: t("nav.overview"), href: "/dashboard", icon: LayoutDashboard },
    { name: t("nav.clients"), href: "/dashboard/clients", icon: Users },
    { name: t("nav.reservations"), href: "/dashboard/reservations", icon: Calendar },
    { name: t("nav.services"), href: "/dashboard/services", icon: Sparkles },
    { name: t("nav.products"), href: "/dashboard/products", icon: Package },
    { name: t("nav.teams"), href: "/dashboard/teams", icon: UsersRound },
    ...(canManageStaff ? [{ name: t("nav.staff"), href: "/dashboard/staff", icon: UserCog }] : []),
    ...(canManageTickets ? [{ name: t("nav.support"), href: "/dashboard/tickets", icon: LifeBuoy }] : []),
    { name: t("nav.settings"), href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <div className="space-y-1">
      {navItems.map((item) => {
        const isTeamsActive =
          item.href === "/dashboard/teams" &&
          (pathname.startsWith("/dashboard/teams") || pathname.startsWith("/dashboard/therapists"));
        const isActive =
          pathname === item.href ||
          (item.href !== "/dashboard" && pathname.startsWith(item.href)) ||
          isTeamsActive;
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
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
            <span className="flex-1">{item.name}</span>
            {isActive && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#7455A4] flex-shrink-0" />
            )}
          </Link>
        );
      })}
    </div>
  );
}

function BottomTabBar() {
  const pathname = usePathname();
  const { canManageStaff, canManageTickets } = usePermissions();
  const { t } = useLocale();
  const [moreOpen, setMoreOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const moreItems = [
    { name: t("nav.products"), href: "/dashboard/products", icon: Package },
    { name: t("nav.teams"), href: "/dashboard/teams", icon: UsersRound },
    ...(canManageStaff ? [{ name: t("nav.staff"), href: "/dashboard/staff", icon: UserCog }] : []),
    ...(canManageTickets ? [{ name: t("nav.support"), href: "/dashboard/tickets", icon: LifeBuoy }] : []),
    { name: t("nav.settings"), href: "/dashboard/settings", icon: Settings },
  ];

  const isMoreActive = moreItems.some((item) => {
    if (item.href === "/dashboard/teams") {
      return pathname.startsWith("/dashboard/teams") || pathname.startsWith("/dashboard/therapists");
    }
    return pathname === item.href || pathname.startsWith(item.href);
  });

  // Close menu on click outside or Escape
  useEffect(() => {
    if (!moreOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setMoreOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [moreOpen]);

  const primaryTabs = [
    { name: t("nav.overview"), href: "/dashboard", icon: LayoutDashboard },
    { name: t("nav.reservations"), href: "/dashboard/reservations", icon: Calendar },
    { name: t("nav.clients"), href: "/dashboard/clients", icon: Users },
    { name: t("nav.services"), href: "/dashboard/services", icon: Sparkles },
  ];

  return (
    <>
      {/* Mobile More Popover Menu */}
      {moreOpen && (
        <div
          ref={menuRef}
          role="menu"
          aria-label="Additional navigation options"
          className="fixed bottom-16 right-3 z-50 w-52 bg-white rounded-2xl border border-[#EAE4F2] shadow-xl p-1.5 space-y-1 animate-in fade-in slide-in-from-bottom-2 duration-150"
        >
          <div className="px-3 py-1.5 text-[10px] font-bold text-[#7A6F86] uppercase tracking-wider border-b border-[#FAF8FC]">
            {t("nav.morePages")}
          </div>
          {moreItems.map((item) => {
            const isTeamsActive =
              item.href === "/dashboard/teams" &&
              (pathname.startsWith("/dashboard/teams") || pathname.startsWith("/dashboard/therapists"));
            const isActive =
              pathname === item.href ||
              pathname.startsWith(item.href) ||
              isTeamsActive;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                role="menuitem"
                onClick={() => setMoreOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 text-xs font-semibold rounded-xl transition-colors ${
                  isActive
                    ? "bg-[#F0EAF7] text-[#7455A4]"
                    : "text-[#33283D] hover:bg-[#FAF8FC] hover:text-[#7455A4]"
                }`}
              >
                <Icon size={16} className={isActive ? "text-[#7455A4]" : "text-[#9275BC]"} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>
      )}

      {/* Fixed Bottom Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#EAE4F2] flex md:hidden safe-area-pb shadow-lg"
      >
        {primaryTabs.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 min-w-0 min-h-[48px] flex flex-col items-center justify-center gap-1 py-1 px-1 text-[10px] font-semibold tracking-tight transition-colors ${
                isActive ? "text-[#7455A4]" : "text-[#7A6F86] hover:text-[#33283D]"
              }`}
            >
              <div
                className={`w-6 h-6 flex items-center justify-center rounded-lg transition-colors ${
                  isActive ? "bg-[#F0EAF7]" : ""
                }`}
              >
                <Icon size={16} />
              </div>
              <span className="truncate max-w-full text-center">{item.name}</span>
            </Link>
          );
        })}

        {/* More Tab Button */}
        <button
          ref={buttonRef}
          type="button"
          aria-haspopup="true"
          aria-expanded={moreOpen}
          aria-label="More navigation options"
          onClick={() => setMoreOpen((prev) => !prev)}
          className={`flex-1 min-w-0 min-h-[48px] flex flex-col items-center justify-center gap-1 py-1 px-1 text-[10px] font-semibold tracking-tight transition-colors cursor-pointer ${
            isMoreActive || moreOpen
              ? "text-[#7455A4]"
              : "text-[#7A6F86] hover:text-[#33283D]"
          }`}
        >
          <div
            className={`w-6 h-6 flex items-center justify-center rounded-lg transition-colors ${
              isMoreActive || moreOpen ? "bg-[#F0EAF7]" : ""
            }`}
          >
            <MoreHorizontal size={16} />
          </div>
          <span className="truncate max-w-full text-center">{t("common.more")}</span>
        </button>
      </nav>
    </>
  );
}

export default function DashboardClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const { t } = useLocale();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        const currentPath = window.location.pathname + window.location.search;
        const safeNext = getSafeRedirectPath(currentPath, null);
        router.replace(`/login?next=${encodeURIComponent(safeNext)}`);
      }
    } else if (!isLoading && user?.role === "superuser") {
      router.replace("/platform");
    }
  }, [user, isLoading, router]);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "?";

  // Prevent flash of protected content while session is loading or if user is invalid.
  if (isLoading || !user) {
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
    <div className="min-h-screen bg-[#FAF8FC] flex text-[#33283D] w-full max-w-[100vw] overflow-x-hidden">
      {/* ── Desktop Sidebar ── */}
      <div className="hidden md:flex flex-col w-[260px] fixed inset-y-0 left-0 bg-white border-r border-[#EAE4F2] z-30 shadow-xs">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center px-6 border-b border-[#EAE4F2]">
            <Image
              src="/logo.png"
              alt="Yospa logo"
              height={56}
              width={Math.round((56 * 1672) / 941)}
              className="object-contain"
            />
          </div>

          {/* Active Spa Badge */}
          <div className="px-4 pt-5 pb-3 flex-shrink-0">
            <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#FAF8FC] border border-[#C9B8E2]/60 shadow-xs">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#7455A4] to-[#9275BC] flex items-center justify-center flex-shrink-0 text-white shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="truncate min-w-0">
                <p className="text-[10px] font-semibold text-[#7455A4] uppercase tracking-wider leading-none">
                  {t("nav.activeSpa")}
                </p>
                <p className="text-xs font-semibold text-[#33283D] truncate mt-0.5">
                  {user?.spa?.name ?? (isLoading ? t("common.loading") : "—")}
                </p>
              </div>
            </div>
          </div>

          <div className="px-5 pt-3 pb-1 text-[11px] font-semibold text-[#9275BC]/90 uppercase tracking-wider flex-shrink-0">
            {t("nav.mainMenu")}
          </div>

          <Suspense fallback={null}>
            <nav className="mt-1 flex-1 px-3">
              <NavLinks />
            </nav>
          </Suspense>

          <div className="flex-1" />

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
                  {user?.name || (isLoading ? t("common.loading") : "User")}
                </p>
                <p className="text-[11px] text-[#9275BC] truncate leading-tight mt-0.5">
                  {user?.email || ""}
                </p>
              </div>
            </div>
            <button
              onClick={logout}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-[#6E627C] hover:text-red-600 hover:bg-red-50/80 border border-[#EAE4F2] hover:border-red-100 transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              {t("common.signOut")}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Top Bar ── */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 h-14 bg-white/95 backdrop-blur-md border-b border-[#EAE4F2] flex items-center justify-between px-4 shadow-xs">
        <div className="flex items-center">
          <Image
            src="/logo.png"
            alt="Yospa logo"
            height={46}
            width={Math.round((46 * 1672) / 941)}
            className="object-contain"
          />
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            onClick={() => setDrawerOpen(true)}
            className="p-2 rounded-xl text-[#33283D] hover:bg-[#F0EAF7] transition-colors cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* ── Mobile Drawer ── */}
      {drawerOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 z-50 bg-[#33283D]/30 backdrop-blur-xs"
            onClick={closeDrawer}
          />
          <div className="md:hidden fixed top-0 right-0 bottom-0 z-50 w-72 bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between px-5 h-14 border-b border-[#EAE4F2] flex-shrink-0">
              <Image
                src="/logo.png"
                alt="Yospa logo"
                height={46}
                width={Math.round((46 * 1672) / 941)}
                className="object-contain"
              />
              <button
                onClick={closeDrawer}
                className="p-1.5 rounded-lg text-[#7A6F86] hover:text-[#33283D] hover:bg-[#F0EAF7] transition-colors cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-4 pt-4 pb-2 flex-shrink-0">
              <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#FAF8FC] border border-[#C9B8E2]/60">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#7455A4] to-[#9275BC] flex items-center justify-center flex-shrink-0 text-white">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="truncate min-w-0">
                  <p className="text-[10px] font-semibold text-[#7455A4] uppercase tracking-wider leading-none">
                    {t("nav.activeSpa")}
                  </p>
                  <p className="text-sm font-semibold text-[#33283D] truncate mt-0.5">
                    {user?.spa?.name ?? "—"}
                  </p>
                </div>
              </div>
            </div>

            <p className="px-5 pt-3 pb-1 text-[11px] font-semibold text-[#9275BC] uppercase tracking-wider flex-shrink-0">
              {t("nav.mainMenu")}
            </p>

            <nav className="flex-1 overflow-y-auto px-3 space-y-1 pb-4">
              <Suspense fallback={null}>
                <NavLinks onNavigate={closeDrawer} />
              </Suspense>
            </nav>

            <div className="flex-shrink-0 p-4 border-t border-[#EAE4F2] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#7A6F86]">Langue / Language</span>
                <LanguageSwitcher />
              </div>

              <div className="flex items-center gap-3 px-2 py-2 bg-[#FAF8FC] rounded-xl border border-[#EAE4F2]">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7455A4] to-[#9275BC] flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">
                  {initials}
                </div>
                <div className="truncate flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#33283D] truncate leading-tight">
                    {user?.name || "User"}
                  </p>
                  <p className="text-xs text-[#9275BC] truncate leading-tight">
                    {user?.email || ""}
                  </p>
                </div>
              </div>
              <button
                onClick={() => { logout(); closeDrawer(); }}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-[#6E627C] hover:text-red-600 hover:bg-red-50 border border-[#EAE4F2] transition-all cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                {t("common.signOut")}
              </button>
            </div>
          </div>
        </>
      )}

      {/* ── Main Content ── */}
      <div className="flex-1 md:pl-[260px] flex flex-col min-h-screen min-w-0 w-full overflow-x-hidden">
        <main className="flex-1 pb-24 md:pb-12 pt-14 md:pt-0 min-w-0 w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 min-w-0 w-full">
            {children}
          </div>
        </main>
      </div>

      {/* ── Mobile Bottom Tab Bar ── */}
      <Suspense fallback={null}>
        <BottomTabBar />
      </Suspense>
    </div>
  );
}
