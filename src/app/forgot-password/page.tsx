"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f6f8f7] p-4">
      <div className="card w-full max-w-md p-6 sm:p-8 space-y-5">
        <div className="flex justify-center"><BrandLogo href="/" /></div>
        <h1 className="text-xl font-extrabold text-center">Mot de passe oublié</h1>
        {sent ? (
          <div className="rounded-xl bg-brand-50 border border-brand-200 p-4 text-sm text-brand-900">
            Si un compte correspond à cette adresse, un lien de réinitialisation vient d&apos;être envoyé.
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
            <div>
              <label className="label">Adresse e-mail</label>
              <input type="email" required className="input" placeholder="vous@exemple.com" />
            </div>
            <button type="submit" className="btn-primary w-full">Envoyer le lien</button>
          </form>
        )}
        <div className="text-center text-xs">
          <Link href="/login" className="text-brand-700 font-semibold hover:underline">← Retour à la connexion</Link>
        </div>
      </div>
    </div>
  );
}
