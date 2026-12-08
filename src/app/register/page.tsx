"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { COUNTRIES } from "@/lib/reference";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("CD");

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
          <h1 className="text-xl font-extrabold">Créer votre compte Dan_project</h1>
          <p className="text-xs text-[#5c7066]">Démarrez avec 15 crédits IA gratuits.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Nom complet</label>
            <input required className="input" placeholder="Ex. Aïcha Mukendi" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="label">Adresse e-mail</label>
            <input type="email" required className="input" placeholder="vous@exemple.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="label">Pays</label>
            <select className="input" value={country} onChange={(e) => setCountry(e.target.value)}>
              {COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Mot de passe</label>
            <input type="password" required className="input" placeholder="Minimum 8 caractères" />
          </div>
          <button type="submit" className="btn-primary w-full">Créer mon compte</button>
        </form>

        <p className="text-center text-xs text-[#5c7066]">
          Déjà inscrit ?{" "}
          <Link href="/login" className="font-semibold text-brand-700 hover:underline">Se connecter</Link>
        </p>
      </div>
    </div>
  );
}
