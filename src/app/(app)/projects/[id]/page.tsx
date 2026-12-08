"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Compass,
  FileEdit,
  Calculator,
  FileDown,
  Bot,
  ArrowLeft,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { COUNTRIES, PROJECT_TYPES } from "@/lib/reference";
import { computeFinance, formatMoney } from "@/lib/finance";

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { projects } = useStore();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="card p-8 text-center space-y-3">
        <h1 className="text-xl font-bold">Projet introuvable</h1>
        <Link href="/projects" className="btn-primary">Retour aux projets</Link>
      </div>
    );
  }

  const country = COUNTRIES.find((c) => c.code === project.countryCode)?.name || project.countryCode;
  const typeLabel = PROJECT_TYPES.find((t) => t.id === project.type)?.label || project.type;
  const fin = computeFinance(project.finance);

  const modules = [
    { href: `/projects/${id}/wizard`, title: "Parcours guidé (7 étapes)", desc: "Compléter étape par étape avec l'IA", icon: Compass },
    { href: `/projects/${id}/editor`, title: "Éditeur de sections", desc: "Modifier et régénérer les 18 sections", icon: FileEdit },
    { href: `/projects/${id}/finance`, title: "Plan financier déterministe", desc: "Budget, BFR, seuil de rentabilité, 3 ans", icon: Calculator },
    { href: `/projects/${id}/documents`, title: "Documents & Exports", desc: "PDF, DOCX, XLSX, PPTX", icon: FileDown },
    { href: `/projects/${id}/assistant`, title: "Assistant IA contextuel", desc: "Questions, reformulation, cohérence", icon: Bot },
  ];

  return (
    <div className="space-y-6">
      <Link href="/projects" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5c7066] hover:text-brand-700">
        <ArrowLeft className="h-3.5 w-3.5" /> Tous les projets
      </Link>

      <div className="card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-bold text-brand-800">
            {typeLabel}
          </span>
          <h1 className="mt-2 text-2xl font-extrabold">{project.name}</h1>
          <p className="text-sm text-[#5c7066]">
            {project.promoter} · {project.city}, {project.province} ({country})
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="rounded-xl bg-[#f6f8f7] px-4 py-2.5 text-right">
            <div className="text-[11px] text-[#5c7066]">Budget de démarrage</div>
            <div className="text-lg font-extrabold">{formatMoney(fin.startupBudget, project.finance.currency)}</div>
          </div>
          <div className="rounded-xl bg-[#f6f8f7] px-4 py-2.5 text-right">
            <div className="text-[11px] text-[#5c7066]">Seuil de rentabilité</div>
            <div className="text-lg font-extrabold text-brand-700">
              {fin.breakEvenMonths ? `${fin.breakEvenMonths} mois` : "—"}
            </div>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {modules.map((m) => {
          const Icon = m.icon;
          return (
            <Link key={m.href} href={m.href} className="card p-5 hover:border-brand-500 transition space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="font-bold text-base">{m.title}</h2>
              <p className="text-xs text-[#5c7066]">{m.desc}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
