"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Send, Sparkles } from "lucide-react";
import { useStore } from "@/lib/store";

export default function ProjectAssistantPage() {
  const { id } = useParams<{ id: string }>();
  const { projects, consumeCredits } = useStore();
  const project = projects.find((p) => p.id === id);

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    {
      role: "ai",
      text: "Bonjour ! Je connais le contexte de votre projet. Posez-moi une question ou demandez-moi d'améliorer une section.",
    },
  ]);

  if (!project) return <div className="card p-8 text-center">Projet introuvable</div>;

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    const ok = consumeCredits(1, project.id, project.name, "Question Assistant IA");
    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMsg },
      {
        role: "ai",
        text: ok
          ? `Pour « ${project.name} » (${project.city}) : voici une piste structurée — précisez vos hypothèses de volume client et vos coûts fixes mensuels dans l'onglet Plan financier afin que le dossier reste cohérent.`
          : "Crédits IA insuffisants pour répondre. Rechargez votre compte dans Abonnement & crédits.",
      },
    ]);
  };

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <div>
        <Link href={`/projects/${project.id}`} className="inline-flex items-center gap-1 text-xs font-semibold text-[#5c7066]">
          <ArrowLeft className="h-3.5 w-3.5" /> {project.name}
        </Link>
        <h1 className="text-2xl font-extrabold mt-1 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-gold-500" />
          Assistant IA contextuel
        </h1>
      </div>

      <div className="card p-5 space-y-4">
        <div className="space-y-3 max-h-[55vh] overflow-y-auto pr-1">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`rounded-2xl px-4 py-3 text-sm max-w-[85%] ${
                m.role === "user"
                  ? "ml-auto bg-brand-700 text-white"
                  : "bg-[#f6f8f7] text-ink border border-[#e3eae6]"
              }`}
            >
              {m.text}
            </div>
          ))}
        </div>

        <form onSubmit={send} className="flex gap-2 pt-2 border-t border-[#e3eae6]">
          <input
            className="input flex-1"
            placeholder="Ex. Comment renforcer ma demande de financement ?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="btn-primary">
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
