import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Calculator,
  FileSpreadsheet,
  Globe2,
  ShieldCheck,
  Smartphone,
  ChevronRight,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { PLANS, PROJECT_TYPES } from "@/lib/reference";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#e3eae6] bg-white/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <BrandLogo href="/" />
            <div className="flex items-center gap-2">
              <Link href="/login" className="btn-secondary text-xs sm:text-sm py-2 px-3">
                Connexion
              </Link>
              <Link href="/register" className="btn-primary text-xs sm:text-sm py-2 px-3">
                Créer un compte
              </Link>
            </div>
          </div>
          <nav className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6 border-t border-[#f0f4f1] pt-2 text-xs sm:text-sm font-medium text-[#3b4d44]">
            <a href="#etapes" className="transition-all duration-150 hover:text-brand-700 active:scale-95">Comment ça marche</a>
            <a href="#faq" className="transition-all duration-150 hover:text-brand-700 active:scale-95">FAQ</a>
            <Link href="/contact" className="transition-all duration-150 hover:text-brand-700 active:scale-95">Nous contacter</Link>
            <Link href="/pricing" className="transition-all duration-150 hover:text-brand-700 active:scale-95">Tarifs</Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <img
          src="/images/hero-team.png"
          alt="Équipe d'entrepreneurs africains travaillant sur Dan Project"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-950/70 via-brand-900/55 to-brand-950/80" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 py-16 sm:py-24 text-center space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/20 px-3.5 py-1 text-xs font-semibold text-gold-300">
            <Sparkles className="h-3.5 w-3.5" />
            Conçu pour la RDC et l&apos;Afrique francophone
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-snug drop-shadow-sm">
            Transformez votre idée en un{" "}
            <span className="text-gold-400">dossier de projet finançable</span>, de A à Z.
          </h1>
          <p className="text-base sm:text-lg text-brand-100 max-w-2xl mx-auto leading-relaxed">
            Dan Project vous guide étape par étape pour bâtir votre business plan, étude de
            marché, plan financier déterministe (CDF, XOF, XAF, USD, EUR) et dossier de
            financement prêt pour les banques, microfinances, investisseurs et ONG.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/projects/new" className="btn-gold px-6 py-3 text-base">
              Créer mon projet gratuitement
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 pt-2 text-xs text-brand-200">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-gold-400" />
              Aucune compétence requise
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-gold-400" />
              Paiements Mobile Money & Visa
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-gold-400" />
              Exports PDF, DOCX, XLSX, PPTX
            </span>
          </div>
        </div>
      </section>

      {/* Fonctionnalités */}
      <section id="fonctionnalites" className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Une plateforme complète
          </span>
          <h2 className="mt-2 text-xl sm:text-2xl font-extrabold">
            Pensée pour les réalités économiques africaines
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              img: "/images/feat-1-ai.png",
              title: "Assistant IA contextuel",
              desc: "Pose les bonnes questions, rédige et reformule chaque section sans jamais inventer de statistiques de marché.",
            },
            {
              img: "/images/feat-2-finance.png",
              title: "Moteur financier déterministe",
              desc: "Budget, BFR, seuil de rentabilité, trésorerie et compte de résultat calculés par des fonctions testées, jamais au hasard.",
            },
            {
              img: "/images/feat-3-currency.png",
              title: "Multi-devises & taux datés",
              desc: "CDF, XOF, XAF, USD, EUR avec date de référence visible et découpage par pays, provinces et villes.",
            },
            {
              img: "/images/feat-4-exports.png",
              title: "Exports professionnels",
              desc: "Téléchargez votre dossier complet en PDF, Word (DOCX), Excel (XLSX) ou PowerPoint (PPTX).",
            },
            {
              img: "/images/feat-5-mobile.png",
              title: "Mobile Money & cartes",
              desc: "M-Pesa, Orange Money, Airtel Money, MTN MoMo, Moov Money et cartes Visa/bancaires selon votre pays.",
            },
            {
              img: "/images/feat-6-security.png",
              title: "Confidentialité stricte",
              desc: "Vos projets restent privés et isolés. Sauvegarde automatique et reprise sur connexions lentes.",
            },
          ].map((f) => (
            <div key={f.title} className="card overflow-hidden flex flex-col">
              <div className="h-40 w-full overflow-hidden bg-brand-50">
                <img src={f.img} alt={f.title} className="h-full w-full object-cover" />
              </div>
              <div className="p-5 space-y-2">
                <h3 className="text-base font-bold">{f.title}</h3>
                <p className="text-sm text-[#4f6359] leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Étapes */}
      <section id="etapes" className="bg-[#f6f8f7] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
              Parcours guidé
            </span>
            <h2 className="mt-2 text-xl sm:text-2xl font-extrabold">
              De l&apos;idée brute au dossier final en 4 temps
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Décrivez votre idée", desc: "Choisissez le type de projet, votre pays, province et objectif." },
              { step: "02", title: "Répondez à l'assistant", desc: "L'IA vous pose des questions simples et structure votre projet." },
              { step: "03", title: "Validez les finances", desc: "Ajustez vos chiffres ; le moteur calcule rentabilité et BFR." },
              { step: "04", title: "Exportez le dossier", desc: "Téléchargez en PDF, DOCX, XLSX ou PPTX prêt à déposer." },
            ].map((s) => (
              <div key={s.step} className="card p-6 space-y-2">
                <div className="text-2xl font-extrabold text-gold-500">{s.step}</div>
                <h3 className="font-bold text-lg">{s.title}</h3>
                <p className="text-sm text-[#4f6359]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catégories */}
      <section id="categories" className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-xl sm:text-2xl font-extrabold">
            14 catégories de projets prises en charge
          </h2>
        </div>
        <div className="flex flex-wrap justify-center gap-2.5">
          {PROJECT_TYPES.map((t) => (
            <span
              key={t.id}
              className="rounded-full border border-[#d6e1db] bg-white px-4 py-2 text-sm font-medium text-ink"
            >
              {t.label}
            </span>
          ))}
        </div>
      </section>

      {/* Tarifs */}
      <section id="tarifs" className="bg-[#f6f8f7] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
              Tarifs transparents
            </span>
            <h2 className="mt-2 text-xl sm:text-2xl font-extrabold">
              Commencez gratuitement, évoluez selon vos besoins
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`card p-6 flex flex-col justify-between ${
                  plan.highlight ? "ring-2 ring-brand-700" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold">{plan.name}</h3>
                    {plan.highlight && (
                      <span className="rounded-full bg-gold-100 px-2.5 py-0.5 text-[11px] font-bold text-gold-800">
                        Populaire
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold">
                      {plan.priceUsd === 0 ? "0 $" : `${plan.priceUsd} $`}
                    </span>
                    <span className="text-xs text-[#5c7066]">{plan.period}</span>
                  </div>
                  <ul className="mt-5 space-y-2.5 text-sm text-[#3b4d44]">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-brand-700 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/billing"
                  className={`mt-6 w-full ${plan.highlight ? "btn-primary" : "btn-secondary"}`}
                >
                  Choisir {plan.name}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Avis clients */}
      <section id="avis" className="mx-auto max-w-5xl px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Avis clients
          </span>
          <h2 className="mt-2 text-xl sm:text-2xl font-extrabold">
            Ce que pensent nos utilisateurs
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          <div className="card p-5 space-y-2">
            <div className="text-gold-500 text-sm font-bold">★★★★★</div>
            <p className="text-sm text-[#3b4d44]">
              &laquo; Grâce à Dan Project, j&apos;ai pu structurer mon dossier de boulangerie et le présenter à une microfinance. &raquo;
            </p>
            <div className="text-xs font-bold text-ink">Aïcha Mukendi · Kinshasa, RDC</div>
          </div>
          <div className="card p-5 space-y-2">
            <div className="text-gold-500 text-sm font-bold">★★★★★</div>
            <p className="text-sm text-[#3b4d44]">
              &laquo; Le plan financier déterministe en USD et CDF m&apos;a fait gagner un temps précieux. &raquo;
            </p>
            <div className="text-xs font-bold text-ink">Jean-Marc K. · Lubumbashi, RDC</div>
          </div>
        </div>
        <div className="text-center flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn-secondary">
            Laisser un avis / Nous contacter
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
        <h2 className="text-xl sm:text-2xl font-extrabold text-center mb-8">
          Questions fréquentes
        </h2>
        <div className="space-y-4">
          {[
            {
              q: "Puis-je payer par Mobile Money sans carte bancaire ?",
              a: "Oui. Dan_project prend en charge M-Pesa, Orange Money, Airtel Money, MTN MoMo, Moov Money ainsi que les cartes Visa et bancaires selon votre pays.",
            },
            {
              q: "Les calculs financiers sont-ils fiables ?",
              a: "Oui. Tous les calculs (budget, BFR, seuil de rentabilité, trésorerie, compte de résultat) sont réalisés par un moteur déterministe testé, jamais par l'IA seule.",
            },
            {
              q: "Mes projets restent-ils confidentiels ?",
              a: "Oui. Chaque compte est isolé et même les administrateurs techniques n'ont pas accès libre aux contenus de vos dossiers.",
            },
          ].map((item) => (
            <div key={item.q} className="card p-5">
              <h3 className="font-bold text-base">{item.q}</h3>
              <p className="mt-1.5 text-sm text-[#4f6359]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e3eae6] bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <BrandLogo href="/" subtitle="Dan Project : transformer votre idée en un dossier de projet finançable." />
          <div className="text-xs text-[#5c7066]">
            © {new Date().getFullYear()} Dan Project — Afrique francophone & RDC
          </div>
        </div>
      </footer>
    </div>
  );
}
