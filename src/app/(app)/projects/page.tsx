"use client";

import Link from "next/link";
import { useState } from "react";
import { PlusCircle, Search, Trash2, ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store";
import { COUNTRIES, PROJECT_TYPES } from "@/lib/reference";

export default function ProjectsListPage() {
  const { projects, deleteProject } = useStore();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = projects.filter((p) => {
    const matchQ =
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.sector.toLowerCase().includes(query.toLowerCase());
    const matchS = statusFilter === "all" || p.status === statusFilter;
    return matchQ && matchS;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">Mes projets</h1>
          <p className="text-sm text-[#5c7066]">
            Gérez vos dossiers en cours, brouillons et projets finalisés.
          </p>
        </div>
        <Link href="/projects/new" className="btn-primary">
          <PlusCircle className="h-4 w-4" />
          Nouveau projet
        </Link>
      </div>

      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-[#7c8e85] absolute left-3.5 top-3" />
          <input
            className="input pl-9"
            placeholder="Rechercher un projet ou un secteur..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="input sm:w-48"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">Tous les statuts</option>
          <option value="brouillon">Brouillons</option>
          <option value="en_cours">En cours</option>
          <option value="termine">Terminés</option>
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((p) => {
          const country = COUNTRIES.find((c) => c.code === p.countryCode)?.name || p.countryCode;
          const typeLabel = PROJECT_TYPES.find((t) => t.id === p.type)?.label || p.type;
          return (
            <div key={p.id} className="card p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <Link href={`/projects/${p.id}`} className="font-bold text-base hover:text-brand-700">
                    {p.name}
                  </Link>
                  <button
                    onClick={() => deleteProject(p.id)}
                    className="rounded-lg p-1.5 text-[#7c8e85] hover:bg-red-50 hover:text-red-600"
                    aria-label="Supprimer le projet"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-1 text-xs text-[#5c7066]">
                  {typeLabel} · {p.city}, {p.province} ({country})
                </div>
                <p className="mt-2.5 text-sm text-[#495c53] line-clamp-2">
                  {p.initialDescription || "Aucune description initiale."}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#f0f4f1]">
                <span className="text-xs font-semibold text-brand-700">
                  Étape {p.currentStep} / 7
                </span>
                <Link
                  href={`/projects/${p.id}/wizard`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-brand-700 hover:underline"
                >
                  Continuer <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
