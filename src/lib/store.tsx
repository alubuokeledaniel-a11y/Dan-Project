"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { CurrencyCode, ProjectStatus, ProjectType } from "./reference";
import { FinanceInputs } from "./finance";

export interface ProjectData {
  id: string;
  name: string;
  type: ProjectType;
  sector: string;
  countryCode: string;
  province: string;
  city: string;
  promoter: string;
  initialDescription: string;
  status: ProjectStatus;
  currentStep: number;
  updatedAt: string;
  // Étape 2
  context: string;
  problem: string;
  justification: string;
  opportunity: string;
  vision: string;
  mission: string;
  generalObjectives: string;
  specificObjectives: string;
  // Étape 3
  targetMarket: string;
  demandAnalysis: string;
  targetClients: string;
  competition: string;
  swot: { strengths: string; weaknesses: string; opportunities: string; threats: string };
  risks: string;
  // Étape 4
  mainActivities: string;
  requiredResources: string;
  equipments: string;
  infrastructure: string;
  humanResources: string;
  timeline: string;
  responsibilities: string;
  partners: string;
  // Étape 5
  finance: FinanceInputs;
  // Étape 6
  economicImpact: string;
  socialImpact: string;
  environmentalImpact: string;
  directJobs: number;
  indirectJobs: number;
  beneficiaries: string;
  kpis: string;
  perspectives: string;
  // Sections générées
  generatedSections: Record<string, string>;
}

export interface AIGenerationLog {
  id: string;
  projectId: string;
  projectName: string;
  action: string;
  creditsUsed: number;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  city: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  fullName: string;
  email: string;
  whatsapp: string;
  country: string;
  message: string;
  adminReply?: string;
  createdAt: string;
}

export interface UserState {
  name: string;
  email: string;
  planId: "gratuit" | "starter" | "business" | "entreprise";
  credits: number;
  countryCode: string;
}

interface StoreContextValue {
  user: UserState;
  projects: ProjectData[];
  aiLogs: AIGenerationLog[];
  notifications: NotificationItem[];
  reviews: ReviewItem[];
  contactMessages: ContactMessage[];
  createProject: (partial: Partial<ProjectData>) => ProjectData;
  updateProject: (id: string, patch: Partial<ProjectData>) => void;
  deleteProject: (id: string) => void;
  consumeCredits: (amount: number, projectId: string, projectName: string, action: string) => boolean;
  upgradePlan: (planId: UserState["planId"], creditsToAdd: number) => void;
  buyCredits: (credits: number, label: string) => void;
  markAllNotificationsRead: () => void;
  addReview: (review: Omit<ReviewItem, "id" | "createdAt">) => void;
  sendContactMessage: (msg: Omit<ContactMessage, "id" | "createdAt">) => void;
  replyToContactMessage: (id: string, reply: string) => void;
}

const DEFAULT_FINANCE: FinanceInputs = {
  currency: "USD",
  equipmentsCost: 4500,
  infrastructureCost: 2500,
  initialStockCost: 3000,
  adminSetupCost: 800,
  monthlyFixedCosts: 1200,
  variableCostRatePercent: 45,
  monthlyRevenueYear1: 3500,
  annualGrowthRatePercent: 20,
  ownContribution: 3500,
  requestedLoan: 8500,
  loanAnnualRatePercent: 12,
  loanDurationYears: 3,
  workingCapitalDays: 30,
};

const INITIAL_PROJECTS: ProjectData[] = [];

const INITIAL_USER: UserState = {
  name: "Utilisateur",
  email: "",
  planId: "gratuit",
  credits: 15,
  countryCode: "CD",
};

const INITIAL_LOGS: AIGenerationLog[] = [];

const INITIAL_NOTIFICATIONS: NotificationItem[] = [];

const STORAGE_KEY = "dan_project_state_v2";

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserState>(INITIAL_USER);
  const [projects, setProjects] = useState<ProjectData[]>(INITIAL_PROJECTS);
  const [aiLogs, setAiLogs] = useState<AIGenerationLog[]>(INITIAL_LOGS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.user) setUser(parsed.user);
        if (parsed.projects) setProjects(parsed.projects);
        if (parsed.aiLogs) setAiLogs(parsed.aiLogs);
        if (parsed.notifications) setNotifications(parsed.notifications);
        if (parsed.reviews) setReviews(parsed.reviews);
        if (parsed.contactMessages) setContactMessages(parsed.contactMessages);
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ user, projects, aiLogs, notifications, reviews, contactMessages })
      );
    } catch {
      // ignore storage errors
    }
  }, [user, projects, aiLogs, notifications, reviews, contactMessages, hydrated]);

  const createProject = (partial: Partial<ProjectData>): ProjectData => {
    const newProj: ProjectData = {
      id: `proj-${Date.now()}`,
      name: partial.name || "Nouveau projet",
      type: partial.type || "entrepreneurial",
      sector: partial.sector || "Services",
      countryCode: partial.countryCode || "CD",
      province: partial.province || "Kinshasa",
      city: partial.city || "Kinshasa",
      promoter: partial.promoter || user.name,
      initialDescription: partial.initialDescription || "",
      status: "brouillon",
      currentStep: 1,
      updatedAt: new Date().toISOString(),
      context: "",
      problem: "",
      justification: "",
      opportunity: "",
      vision: "",
      mission: "",
      generalObjectives: "",
      specificObjectives: "",
      targetMarket: "",
      demandAnalysis: "",
      targetClients: "",
      competition: "",
      swot: { strengths: "", weaknesses: "", opportunities: "", threats: "" },
      risks: "",
      mainActivities: "",
      requiredResources: "",
      equipments: "",
      infrastructure: "",
      humanResources: "",
      timeline: "",
      responsibilities: "",
      partners: "",
      finance: { ...DEFAULT_FINANCE, currency: (partial.finance?.currency as CurrencyCode) || "USD" },
      economicImpact: "",
      socialImpact: "",
      environmentalImpact: "",
      directJobs: 0,
      indirectJobs: 0,
      beneficiaries: "",
      kpis: "",
      perspectives: "",
      generatedSections: {},
      ...partial,
    };
    setProjects((prev) => [newProj, ...prev]);
    return newProj;
  };

  const updateProject = (id: string, patch: Partial<ProjectData>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p))
    );
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const consumeCredits = (
    amount: number,
    projectId: string,
    projectName: string,
    action: string
  ): boolean => {
    if (user.credits < amount) return false;
    setUser((u) => ({ ...u, credits: u.credits - amount }));
    setAiLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        projectId,
        projectName,
        action,
        creditsUsed: amount,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    return true;
  };

  const upgradePlan = (planId: UserState["planId"], creditsToAdd: number) => {
    setUser((u) => ({ ...u, planId, credits: u.credits + creditsToAdd }));
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: `Abonnement ${planId.toUpperCase()} activé`,
        body: `${creditsToAdd} crédits IA ont été ajoutés à votre compte.`,
        read: false,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  const buyCredits = (credits: number, label: string) => {
    setUser((u) => ({ ...u, credits: u.credits + credits }));
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: `${label} crédité`,
        body: `+${credits} crédits IA ajoutés à votre solde.`,
        read: false,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const addReview = (review: Omit<ReviewItem, "id" | "createdAt">) => {
    setReviews((prev) => [
      { ...review, id: `rev-${Date.now()}`, createdAt: new Date().toISOString() },
      ...prev,
    ]);
  };

  const sendContactMessage = (msg: Omit<ContactMessage, "id" | "createdAt">) => {
    setContactMessages((prev) => [
      { ...msg, id: `msg-${Date.now()}`, createdAt: new Date().toISOString() },
      ...prev,
    ]);
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: "Message envoyé à l'équipe Dan Project",
        body: "Votre demande a bien été transmise à l'administrateur. Vous recevrez sa réponse ici.",
        read: false,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  const replyToContactMessage = (id: string, reply: string) => {
    setContactMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, adminReply: reply } : m))
    );
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: "Réponse de l'administrateur Dan Project",
        body: reply,
        read: false,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  return (
    <StoreContext.Provider
      value={{
        user,
        projects,
        aiLogs,
        notifications,
        reviews,
        contactMessages,
        createProject,
        updateProject,
        deleteProject,
        consumeCredits,
        upgradePlan,
        buyCredits,
        markAllNotificationsRead,
        addReview,
        sendContactMessage,
        replyToContactMessage,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
