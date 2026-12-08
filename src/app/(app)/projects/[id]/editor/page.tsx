"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useStore } from "@/lib/store";
import { DOCUMENT_SECTIONS_18 } from "@/lib/reference";

export default function ProjectEditorPage() {
  const { id } = useParams<{ id: string }>();
  const { projects, updateProject, consumeCredits } = useStore();
  const project = projects.find((p) => p.id === id);
  const [selected, setSelected] = useState(DOCUMENT_SECTIONS_18[1]);
  const [msg, setMsg] = useState("");

  if (!project) return <div className="card p-8 text-center">Projet introuvable</div>;

  const content = project.generatedSections[selected] || "";

  const handleGenerateSection = () => {
    const ok = consumeCredits(1, project.id, project.name, `Rédaction : ${selected}`);
    if (!ok) {
      setMsg("Crédits insuffisants.");
      return;
    }
    const draft = `${selected}\n\nProjet : ${project.name} (${project.city}, ${project.province}).\nPorteur : ${project.promoter}.\n\n${project.initialDescription || "Description à compléter."}\n\n[Section structurée par Dan_project — vérifiez et personnalisez avant export.]`;
    updateProject(project.id, {
      generatedSections: { ...project.generatedSections, [selected]: draft },
    });
    setMsg("Section générée (-1 crédit).");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href={`/projects/${project.id}`} className="inline-flex items-center gap-1 text-xs font-semibold text-[#5c7066]">
            <ArrowLeft className="h-3.5 w-3.5" /> {project.name}
          </Link>
          <h1 className="text-2xl font-extrabold mt-1">Éditeur des 18 sections</h1>
        </div>
        <Link href={`/projects/${project.id}/documents`} className="btn-primary text-xs sm:text-sm">
          Exporter le dossier →
        </Link>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 card p-3 space-y-1 max-h-[70vh] overflow-y-auto">
          {DOCUMENT_SECTIONS_18.map((sec) => {
            const has = Boolean(project.generatedSections[sec]);
            return (
              <button
                key={sec}
                onClick={() => setSelected(sec)}
                className={`w-full text-left rounded-xl px-3 py-2 text-xs font-medium flex items-center justify-between ${
                  selected === sec ? "bg-brand-700 text-white" : "hover:bg-brand-50 text-ink"
                }`}
              >
                <span className="truncate">{sec}</span>
                {has && <span className="h-2 w-2 rounded-full bg-gold-400 shrink-0" />}
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-bold text-base">{selected}</h2>
            <button onClick={handleGenerateSection} className="btn-gold text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Générer / Régénérer (-1 crédit)
            </button>
          </div>
          {msg && <div className="text-xs font-semibold text-brand-700">{msg}</div>}
          <textarea
            rows={14}
            className="input font-sans leading-relaxed"
            placeholder="Rédigez ou générez cette section..."
            value={content}
            onChange={(e) =>
              updateProject(project.id, {
                generatedSections: { ...project.generatedSections, [selected]: e.target.value },
              })
            }
          />
        </div>
      </div>
    </div>
  );
}
