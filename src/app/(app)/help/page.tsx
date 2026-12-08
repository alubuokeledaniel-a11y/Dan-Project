export default function HelpPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-extrabold">Aide & Support</h1>
      <div className="card p-6 space-y-3 text-sm text-[#495c53]">
        <p><strong>1. Créer un projet :</strong> cliquez sur « Nouveau projet », renseignez votre idée, puis suivez les 7 étapes du parcours guidé.</p>
        <p><strong>2. Plan financier :</strong> saisissez vos charges et prévisions ; Dan_project calcule automatiquement le BFR, le seuil de rentabilité et le compte de résultat sur 3 ans.</p>
        <p><strong>3. Exporter :</strong> téléchargez votre dossier en PDF, DOCX, XLSX ou PPTX depuis l&apos;onglet Documents.</p>
      </div>
    </div>
  );
}
