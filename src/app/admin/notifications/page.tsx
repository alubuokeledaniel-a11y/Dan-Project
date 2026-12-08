"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { useStore } from "@/lib/store";

export default function AdminNotificationsPage() {
  const { contactMessages, replyToContactMessage } = useStore();
  const [replies, setReplies] = useState<Record<string, string>>({});

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">Messages clients & Notifications</h1>
        <p className="text-xs text-[#5c7066]">
          Répondez aux messages envoyés depuis « Nous contacter » — le client recevra votre réponse dans ses notifications.
        </p>
      </div>

      {contactMessages.length === 0 ? (
        <div className="card p-6 text-sm text-[#5c7066]">
          Aucun message client pour le moment.
        </div>
      ) : (
        <div className="space-y-4">
          {contactMessages.map((m) => (
            <div key={m.id} className="card p-5 space-y-3">
              <div className="flex flex-wrap justify-between gap-2">
                <div>
                  <div className="font-bold text-sm">{m.fullName}</div>
                  <div className="text-xs text-[#5c7066]">
                    {m.email} · WhatsApp : {m.whatsapp} · {m.country}
                  </div>
                </div>
                <span className="text-xs text-[#5c7066]">
                  {new Date(m.createdAt).toLocaleString("fr-FR")}
                </span>
              </div>
              <p className="rounded-xl bg-[#f6f8f7] p-3 text-sm">{m.message}</p>

              {m.adminReply ? (
                <div className="rounded-xl bg-brand-50 border border-brand-200 p-3 text-xs text-brand-900">
                  <strong>Votre réponse envoyée :</strong> {m.adminReply}
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    className="input flex-1"
                    placeholder="Écrire une réponse au client..."
                    value={replies[m.id] || ""}
                    onChange={(e) => setReplies((prev) => ({ ...prev, [m.id]: e.target.value }))}
                  />
                  <button
                    onClick={() => {
                      const r = replies[m.id]?.trim();
                      if (r) replyToContactMessage(m.id, r);
                    }}
                    className="btn-primary text-xs"
                  >
                    <Send className="h-3.5 w-3.5" /> Répondre
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
