"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle, Mail, Send, CheckCircle2, ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { COUNTRIES } from "@/lib/reference";
import { useStore } from "@/lib/store";

export default function ContactPage() {
  const { sendContactMessage } = useStore();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [country, setCountry] = useState("République démocratique du Congo");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState("");

  const openWhatsApp = () => {
    navigator.clipboard?.writeText("+243814127653");
    setCopiedNotice("Numéro WhatsApp copié (+243 814 127 653). Ouverture de WhatsApp...");
    window.open("https://wa.me/243814127653", "_blank", "noopener,noreferrer");
  };

  const openEmail = () => {
    navigator.clipboard?.writeText("alubuokeledaniel@gmail.com");
    setCopiedNotice("Adresse e-mail copiée (alubuokeledaniel@gmail.com). Ouverture de votre messagerie...");
    window.location.href = "mailto:alubuokeledaniel@gmail.com";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendContactMessage({ fullName, email, whatsapp, country, message });
    setSent(true);
    setFullName("");
    setEmail("");
    setWhatsapp("");
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-[#f6f8f7]">
      <header className="border-b border-[#e3eae6] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <BrandLogo href="/" />
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-700 hover:underline">
            <ArrowLeft className="h-4 w-4" /> Retour à l&apos;accueil
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-12 grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-5">
          <h1 className="text-3xl font-extrabold">Nous contacter</h1>
          <p className="text-sm text-[#4f6359]">
            Une question sur Dan Project, un besoin d&apos;accompagnement ou un partenariat ? Contactez-nous directement :
          </p>

          <div className="space-y-3">
            <button
              type="button"
              onClick={openWhatsApp}
              className="card w-full text-left p-4 flex items-center gap-3 hover:border-brand-500 transition cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <div className="font-bold text-sm">WhatsApp direct</div>
                <div className="text-xs text-[#5c7066]">+243 814 127 653 (cliquer pour ouvrir / copier)</div>
              </div>
            </button>

            <button
              type="button"
              onClick={openEmail}
              className="card w-full text-left p-4 flex items-center gap-3 hover:border-brand-500 transition cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-50 text-gold-700">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <div className="font-bold text-sm">Adresse e-mail</div>
                <div className="text-xs text-[#5c7066]">alubuokeledaniel@gmail.com (cliquer pour ouvrir / copier)</div>
              </div>
            </button>

            {copiedNotice && (
              <div className="rounded-xl bg-brand-50 border border-brand-200 px-3 py-2 text-xs font-semibold text-brand-900">
                {copiedNotice}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-bold">Envoyer un message via la plateforme</h2>
            {sent && (
              <div className="rounded-xl bg-brand-50 border border-brand-200 p-3.5 text-xs font-semibold text-brand-900 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-700 shrink-0" />
                Message envoyé à l&apos;administrateur ! Vous recevrez sa réponse dans vos notifications.
              </div>
            )}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Nom et prénom *</label>
                <input required className="input" placeholder="Ex. Daniel Alubu" value={fullName} onChange={(e) => setFullName(e.target.value)} />
              </div>
              <div>
                <label className="label">Adresse e-mail *</label>
                <input type="email" required className="input" placeholder="vous@exemple.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Numéro WhatsApp *</label>
                <input required className="input" placeholder="+243 81 000 0000" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} />
              </div>
              <div>
                <label className="label">Pays *</label>
                <select className="input" value={country} onChange={(e) => setCountry(e.target.value)}>
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="label">Votre message *</label>
              <textarea required rows={4} className="input" placeholder="Expliquez votre besoin..." value={message} onChange={(e) => setMessage(e.target.value)} />
            </div>
            <button type="submit" className="btn-primary w-full">
              <Send className="h-4 w-4" /> Envoyer le message
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
