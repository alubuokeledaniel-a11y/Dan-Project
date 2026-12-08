"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useStore } from "@/lib/store";
import { CurrencyCode, EXCHANGE_RATES_TO_USD, EXCHANGE_RATE_DATE } from "@/lib/reference";
import { computeFinance, formatMoney, FinanceInputs } from "@/lib/finance";

export default function ProjectFinancePage() {
  const { id } = useParams<{ id: string }>();
  const { projects, updateProject } = useStore();
  const project = projects.find((p) => p.id === id);

  if (!project) return <div className="card p-8 text-center">Projet introuvable</div>;

  const f = project.finance;
  const out = computeFinance(f);

  const setNum = (key: keyof FinanceInputs, val: number) => {
    updateProject(project.id, { finance: { ...f, [key]: isNaN(val) ? 0 : val } });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href={`/projects/${project.id}`} className="inline-flex items-center gap-1 text-xs font-semibold text-[#5c7066] hover:text-brand-700">
            <ArrowLeft className="h-3.5 w-3.5" /> {project.name}
          </Link>
          <h1 className="text-2xl font-extrabold mt-1">Plan financier déterministe</h1>
          <p className="text-xs text-[#5c7066]">
            Calculs exacts et auditables · Taux de change de référence : <strong>{EXCHANGE_RATE_DATE}</strong>
          </p>
        </div>

        <select
          className="input w-48"
          value={f.currency}
          onChange={(e) => updateProject(project.id, { finance: { ...f, currency: e.target.value as CurrencyCode } })}
        >
          {Object.entries(EXCHANGE_RATES_TO_USD).map(([code, info]) => (
            <option key={code} value={code}>{code} — {info.name}</option>
          ))}
        </select>
      </div>

      {/* Résumé indicateurs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="text-xs text-[#5c7066]">Budget de démarrage</div>
          <div className="mt-1 text-xl font-extrabold">{formatMoney(out.startupBudget, f.currency)}</div>
        </div>
        <div className="card p-4">
          <div className="text-xs text-[#5c7066]">Besoin en fonds de roulement</div>
          <div className="mt-1 text-xl font-extrabold">{formatMoney(out.workingCapitalNeed, f.currency)}</div>
        </div>
        <div className="card p-4">
          <div className="text-xs text-[#5c7066]">Seuil de rentabilité</div>
          <div className="mt-1 text-xl font-extrabold text-brand-700">
            {out.breakEvenMonths ? `${out.breakEvenMonths} mois` : "—"}
          </div>
          <div className="text-[11px] text-[#5c7066]">
            {formatMoney(out.breakEvenRevenueAnnual, f.currency)} / an
          </div>
        </div>
        <div className="card p-4">
          <div className="text-xs text-[#5c7066]">Écart de financement</div>
          <div className={`mt-1 text-xl font-extrabold ${out.financingGap >= 0 ? "text-brand-700" : "text-red-600"}`}>
            {formatMoney(out.financingGap, f.currency)}
          </div>
        </div>
      </div>

      {/* Saisies */}
      <div className="card p-6 space-y-4">
        <h2 className="font-bold text-base">Hypothèses financières</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { k: "equipmentsCost", label: "Équipements" },
            { k: "infrastructureCost", label: "Infrastructures" },
            { k: "initialStockCost", label: "Stock initial" },
            { k: "adminSetupCost", label: "Frais d'installation" },
            { k: "monthlyFixedCosts", label: "Charges fixes / mois" },
            { k: "variableCostRatePercent", label: "Charges variables (% CA)" },
            { k: "monthlyRevenueYear1", label: "CA mensuel (An 1)" },
            { k: "annualGrowthRatePercent", label: "Croissance annuelle (%)" },
            { k: "ownContribution", label: "Apport personnel" },
            { k: "requestedLoan", label: "Financement demandé" },
            { k: "loanAnnualRatePercent", label: "Taux d'intérêt (% / an)" },
            { k: "workingCapitalDays", label: "Jours de BFR" },
          ].map((field) => (
            <div key={field.k}>
              <label className="label">{field.label}</label>
              <input
                type="number"
                className="input"
                value={f[field.k as keyof FinanceInputs] as number}
                onChange={(e) => setNum(field.k as keyof FinanceInputs, Number(e.target.value))}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Compte de résultat 3 ans */}
      <div className="card p-6">
        <h2 className="font-bold text-base mb-4">Compte de résultat & trésorerie prévisionnelle (3 ans)</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#e3eae6] text-xs text-[#5c7066]">
                <th className="py-2 pr-4">Indicateur</th>
                {out.incomeStatements.map((s) => (
                  <th key={s.year} className="py-2 pr-4">Année {s.year}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { label: "Chiffre d'affaires", key: "revenue" },
                { label: "Charges variables", key: "variableCosts" },
                { label: "Charges fixes", key: "fixedCosts" },
                { label: "Résultat d'exploitation", key: "operatingProfit" },
                { label: "Intérêts financiers", key: "interestExpense" },
                { label: "Résultat net", key: "netProfit", bold: true },
                { label: "Trésorerie cumulée", key: "cumulativeCashFlow", bold: true },
              ].map((row) => (
                <tr key={row.key} className="border-b border-[#f0f4f1] last:border-0">
                  <td className={`py-2.5 pr-4 ${row.bold ? "font-bold" : ""}`}>{row.label}</td>
                  {out.incomeStatements.map((s) => (
                    <td key={s.year} className={`py-2.5 pr-4 ${row.bold ? "font-bold text-brand-800" : ""}`}>
                      {formatMoney((s as any)[row.key], f.currency)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
