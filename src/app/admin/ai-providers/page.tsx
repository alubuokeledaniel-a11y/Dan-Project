export default function AdminAiProvidersPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">Fournisseurs d&apos;intelligence artificielle</h1>
      <div className="card p-5 space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <span className="font-bold">OpenAI (Fournisseur principal)</span>
          <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-bold text-brand-800">Actif</span>
        </div>
        <p className="text-xs text-[#5c7066]">
          Les clés API sont stockées côté serveur uniquement (variables d&apos;environnement Vercel) et ne sont jamais exposées au navigateur.
        </p>
      </div>
    </div>
  );
}
