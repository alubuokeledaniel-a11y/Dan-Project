"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";

export default function ResetPasswordPage() {
  const [done, setDone] = useState(false);
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f6f8f7] p-4">
      <div className="card w-full max-w-md p-6 sm:p-8 space-y-5">
        <div className="flex justify-center"><BrandLogo href="/" /></div>
        <h1 className="text-xl font-extrabold text-center">Nouveau mot de passe</h1>
        {done ? (
          <div className="space-y-4 text-center">
            <p className="text-sm text-brand-800">Mot de passe mis à jour avec succès.</p>
            <Link href="/login" className="btn-primary w-full">Se connecter</Link>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="space-y-4">
            <div>
              <label className="label">Nouveau mot de passe</label>
              <input type="password" required className="input" />
            </div>
            <div>
              <label className="label">Confirmer le mot de passe</label>
              <input type="password" required className="input" />
            </div>
            <button type="submit" className="btn-primary w-full">Enregistrer</button>
          </form>
        )}
      </div>
    </div>
  );
}
