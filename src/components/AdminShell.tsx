"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Users,
  CreditCard,
  Receipt,
  Layers,
  Coins,
  FolderTree,
  FileCode2,
  Cpu,
  Globe,
  Bell,
  ScrollText,
  Settings,
  ArrowLeft,
  Lock,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const ADMIN_NAV = [
  { href: "/admin", label: "Vue d'ensemble", icon: BarChart3 },
  { href: "/admin/users", label: "Utilisateurs", icon: Users },
  { href: "/admin/subscriptions", label: "Abonnements", icon: CreditCard },
  { href: "/admin/payments", label: "Paiements", icon: Receipt },
  { href: "/admin/plans", label: "Offres & tarifs", icon: Layers },
  { href: "/admin/credits", label: "Crédits IA", icon: Coins },
  { href: "/admin/categories", label: "Catégories", icon: FolderTree },
  { href: "/admin/templates", label: "Modèles", icon: FileCode2 },
  { href: "/admin/ai-providers", label: "Fournisseurs IA", icon: Cpu },
  { href: "/admin/reference", label: "Pays & devises", icon: Globe },
  { href: "/admin/notifications", label: "Notifications", icon: Bell },
  { href: "/admin/logs", label: "Journaux", icon: ScrollText },
  { href: "/admin/settings", label: "Paramètres", icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex bg-[#f3f5f4]">
      <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between bg-brand-950 text-white p-4">
        <div className="space-y-5">
          <BrandLogo href="/admin" dark subtitle="Administration plateforme" />
          <div className="rounded-xl bg-brand-900/80 border border-brand-800 px-3 py-2 text-[11px] text-brand-200 flex items-center gap-2">
            <Lock className="h-3.5 w-3.5 text-gold-400 shrink-0" />
            <span>Contenus privés des projets inaccessibles</span>
          </div>
          <nav className="space-y-0.5">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium transition ${
                    active
                      ? "bg-gold-500 text-ink font-semibold"
                      : "text-brand-200 hover:bg-brand-900 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <Link
          href="/dashboard"
          className="flex items-center gap-2 rounded-xl border border-brand-800 px-3 py-2 text-xs font-medium text-brand-200 hover:bg-brand-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Retour espace utilisateur
        </Link>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b border-[#e3eae6] bg-white px-6 flex items-center justify-between">
          <span className="text-sm font-bold text-ink">
            Console d&apos;administration — Dan_project
          </span>
          <Link href="/dashboard" className="text-xs font-semibold text-brand-700 hover:underline">
            Espace utilisateur →
          </Link>
        </header>
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
