"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, FileDown, CheckCircle2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { computeFinance, formatMoney } from "@/lib/finance";

const DOC_TYPES = [
  "Business Plan complet",
  "Dossier de demande de financement (Banque / Microfinance)",
  "Note conceptuelle",
  "Termes de référence (TDR)",
  "Cadre logique",
  "Étude de faisabilité",
  "Résumé exécutif",
];

export default function ProjectDocumentsPage() {
  const { id } = useParams<{ id: string }>();
  const { projects } = useStore();
  const project = projects.find((p) => p.id === id);
  const [docType, setDocType] = useState(DOC_TYPES[0]);
  const [status, setStatus] = useState("");

  if (!project) return <div className="card p-8 text-center">Projet introuvable</div>;

  const fin = computeFinance(project.finance);

  const exportPdf = async () => {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text(project.name, 14, 22);
    doc.setFontSize(11);
    doc.text(`${docType} — Dan_project`, 14, 30);
    doc.text(`Porteur : ${project.promoter} | ${project.city}, ${project.province}`, 14, 38);
    doc.text(`Budget de démarrage : ${formatMoney(fin.startupBudget, project.finance.currency)}`, 14, 48);
    doc.text(`Seuil de rentabilité : ${fin.breakEvenMonths ?? "—"} mois`, 14, 55);
    doc.save(`${project.name.slice(0, 30)}.pdf`);
    setStatus("PDF téléchargé.");
  };

  const exportDocx = async () => {
    const { Document, Packer, Paragraph, HeadingLevel } = await import("docx");
    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph({ text: project.name, heading: HeadingLevel.TITLE }),
            new Paragraph({ text: `${docType} — ${project.promoter}` }),
            new Paragraph({ text: project.initialDescription || "" }),
            new Paragraph({
              text: `Budget de démarrage : ${formatMoney(fin.startupBudget, project.finance.currency)}`,
            }),
          ],
        },
      ],
    });
    const blob = await Packer.toBlob(doc);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${project.name.slice(0, 30)}.docx`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus("DOCX téléchargé.");
  };

  const exportXlsx = async () => {
    const ExcelJS = (await import("exceljs")).default;
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet("Plan financier");
    ws.addRow(["Projet", project.name]);
    ws.addRow(["Devise", project.finance.currency]);
    ws.addRow(["Budget de démarrage", fin.startupBudget]);
    ws.addRow(["BFR", fin.workingCapitalNeed]);
    ws.addRow([]);
    ws.addRow(["Année", "Chiffre d'affaires", "Résultat net", "Trésorerie cumulée"]);
    fin.incomeStatements.forEach((s) => {
      ws.addRow([`Année ${s.year}`, s.revenue, s.netProfit, s.cumulativeCashFlow]);
    });
    const buf = await wb.xlsx.writeBuffer();
    const blob = new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${project.name.slice(0, 30)}.xlsx`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus("XLSX téléchargé.");
  };

  const exportPptx = async () => {
    const PptxGenJS = (await import("pptxgenjs")).default;
    const pptx = new PptxGenJS();
    const s1 = pptx.addSlide();
    s1.addText(project.name, { x: 0.7, y: 1.5, fontSize: 26, bold: true, color: "17523B" });
    s1.addText(`${docType} · ${project.city}, ${project.province}`, { x: 0.7, y: 2.4, fontSize: 14 });
    const s2 = pptx.addSlide();
    s2.addText("Synthèse financière", { x: 0.7, y: 0.6, fontSize: 20, bold: true });
    s2.addText(
      `Budget : ${formatMoney(fin.startupBudget, project.finance.currency)}\nSeuil de rentabilité : ${fin.breakEvenMonths ?? "—"} mois`,
      { x: 0.7, y: 1.5, fontSize: 16 }
    );
    await pptx.writeFile({ fileName: `${project.name.slice(0, 30)}.pptx` });
    setStatus("PPTX téléchargé.");
  };

  return (
    <div className="space-y-6">
      <div>
        <Link href={`/projects/${project.id}`} className="inline-flex items-center gap-1 text-xs font-semibold text-[#5c7066]">
          <ArrowLeft className="h-3.5 w-3.5" /> {project.name}
        </Link>
        <h1 className="text-2xl font-extrabold mt-1">Génération & Export de documents</h1>
      </div>

      <div className="card p-6 space-y-5">
        <div>
          <label className="label">Type de document à produire</label>
          <select className="input max-w-md" value={docType} onChange={(e) => setDocType(e.target.value)}>
            {DOC_TYPES.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button onClick={exportPdf} className="btn-primary justify-center">
            <FileDown className="h-4 w-4" /> Exporter PDF
          </button>
          <button onClick={exportDocx} className="btn-secondary justify-center">
            <FileDown className="h-4 w-4" /> Exporter DOCX
          </button>
          <button onClick={exportXlsx} className="btn-secondary justify-center">
            <FileDown className="h-4 w-4" /> Exporter XLSX
          </button>
          <button onClick={exportPptx} className="btn-secondary justify-center">
            <FileDown className="h-4 w-4" /> Exporter PPTX
          </button>
        </div>

        {status && (
          <div className="inline-flex items-center gap-2 rounded-xl bg-brand-50 px-3.5 py-2 text-xs font-semibold text-brand-800">
            <CheckCircle2 className="h-4 w-4" /> {status}
          </div>
        )}
      </div>
    </div>
  );
}
