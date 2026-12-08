export type CurrencyCode = "CDF" | "XOF" | "XAF" | "USD" | "EUR";

export type ProjectStatus = "brouillon" | "en_cours" | "termine";

export type ProjectType =
  | "entrepreneurial"
  | "creation_entreprise"
  | "agricole"
  | "commercial"
  | "industriel"
  | "technologique"
  | "educatif"
  | "social"
  | "humanitaire"
  | "associatif"
  | "immobilier"
  | "sante"
  | "developpement_local"
  | "financement";

export interface CountryRef {
  code: string;
  name: string;
  currency: CurrencyCode;
  provinces: string[];
  paymentProviders: string[];
}

export const EXCHANGE_RATE_DATE = "2026-12-08";

// Taux de change par rapport à 1 USD (date de référence : EXCHANGE_RATE_DATE)
export const EXCHANGE_RATES_TO_USD: Record<CurrencyCode, { rate: number; symbol: string; name: string }> = {
  USD: { rate: 1, symbol: "$", name: "Dollar américain" },
  EUR: { rate: 0.92, symbol: "€", name: "Euro" },
  CDF: { rate: 2850, symbol: "FC", name: "Franc congolais" },
  XOF: { rate: 605, symbol: "FCFA", name: "Franc CFA BCEAO" },
  XAF: { rate: 605, symbol: "FCFA", name: "Franc CFA BEAC" },
};

export const COUNTRIES: CountryRef[] = [
  {
    code: "CD",
    name: "République démocratique du Congo",
    currency: "CDF",
    provinces: [
      "Kinshasa",
      "Haut-Katanga",
      "Lualaba",
      "Nord-Kivu",
      "Sud-Kivu",
      "Kongo-Central",
      "Kasaï",
      "Kasaï-Central",
      "Kasaï-Oriental",
      "Tshopo",
      "Ituri",
      "Équateur",
    ],
    paymentProviders: ["M-Pesa (Vodacom)", "Orange Money", "Airtel Money", "Carte Visa / Bancaire"],
  },
  {
    code: "CI",
    name: "Côte d'Ivoire",
    currency: "XOF",
    provinces: ["Abidjan", "Yamoussoukro", "Bouaké", "San-Pédro", "Korhogo", "Daloa"],
    paymentProviders: ["Orange Money", "MTN MoMo", "Moov Money", "Wave", "Carte Visa / Bancaire"],
  },
  {
    code: "SN",
    name: "Sénégal",
    currency: "XOF",
    provinces: ["Dakar", "Thiès", "Saint-Louis", "Ziguinchor", "Kaolack", "Touba"],
    paymentProviders: ["Orange Money", "Wave", "Free Money", "Carte Visa / Bancaire"],
  },
  {
    code: "CM",
    name: "Cameroun",
    currency: "XAF",
    provinces: ["Centre (Yaoundé)", "Littoral (Douala)", "Ouest", "Nord", "Sud-Ouest"],
    paymentProviders: ["MTN MoMo", "Orange Money", "Carte Visa / Bancaire"],
  },
  {
    code: "CG",
    name: "République du Congo",
    currency: "XAF",
    provinces: ["Brazzaville", "Pointe-Noire", "Dolisie", "Ouesso"],
    paymentProviders: ["MTN MoMo", "Airtel Money", "Carte Visa / Bancaire"],
  },
  {
    code: "BJ",
    name: "Bénin",
    currency: "XOF",
    provinces: ["Littoral (Cotonou)", "Atlantique", "Ouémé", "Borgou"],
    paymentProviders: ["MTN MoMo", "Moov Money", "Carte Visa / Bancaire"],
  },
];

export const PROJECT_TYPES: { id: ProjectType; label: string; category: string }[] = [
  { id: "entrepreneurial", label: "Projet entrepreneurial", category: "Entreprise" },
  { id: "creation_entreprise", label: "Création d'entreprise", category: "Entreprise" },
  { id: "agricole", label: "Agricole & agroalimentaire", category: "Primaire" },
  { id: "commercial", label: "Projet commercial", category: "Commerce" },
  { id: "industriel", label: "Projet industriel", category: "Industrie" },
  { id: "technologique", label: "Technologique & numérique", category: "Tech" },
  { id: "educatif", label: "Éducatif & formation", category: "Social" },
  { id: "social", label: "Social & communautaire", category: "Social" },
  { id: "humanitaire", label: "Projet humanitaire", category: "ONG" },
  { id: "associatif", label: "Projet associatif", category: "ONG" },
  { id: "immobilier", label: "Projet immobilier", category: "Immobilier" },
  { id: "sante", label: "Projet de santé", category: "Santé" },
  { id: "developpement_local", label: "Développement local", category: "Public" },
  { id: "financement", label: "Recherche de financement", category: "Finance" },
];

export interface PlanOffer {
  id: "gratuit" | "starter" | "business" | "entreprise";
  name: string;
  priceUsd: number;
  period: string;
  creditsPerMonth: number;
  maxProjects: number | "illimite";
  exports: string[];
  highlight?: boolean;
  features: string[];
}

export const PLANS: PlanOffer[] = [
  {
    id: "gratuit",
    name: "Gratuit",
    priceUsd: 0,
    period: "/mois",
    creditsPerMonth: 15,
    maxProjects: 2,
    exports: ["PDF (basique)"],
    features: [
      "2 projets maximum",
      "15 crédits IA / mois",
      "Parcours guidé en 7 étapes",
      "Moteur financier déterministe",
      "Export PDF basique",
    ],
  },
  {
    id: "starter",
    name: "Starter",
    priceUsd: 7,
    period: "/mois",
    creditsPerMonth: 80,
    maxProjects: 8,
    exports: ["PDF", "DOCX"],
    features: [
      "8 projets actifs",
      "80 crédits IA / mois",
      "Business plan & note conceptuelle",
      "Exports PDF & DOCX professionnels",
      "Support par e-mail",
    ],
  },
  {
    id: "business",
    name: "Business",
    priceUsd: 15,
    period: "/mois",
    creditsPerMonth: 250,
    maxProjects: "illimite",
    exports: ["PDF", "DOCX", "XLSX", "PPTX"],
    highlight: true,
    features: [
      "Projets illimités",
      "250 crédits IA / mois",
      "Tous les modèles (banques, ONG, TDR)",
      "Exports PDF, DOCX, XLSX & PPTX",
      "Analyses financières avancées",
      "Historique complet des versions",
    ],
  },
  {
    id: "entreprise",
    name: "Entreprise",
    priceUsd: 20,
    period: "/mois",
    creditsPerMonth: 600,
    maxProjects: "illimite",
    exports: ["PDF", "DOCX", "XLSX", "PPTX"],
    features: [
      "Projets illimités",
      "600 crédits IA / mois",
      "Priorité de traitement IA",
      "Modèles spécialisés & multi-devises",
      "Dossiers de financement avancés",
      "Support prioritaire dédié",
    ],
  },
];

export const CREDIT_PACKS = [
  { id: "pack-50", credits: 50, priceUsd: 4, label: "Pack Découverte" },
  { id: "pack-150", credits: 150, priceUsd: 10, label: "Pack Croissance" },
  { id: "pack-400", credits: 400, priceUsd: 22, label: "Pack Pro" },
];

export const DOCUMENT_SECTIONS_18 = [
  "1. Page de couverture",
  "2. Résumé exécutif",
  "3. Présentation du porteur de projet",
  "4. Contexte et justification",
  "5. Problématique",
  "6. Présentation détaillée du projet",
  "7. Objectifs",
  "8. Étude de marché",
  "9. Étude technique",
  "10. Étude organisationnelle",
  "11. Stratégie commerciale",
  "12. Plan opérationnel",
  "13. Plan financier",
  "14. Analyse des risques",
  "15. Impact socio-économique",
  "16. Chronogramme d'exécution",
  "17. Conclusion",
  "18. Annexes",
];
