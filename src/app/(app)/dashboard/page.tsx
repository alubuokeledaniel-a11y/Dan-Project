"use client";

import Link from "next/link";
import {
  FolderKanban,
  Clock,
  CheckCircle2,
  FileEdit,
  PlusCircle,
  Sparkles,
  ArrowRight,
  Bell,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { PROJECT_TYPES } from "@/lib/reference";

export default function DashboardPage() {
  const { user, projects, aiLogs, notifications } = useStore();

  const total = projects.length;
  const inProgress = projects.filter((p) => p.status === "en_cours").length;
  const completed = projects.filter((p) => p.status === "termine").length;
  const drafts = projects.filter((p) => p.status === "brouillon").length;

  const statusBadge = (s: string) => {
    if (s === "termine") return <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-[11px] font-bold text-brand-800">Terminé</span>;
    if (s === "en_cours") return <span className="rounded-full bg-gold-100 px-2.5 py-0.5 text-[11px] font-bold text-gold-800">En cours</span>;
    return <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-bold text-gray-700">Brouillon</span>;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">Bonjour, {user.name}</h1>
          <p className="text-sm text-[#5c7066]">
            Vue d&apos;ensemble de vos projets, générations IA et crédits disponibles.
          </p>
        </div>
        <Link href="/projects/new" className="btn-primary">
          <PlusCircle className="h-4 w-4" />
          Nouveau projet
        </Link>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total projets", value: total, icon: FolderKanban, color: "text-brand-700 bg-brand-50" },
          { label: "En cours", value: inProgress, icon: Clock, color: "text-gold-700 bg-gold-50" },
          { label: "Terminés", value: completed, icon: CheckCircle2, color: "text-brand-700 bg-brand-100" },
          { label: "Brouillons", value: drafts, icon: FileEdit, color: "text-gray-700 bg-gray-100" },
        ].map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="card p-4 sm:p-5 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-[#5c7066]">{k.label}</div>
                <div className="mt-1 text-2xl font-extrabold">{k.value}</div>
              </div>
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${k.color}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Graphique simple + Abonnement */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="card p-5 lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-base">Avancement des projets</h2>
            <Link href="/projects" className="text-xs font-semibold text-brand-700 hover:underline">
              Tout voir →
            </Link>
          </div>
          <div className="space-y-3">
            {projects.slice(0, 4).map((p) => {
              const pct = Math.round((p.currentStep / 7) * 100);
              const typeLabel = PROJECT_TYPES.find((t) => t.id === p.type)?.label || p.type;
              return (
                <Link
                  key={p.id}
                  href={`/projects/${p.id}`}
                  className="block rounded-xl border border-[#e3eae6] p-3.5 hover:border-brand-400 transition"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="font-bold text-sm">{p.name}</div>
                      <div className="text-xs text-[#5c7066]">
                        {typeLabel} · {p.city}, {p.province}
                      </div>
                    </div>
                    {statusBadge(p.status)}
                  </div>
                  <div className="mt-2.5 flex items-center gap-3">
                    <div className="flex-1 h-2 rounded-full bg-brand-100 overflow-hidden">
                      <div className="h-full rounded-full bg-brand-700" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs font-semibold text-[#495c53]">Étape {p.currentStep}/7</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-[#5c7066]">Abonnement actuel</span>
              <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-bold text-brand-800 uppercase">
                {user.planId}
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold">{user.credits}</span>
              <span className="text-xs text-[#5c7066]">crédits IA restants</span>
            </div>
            <Link href="/billing" className="btn-primary w-full text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Gérer l&apos;abonnement
            </Link>
          </div>

          <div className="card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm flex items-center gap-1.5">
                <Bell className="h-4 w-4 text-brand-700" />
                Notifications récentes
              </span>
              <Link href="/notifications" className="text-xs text-brand-700 hover:underline">
                Voir
              </Link>
            </div>
            <div className="space-y-2">
              {notifications.slice(0, 2).map((n) => (
                <div key={n.id} className="rounded-xl bg-[#f6f8f7] p-3 text-xs">
                  <div className="font-bold">{n.title}</div>
                  <div className="text-[#5c7066] mt-0.5">{n.body}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Historique IA */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-base">Historique des générations IA</h2>
          <Link href="/projects/new" className="text-xs font-semibold text-brand-700 inline-flex items-center gap-1">
            Lancer une génération <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#e3eae6] text-xs text-[#5c7066]">
                <th className="py-2 pr-4">Projet</th>
                <th className="py-2 pr-4">Action IA</th>
                <th className="py-2 pr-4">Crédits</th>
                <th className="py-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {aiLogs.slice(0, 5).map((l) => (
                <tr key={l.id} className="border-b border-[#f0f4f1] last:border-0">
                  <td className="py-2.5 pr-4 font-medium">{l.projectName}</td>
                  <td className="py-2.5 pr-4 text-[#495c53]">{l.action}</td>
                  <td className="py-2.5 pr-4 font-semibold text-brand-700">-{l.creditsUsed}</td>
                  <td className="py-2.5 text-xs text-[#5c7066]">
                    {new Date(l.createdAt).toLocaleDateString("fr-FR")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
