import { PLANS } from "@/lib/reference";

export default function AdminPlansPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">Offres & tarifs configurables</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PLANS.map((p) => (
          <div key={p.id} className="card p-5 space-y-2">
            <div className="font-bold">{p.name}</div>
            <div className="text-2xl font-extrabold">{p.priceUsd} $</div>
            <div className="text-xs text-[#5c7066]">{p.creditsPerMonth} crédits / mois</div>
          </div>
        ))}
      </div>
    </div>
  );
}
