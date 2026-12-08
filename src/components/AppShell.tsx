"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  PlusCircle,
  FileText,
  CreditCard,
  Bell,
  Settings,
  HelpCircle,
  Sparkles,
  Menu,
  X,
  Shield,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useStore } from "@/lib/store";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/projects", label: "Mes projets", icon: FolderKanban },
  { href: "/projects/new", label: "Nouveau projet", icon: PlusCircle },
  { href: "/documents", label: "Documents", icon: FileText },
  { href: "/billing", label: "Abonnement & crédits", icon: CreditCard },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/settings", label: "Paramètres", icon: Settings },
  { href: "/help", label: "Aide", icon: HelpCircle },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, notifications } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const unread = notifications.filter((n) => !n.read).length;

  const NavContent = () => (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        <div className="px-1">
          <BrandLogo href="/dashboard" subtitle="Espace porteur de projet" />
        </div>

        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" &&
                item.href !== "/projects/new" &&
                pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-brand-700 text-white shadow-sm"
                    : "text-[#384a41] hover:bg-brand-50 hover:text-brand-800"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                {item.href === "/notifications" && unread > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                      active ? "bg-gold-400 text-ink" : "bg-brand-100 text-brand-800"
                    }`}
                  >
                    {unread}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3">
        <div className="rounded-2xl bg-brand-900 p-4 text-white">
          <div className="flex items-center justify-between text-xs text-brand-200">
            <span>Crédits IA</span>
            <span className="rounded-full bg-gold-500/20 px-2 py-0.5 font-semibold text-gold-300 uppercase">
              {user.planId}
            </span>
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold">{user.credits}</span>
            <span className="text-xs text-brand-200">disponibles</span>
          </div>
          <Link
            href="/billing"
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-gold-500 px-3 py-2 text-xs font-bold text-ink hover:bg-gold-400 transition"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Recharger / Upgrader
          </Link>
        </div>

        <Link
          href="/admin"
          className="flex items-center gap-2 rounded-xl border border-[#dce6e0] px-3 py-2 text-xs font-medium text-[#52665c] hover:bg-brand-50 transition"
        >
          <Shield className="h-3.5 w-3.5" />
          Espace Administrateur
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#f6f8f7]">
      {/* Sidebar desktop */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[#e3eae6] bg-white">
        <div className="sticky top-0 h-screen overflow-y-auto">
          <NavContent />
        </div>
      </aside>

      {/* Drawer mobile */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-72 bg-white h-full shadow-pop overflow-y-auto">
            <div className="flex justify-end p-3">
              <button
                onClick={() => setMobileOpen(false)}
                className="rounded-lg p-1.5 text-ink hover:bg-brand-50"
                aria-label="Fermer le menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <NavContent />
          </div>
          <div
            className="flex-1 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#e3eae6] bg-white/90 backdrop-blur px-4 sm:px-6 h-16">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden rounded-lg p-2 hover:bg-brand-50"
              aria-label="Ouvrir le menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="lg:hidden">
              <BrandLogo href="/dashboard" />
            </div>
            <span className="hidden lg:inline-block text-xs font-medium text-[#5c7066]">
              Sauvegarde automatique active · Taux de change au 08/12/2026
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/billing"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-brand-50 border border-brand-200 px-3 py-1 text-xs font-semibold text-brand-800"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold-600" />
              {user.credits} crédits
            </Link>
            <Link
              href="/notifications"
              className="relative rounded-xl p-2 hover:bg-brand-50 text-[#384a41]"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              {unread > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-gold-500" />
              )}
            </Link>
            <Link
              href="/settings"
              className="flex items-center gap-2 rounded-xl border border-[#e3eae6] bg-white px-2.5 py-1.5 hover:bg-brand-50"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-700 text-xs font-bold text-white">
                {user.name.slice(0, 2).toUpperCase()}
              </div>
              <span className="hidden sm:inline text-xs font-semibold text-ink">
                {user.name}
              </span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
