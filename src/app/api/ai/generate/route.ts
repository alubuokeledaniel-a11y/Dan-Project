import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { projectName, sector, country, section, prompt } = await req.json();
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        mode: "local",
        text: `[Brouillon structuré pour ${projectName} — ${section}]\n\nSecteur : ${sector || "Général"} (${country || "RDC"}).\n${prompt || ""}\n\n(Connectez OPENAI_API_KEY côté serveur pour activer la rédaction IA complète.)`,
      });
    }

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.4,
        messages: [
          {
            role: "system",
            content:
              "Tu es un expert en structuration de projets en Afrique francophone (RDC). Rédige de façon claire et professionnelle. N'invente jamais de statistiques de marché : indique 'hypothèse à valider' si un chiffre manque. Ne calcule pas de montants financiers.",
          },
          {
            role: "user",
            content: `Projet: ${projectName}\nSecteur: ${sector}\nPays: ${country}\nSection: ${section}\nDétails: ${prompt}`,
          },
        ],
      }),
    });

    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content || "Aucune réponse générée.";
    return NextResponse.json({ mode: "openai", text });
  } catch {
    return NextResponse.json({ error: "Erreur lors de la génération IA." }, { status: 500 });
  }
}
