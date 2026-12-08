import { Users, FolderKanban, CreditCard, Cpu } from "lucide-react";

export default function AdminOverviewPage() {
  const stats = [
    { label: "Utilisateurs inscrits", value: "0", icon: Users },
    { label: "Projets créés (agrégé)", value: "0", icon: FolderKanban },
    { label: "Revenus mensuels", value: "0 $", icon: CreditCard },
    { label: "Fournisseur IA actif", value: "OpenAI", icon: Cpu },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">Vue d&apos;ensemble plateforme</h1>
        <p className="text-xs text-[#5c7066]">
          Statistiques agrégées uniquement — les contenus privés des projets clients ne sont pas accessibles.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="card p-5 flex items-center justify-between">
              <div>
                <div className="text-xs text-[#5c7066]">{s.label}</div>
                <div className="mt-1 text-2xl font-extrabold">{s.value}</div>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <Icon className="h-5 w-5" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
