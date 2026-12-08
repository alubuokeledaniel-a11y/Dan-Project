"use client";

import { useState } from "react";
import { CheckCircle2, Smartphone, CreditCard } from "lucide-react";
import { useStore } from "@/lib/store";
import { COUNTRIES, CREDIT_PACKS, PLANS } from "@/lib/reference";

export default function BillingPage() {
  const { user, upgradePlan, buyCredits } = useStore();
  const [countryCode, setCountryCode] = useState(user.countryCode || "CD");
  const country = COUNTRIES.find((c) => c.code === countryCode) || COUNTRIES[0];
  const [provider, setProvider] = useState(country.paymentProviders[0]);
  const [phone, setPhone] = useState("");
  const [feedback, setFeedback] = useState("");

  const handlePlan = (plan: (typeof PLANS)[number]) => {
    upgradePlan(plan.id, plan.creditsPerMonth);
    setFeedback(`Offre ${plan.name} activée via ${provider} (+${plan.creditsPerMonth} crédits IA).`);
  };

  const handlePack = (pack: (typeof CREDIT_PACKS)[number]) => {
    buyCredits(pack.credits, pack.label);
    setFeedback(`${pack.label} acheté via ${provider} (+${pack.credits} crédits IA).`);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold">Abonnement & crédits IA</h1>
        <p className="text-sm text-[#5c7066]">
          Offre actuelle : <strong className="uppercase text-brand-800">{user.planId}</strong> · Solde :{" "}
          <strong>{user.credits} crédits IA</strong>
        </p>
      </div>

      {feedback && (
        <div className="rounded-xl bg-brand-50 border border-brand-200 px-4 py-3 text-sm font-semibold text-brand-900 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-brand-700" />
          {feedback}
        </div>
      )}

      {/* Moyen de paiement */}
      <div className="card p-6 space-y-4">
        <h2 className="font-bold text-base flex items-center gap-2">
          <Smartphone className="h-4 w-4 text-brand-700" />
          Moyen de paiement (selon votre pays)
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="label">Pays</label>
            <select
              className="input"
              value={countryCode}
              onChange={(e) => {
                const code = e.target.value;
                setCountryCode(code);
                const c = COUNTRIES.find((x) => x.code === code);
                if (c) setProvider(c.paymentProviders[0]);
              }}
            >
              {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Opérateur / Carte</label>
            <select className="input" value={provider} onChange={(e) => setProvider(e.target.value)}>
              {country.paymentProviders.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Numéro Mobile Money / Réf.</label>
            <input
              className="input"
              placeholder="+243 81 000 0000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Formules */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PLANS.map((plan) => (
          <div key={plan.id} className={`card p-5 flex flex-col justify-between ${user.planId === plan.id ? "ring-2 ring-brand-700" : ""}`}>
            <div>
              <div className="font-bold text-base">{plan.name}</div>
              <div className="mt-2 text-2xl font-extrabold">
                {plan.priceUsd === 0 ? "0 $" : `${plan.priceUsd} $`}
                <span className="text-xs font-normal text-[#5c7066]"> / mois</span>
              </div>
              <div className="mt-1 text-xs font-semibold text-brand-700">
                {plan.creditsPerMonth} crédits IA / mois
              </div>
            </div>
            <button
              onClick={() => handlePlan(plan)}
              className={`mt-4 w-full text-xs ${user.planId === plan.id ? "btn-secondary" : "btn-primary"}`}
            >
              {user.planId === plan.id ? "Offre active" : `Passer à ${plan.name}`}
            </button>
          </div>
        ))}
      </div>

      {/* Packs de crédits */}
      <div className="card p-6 space-y-4">
        <h2 className="font-bold text-base flex items-center gap-2">
          <CreditCard className="h-4 w-4 text-brand-700" />
          Acheter des crédits IA supplémentaires
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {CREDIT_PACKS.map((pack) => (
            <div key={pack.id} className="rounded-xl border border-[#e3eae6] p-4 flex items-center justify-between">
              <div>
                <div className="font-bold text-sm">{pack.label}</div>
                <div className="text-xs text-[#5c7066]">{pack.credits} crédits</div>
              </div>
              <button onClick={() => handlePack(pack)} className="btn-gold py-1.5 text-xs">
                {pack.priceUsd} $
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
