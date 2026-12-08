"use client";

import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store";

export default function AllDocumentsPage() {
  const { projects } = useStore();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">Tous mes documents</h1>
      <div className="grid sm:grid-cols-2 gap-4">
        {projects.map((p) => (
          <Link key={p.id} href={`/projects/${p.id}/documents`} className="card p-5 flex items-center justify-between hover:border-brand-500">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <div className="font-bold text-sm">{p.name}</div>
                <div className="text-xs text-[#5c7066]">PDF, DOCX, XLSX, PPTX</div>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-brand-700" />
          </Link>
        ))}
      </div>
    </div>
  );
}
