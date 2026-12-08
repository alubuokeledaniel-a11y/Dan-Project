"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Sparkles, Check, ArrowLeft, ArrowRight, AlertCircle } from "lucide-react";
import { useStore } from "@/lib/store";
import { COUNTRIES, CurrencyCode, EXCHANGE_RATES_TO_USD, EXCHANGE_RATE_DATE, PROJECT_TYPES } from "@/lib/reference";
import { computeFinance, formatMoney } from "@/lib/finance";

const STEPS = [
  "1. Informations générales",
  "2. Présentation",
  "3. Marché & SWOT",
  "4. Plan opérationnel",
  "5. Plan financier",
  "6. Impact durable",
  "7. Dossier final",
];

export default function ProjectWizardPage() {
  const { id } = useParams<{ id: string }>();
  const { projects, updateProject, consumeCredits } = useStore();
  const project = projects.find((p) => p.id === id);

  const [step, setStep] = useState<number>(project?.currentStep || 1);
  const [aiNotice, setAiNotice] = useState<string>("");

  if (!project) {
    return (
      <div className="card p-8 text-center">
        <p className="font-bold">Projet introuvable</p>
        <Link href="/projects" className="btn-primary mt-4">Retour</Link>
      </div>
    );
  }

  const goStep = (next: number) => {
    setStep(next);
    updateProject(project.id, {
      currentStep: Math.max(project.currentStep, next),
      status: next === 7 ? "termine" : "en_cours",
    });
  };

  const handleAiFillStep = () => {
    const ok = consumeCredits(2, project.id, project.name, `Assistance IA — ${STEPS[step - 1]}`);
    if (!ok) {
      setAiNotice("Crédits IA insuffisants. Rechargez votre compte dans Abonnement & crédits.");
      return;
    }
    const countryName = COUNTRIES.find((c) => c.code === project.countryCode)?.name || project.countryCode;

    if (step === 2) {
      updateProject(project.id, {
        context:
          project.context ||
          `À ${project.city} (${countryName}), le secteur ${project.sector} connaît une demande soutenue mais manque d'acteurs structurés.`,
        problem:
          project.problem ||
          `Les clients locaux peinent à trouver une offre fiable, régulière et adaptée à leur pouvoir d'achat.`,
        justification:
          project.justification ||
          `Le projet ${project.name} répond à ce besoin par une approche locale, maîtrisée et créatrice d'emplois.`,
        vision: project.vision || `Devenir une référence locale reconnue dans le secteur ${project.sector}.`,
        mission: project.mission || `Offrir un service/produit de qualité adapté aux réalités de ${project.city}.`,
      });
    } else if (step === 3) {
      updateProject(project.id, {
        targetMarket:
          project.targetMarket ||
          `Ménages et PME de ${project.city} (${project.province}). [Hypothèse de taille de marché à valider par enquête terrain.]`,
        demandAnalysis:
          project.demandAnalysis ||
          `Demande estimée croissante selon les observations locales (aucune statistique officielle inventée ; données à confirmer).`,
        risks:
          project.risks ||
          `Risques identifiés : coupures d'énergie, fluctuations des coûts d'approvisionnement, délais logistiques.`,
      });
    } else if (step === 4) {
      updateProject(project.id, {
        mainActivities:
          project.mainActivities ||
          `Approvisionnement local, production/prestation, contrôle qualité, commercialisation et suivi client.`,
        timeline:
          project.timeline ||
          `Mois 1 : formalités & aménagement · Mois 2 : équipements & recrutement · Mois 3 : lancement commercial.`,
      });
    } else if (step === 6) {
      updateProject(project.id, {
        economicImpact:
          project.economicImpact ||
          `Création de valeur ajoutée locale et dynamisation des fournisseurs de ${project.province}.`,
        socialImpact:
          project.socialImpact ||
          `Création d'emplois stables pour les jeunes et amélioration de l'offre locale.`,
      });
    }
    setAiNotice("Contenu structuré par l'IA (-2 crédits). Vérifiez et personnalisez chaque champ.");
  };

  const fin = computeFinance(project.finance);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href={`/projects/${project.id}`} className="inline-flex items-center gap-1 text-xs font-semibold text-[#5c7066] hover:text-brand-700">
            <ArrowLeft className="h-3.5 w-3.5" /> {project.name}
          </Link>
          <h1 className="text-xl sm:text-2xl font-extrabold mt-1">Parcours guidé de création</h1>
        </div>
        <button onClick={handleAiFillStep} className="btn-gold text-xs sm:text-sm">
          <Sparkles className="h-4 w-4" />
          Aider avec l&apos;IA (-2 crédits)
        </button>
      </div>

      {aiNotice && (
        <div className="rounded-xl border border-gold-300 bg-gold-50 px-4 py-3 text-xs font-medium text-gold-900 flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{aiNotice}</span>
        </div>
      )}

      {/* Stepper */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {STEPS.map((label, idx) => {
          const n = idx + 1;
          const active = step === n;
          const done = project.currentStep > n;
          return (
            <button
              key={label}
              onClick={() => goStep(n)}
              className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold border transition flex items-center gap-1.5 ${
                active
                  ? "bg-brand-700 text-white border-brand-700"
                  : done
                  ? "bg-brand-50 text-brand-800 border-brand-200"
                  : "bg-white text-[#495c53] border-[#e3eae6]"
              }`}
            >
              {done && <Check className="h-3.5 w-3.5" />}
              {label}
            </button>
          );
        })}
      </div>

      {/* Contenu étape */}
      <div className="card p-6 space-y-5">
        {step === 1 && (
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="label">Nom du projet</label>
              <input className="input" value={project.name} onChange={(e) => updateProject(project.id, { name: e.target.value })} />
            </div>
            <div>
              <label className="label">Type de projet</label>
              <select className="input" value={project.type} onChange={(e) => updateProject(project.id, { type: e.target.value as any })}>
                {PROJECT_TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Secteur d&apos;activité</label>
              <input className="input" value={project.sector} onChange={(e) => updateProject(project.id, { sector: e.target.value })} />
            </div>
            <div>
              <label className="label">Ville / Territoire</label>
              <input className="input" value={project.city} onChange={(e) => updateProject(project.id, { city: e.target.value })} />
            </div>
            <div>
              <label className="label">Porteur du projet</label>
              <input className="input" value={project.promoter} onChange={(e) => updateProject(project.id, { promoter: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Description initiale</label>
              <textarea rows={3} className="input" value={project.initialDescription} onChange={(e) => updateProject(project.id, { initialDescription: e.target.value })} />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Contexte</label>
              <textarea rows={3} className="input" value={project.context} onChange={(e) => updateProject(project.id, { context: e.target.value })} />
            </div>
            <div>
              <label className="label">Problématique</label>
              <textarea rows={3} className="input" value={project.problem} onChange={(e) => updateProject(project.id, { problem: e.target.value })} />
            </div>
            <div>
              <label className="label">Justification</label>
              <textarea rows={3} className="input" value={project.justification} onChange={(e) => updateProject(project.id, { justification: e.target.value })} />
            </div>
            <div>
              <label className="label">Vision & Mission</label>
              <textarea rows={3} className="input" value={project.vision} onChange={(e) => updateProject(project.id, { vision: e.target.value })} />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="rounded-xl bg-brand-50 border border-brand-200 p-3 text-xs text-brand-900">
              Règle Dan_project : aucune statistique de marché n&apos;est inventée. Toute estimation non sourcée reste marquée « hypothèse à valider ».
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Marché cible</label>
                <textarea rows={3} className="input" value={project.targetMarket} onChange={(e) => updateProject(project.id, { targetMarket: e.target.value })} />
              </div>
              <div>
                <label className="label">Analyse de la demande</label>
                <textarea rows={3} className="input" value={project.demandAnalysis} onChange={(e) => updateProject(project.id, { demandAnalysis: e.target.value })} />
              </div>
              <div>
                <label className="label">Concurrence</label>
                <textarea rows={3} className="input" value={project.competition} onChange={(e) => updateProject(project.id, { competition: e.target.value })} />
              </div>
              <div>
                <label className="label">Risques identifiés</label>
                <textarea rows={3} className="input" value={project.risks} onChange={(e) => updateProject(project.id, { risks: e.target.value })} />
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Activités principales</label>
              <textarea rows={3} className="input" value={project.mainActivities} onChange={(e) => updateProject(project.id, { mainActivities: e.target.value })} />
            </div>
            <div>
              <label className="label">Équipements & Infrastructures</label>
              <textarea rows={3} className="input" value={project.equipments} onChange={(e) => updateProject(project.id, { equipments: e.target.value })} />
            </div>
            <div>
              <label className="label">Ressources humaines</label>
              <textarea rows={3} className="input" value={project.humanResources} onChange={(e) => updateProject(project.id, { humanResources: e.target.value })} />
            </div>
            <div>
              <label className="label">Calendrier d&apos;exécution</label>
              <textarea rows={3} className="input" value={project.timeline} onChange={(e) => updateProject(project.id, { timeline: e.target.value })} />
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-[#5c7066]">
                Calculs déterministes · Taux de change au {EXCHANGE_RATE_DATE}
              </div>
              <select
                className="input w-44"
                value={project.finance.currency}
                onChange={(e) =>
                  updateProject(project.id, {
                    finance: { ...project.finance, currency: e.target.value as CurrencyCode },
                  })
                }
              >
                {Object.entries(EXCHANGE_RATES_TO_USD).map(([code, info]) => (
                  <option key={code} value={code}>{code} — {info.name}</option>
                ))}
              </select>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="label">Équipements</label>
                <input type="number" className="input" value={project.finance.equipmentsCost} onChange={(e) => updateProject(project.id, { finance: { ...project.finance, equipmentsCost: Number(e.target.value) } })} />
              </div>
              <div>
                <label className="label">Charges fixes / mois</label>
                <input type="number" className="input" value={project.finance.monthlyFixedCosts} onChange={(e) => updateProject(project.id, { finance: { ...project.finance, monthlyFixedCosts: Number(e.target.value) } })} />
              </div>
              <div>
                <label className="label">CA mensuel estimé (An 1)</label>
                <input type="number" className="input" value={project.finance.monthlyRevenueYear1} onChange={(e) => updateProject(project.id, { finance: { ...project.finance, monthlyRevenueYear1: Number(e.target.value) } })} />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="rounded-xl bg-[#f6f8f7] p-3">
                <div className="text-[11px] text-[#5c7066]">Budget démarrage</div>
                <div className="font-extrabold">{formatMoney(fin.startupBudget, project.finance.currency)}</div>
              </div>
              <div className="rounded-xl bg-[#f6f8f7] p-3">
                <div className="text-[11px] text-[#5c7066]">BFR estimé</div>
                <div className="font-extrabold">{formatMoney(fin.workingCapitalNeed, project.finance.currency)}</div>
              </div>
              <div className="rounded-xl bg-[#f6f8f7] p-3">
                <div className="text-[11px] text-[#5c7066]">Seuil de rentabilité</div>
                <div className="font-extrabold text-brand-700">{fin.breakEvenMonths ? `${fin.breakEvenMonths} mois` : "—"}</div>
              </div>
              <div className="rounded-xl bg-[#f6f8f7] p-3">
                <div className="text-[11px] text-[#5c7066]">ROI sur 3 ans</div>
                <div className="font-extrabold">{fin.roiPercent}%</div>
              </div>
            </div>

            <Link href={`/projects/${project.id}/finance`} className="text-xs font-bold text-brand-700 hover:underline inline-block">
              Ouvrir le plan financier complet →
            </Link>
          </div>
        )}

        {step === 6 && (
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Impact économique</label>
              <textarea rows={3} className="input" value={project.economicImpact} onChange={(e) => updateProject(project.id, { economicImpact: e.target.value })} />
            </div>
            <div>
              <label className="label">Impact social</label>
              <textarea rows={3} className="input" value={project.socialImpact} onChange={(e) => updateProject(project.id, { socialImpact: e.target.value })} />
            </div>
            <div>
              <label className="label">Emplois directs créés</label>
              <input type="number" className="input" value={project.directJobs} onChange={(e) => updateProject(project.id, { directJobs: Number(e.target.value) })} />
            </div>
            <div>
              <label className="label">Emplois indirects</label>
              <input type="number" className="input" value={project.indirectJobs} onChange={(e) => updateProject(project.id, { indirectJobs: Number(e.target.value) })} />
            </div>
          </div>
        )}

        {step === 7 && (
          <div className="space-y-4 text-center py-4">
            <h2 className="text-xl font-extrabold">Votre dossier est prêt à être généré</h2>
            <p className="text-sm text-[#5c7066] max-w-lg mx-auto">
              Toutes vos informations sont sauvegardées. Vous pouvez maintenant générer et exporter votre dossier complet (PDF, DOCX, XLSX, PPTX).
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link href={`/projects/${project.id}/documents`} className="btn-primary">
                Générer & Exporter le dossier
              </Link>
              <Link href={`/projects/${project.id}/editor`} className="btn-secondary">
                Relire les 18 sections
              </Link>
            </div>
          </div>
        )}

        {/* Navigation bas */}
        <div className="flex justify-between pt-4 border-t border-[#e3eae6]">
          <button
            disabled={step === 1}
            onClick={() => goStep(step - 1)}
            className="btn-secondary"
          >
            ← Précédent
          </button>
          {step < 7 && (
            <button onClick={() => goStep(step + 1)} className="btn-primary">
              Étape suivante <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
