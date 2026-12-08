import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { PLANS, CREDIT_PACKS } from "@/lib/reference";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#f6f8f7]">
      <header className="border-b border-[#e3eae6] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <BrandLogo href="/" />
          <Link href="/dashboard" className="btn-primary text-xs sm:text-sm py-2">
            Tableau de bord
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-14 space-y-14">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-extrabold">Offres & Tarifs Dan_project</h1>
          <p className="mt-2 text-sm text-[#4f6359]">
            Paiement par Mobile Money (M-Pesa, Orange Money, Airtel Money, MTN MoMo, Moov Money) ou carte Visa.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PLANS.map((plan) => (
            <div key={plan.id} className={`card p-6 flex flex-col justify-between ${plan.highlight ? "ring-2 ring-brand-700" : ""}`}>
              <div>
                <h2 className="text-lg font-bold">{plan.name}</h2>
                <div className="mt-3 text-3xl font-extrabold">
                  {plan.priceUsd === 0 ? "0 $" : `${plan.priceUsd} $`}
                  <span className="text-xs font-normal text-[#5c7066]"> / mois</span>
                </div>
                <ul className="mt-5 space-y-2 text-sm text-[#3b4d44]">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-brand-700 shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <Link href="/billing" className={`mt-6 w-full ${plan.highlight ? "btn-primary" : "btn-secondary"}`}>
                Choisir {plan.name}
              </Link>
            </div>
          ))}
        </div>

        <div className="card p-6">
          <h2 className="text-lg font-bold mb-4">Packs de crédits IA supplémentaires</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {CREDIT_PACKS.map((p) => (
              <div key={p.id} className="rounded-xl border border-[#e3eae6] p-4 flex items-center justify-between">
                <div>
                  <div className="font-bold">{p.label}</div>
                  <div className="text-xs text-[#5c7066]">{p.credits} crédits IA</div>
                </div>
                <Link href="/billing" className="btn-secondary py-1.5 text-xs">
                  {p.priceUsd} $
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
