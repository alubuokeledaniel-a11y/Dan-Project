"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("dan@dan-project.africa");
  const [password, setPassword] = useState("••••••••");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f6f8f7] p-4">
      <div className="card w-full max-w-md p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <BrandLogo href="/" />
          </div>
          <h1 className="text-xl font-extrabold">Connexion à votre espace</h1>
          <p className="text-xs text-[#5c7066]">Reprenez vos projets là où vous les avez laissés.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Adresse e-mail</label>
            <input type="email" required className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <div className="flex justify-between items-center">
              <label className="label">Mot de passe</label>
              <Link href="/forgot-password" className="text-xs text-brand-700 hover:underline mb-1.5">
                Mot de passe oublié ?
              </Link>
            </div>
            <input type="password" required className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button type="submit" className="btn-primary w-full">Se connecter</button>
        </form>

        <p className="text-center text-xs text-[#5c7066]">
          Pas encore de compte ?{" "}
          <Link href="/register" className="font-semibold text-brand-700 hover:underline">
            Créer un compte
          </Link>
        </p>
      </div>
    </div>
  );
}
