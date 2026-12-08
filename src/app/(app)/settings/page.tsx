"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { COUNTRIES } from "@/lib/reference";

export default function SettingsPage() {
  const { user } = useStore();
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-extrabold">Paramètres du compte</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
        }}
        className="card p-6 space-y-4"
      >
        <div>
          <label className="label">Nom complet</label>
          <input className="input" defaultValue={user.name} />
        </div>
        <div>
          <label className="label">Adresse e-mail</label>
          <input className="input" defaultValue={user.email} />
        </div>
        <div>
          <label className="label">Pays par défaut</label>
          <select className="input" defaultValue={user.countryCode}>
            {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
          </select>
        </div>
        <button type="submit" className="btn-primary">Enregistrer</button>
        {saved && <p className="text-xs font-semibold text-brand-700">Préférences enregistrées.</p>}
      </form>
    </div>
  );
}
