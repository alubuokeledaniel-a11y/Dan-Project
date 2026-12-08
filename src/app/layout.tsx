import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";

export const metadata: Metadata = {
  title: "Dan Project — Transformer votre idée en un dossier de projet finançable",
  description:
    "Transformez votre idée en un dossier de projet professionnel, complet et finançable : business plan, étude de marché, plan financier déterministe et exports PDF, DOCX, XLSX, PPTX.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
