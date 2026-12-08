import { COUNTRIES, EXCHANGE_RATES_TO_USD, EXCHANGE_RATE_DATE } from "@/lib/reference";

export default function AdminReferencePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">Pays, devises & taux de change</h1>
      <div className="card p-5">
        <div className="text-xs font-semibold text-[#5c7066] mb-3">
          Date de référence des taux : {EXCHANGE_RATE_DATE} (base 1 USD)
        </div>
        <div className="grid sm:grid-cols-5 gap-3">
          {Object.entries(EXCHANGE_RATES_TO_USD).map(([code, info]) => (
            <div key={code} className="rounded-xl bg-[#f6f8f7] p-3">
              <div className="font-bold">{code}</div>
              <div className="text-sm">{info.rate} {info.symbol}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="card p-5 space-y-2">
        <h2 className="font-bold">Pays & passerelles actives</h2>
        {COUNTRIES.map((c) => (
          <div key={c.code} className="flex flex-wrap justify-between border-b border-[#f0f4f1] py-2 text-sm">
            <span className="font-semibold">{c.name} ({c.currency})</span>
            <span className="text-xs text-[#5c7066]">{c.paymentProviders.join(" · ")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
