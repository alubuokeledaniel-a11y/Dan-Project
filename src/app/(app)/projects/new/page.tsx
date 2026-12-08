"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { COUNTRIES, PROJECT_TYPES, ProjectType } from "@/lib/reference";
import { useStore } from "@/lib/store";

export default function NewProjectPage() {
  const router = useRouter();
  const { createProject } = useStore();

  const [name, setName] = useState("");
  const [type, setType] = useState<ProjectType>("entrepreneurial");
  const [sector, setSector] = useState("");
  const [countryCode, setCountryCode] = useState("CD");
  const selectedCountry = COUNTRIES.find((c) => c.code === countryCode) || COUNTRIES[0];
  const [province, setProvince] = useState(selectedCountry.provinces[0]);
  const [city, setCity] = useState("");
  const [promoter, setPromoter] = useState("");
  const [initialDescription, setInitialDescription] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const proj = createProject({
      name,
      type,
      sector: sector || "Général",
      countryCode,
      province,
      city: city || province,
      promoter: promoter || "Porteur de projet",
      initialDescription,
      status: "en_cours",
      currentStep: 2,
      finance: {
        currency: selectedCountry.currency,
        equipmentsCost: 3000,
        infrastructureCost: 1500,
        initialStockCost: 2000,
        adminSetupCost: 500,
        monthlyFixedCosts: 900,
        variableCostRatePercent: 45,
        monthlyRevenueYear1: 2800,
        annualGrowthRatePercent: 20,
        ownContribution: 2500,
        requestedLoan: 6000,
        loanAnnualRatePercent: 12,
        loanDurationYears: 3,
        workingCapitalDays: 30,
      },
    });
    router.push(`/projects/${proj.id}/wizard`);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">Créer un nouveau projet</h1>
        <p className="text-sm text-[#5c7066]">
          Étape 1/7 : Informations générales. Vous pourrez tout modifier à tout moment.
        </p>
      </div>

      <form onSubmit={handleCreate} className="card p-6 space-y-5">
        <div>
          <label className="label">Nom du projet *</label>
          <input
            required
            className="input"
            placeholder="Ex. Boulangerie moderne à Limete"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Type de projet *</label>
            <select className="input" value={type} onChange={(e) => setType(e.target.value as ProjectType)}>
              {PROJECT_TYPES.map((t) => (
                <option key={t.id} value={t.id}>{t.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Secteur d&apos;activité</label>
            <input
              className="input"
              placeholder="Ex. Agroalimentaire, Commerce, Santé..."
              value={sector}
              onChange={(e) => setSector(e.target.value)}
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="label">Pays *</label>
            <select
              className="input"
              value={countryCode}
              onChange={(e) => {
                const code = e.target.value;
                setCountryCode(code);
                const c = COUNTRIES.find((x) => x.code === code);
                if (c) setProvince(c.provinces[0]);
              }}
            >
              {COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Province / Région</label>
            <select className="input" value={province} onChange={(e) => setProvince(e.target.value)}>
              {selectedCountry.provinces.map((pr) => (
                <option key={pr} value={pr}>{pr}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Ville / Territoire</label>
            <input
              className="input"
              placeholder="Ex. Gombe, Lubumbashi..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="label">Porteur du projet</label>
          <input
            className="input"
            placeholder="Nom de l'entrepreneur, entreprise ou association"
            value={promoter}
            onChange={(e) => setPromoter(e.target.value)}
          />
        </div>

        <div>
          <label className="label">Description initiale de votre idée *</label>
          <textarea
            required
            rows={4}
            className="input"
            placeholder="Expliquez simplement votre idée, à qui elle s'adresse et ce que vous voulez réaliser..."
            value={initialDescription}
            onChange={(e) => setInitialDescription(e.target.value)}
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button type="submit" className="btn-primary">
            Démarrer le parcours guidé →
          </button>
        </div>
      </form>
    </div>
  );
}
