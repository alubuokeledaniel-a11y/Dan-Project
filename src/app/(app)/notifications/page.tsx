"use client";

import { useStore } from "@/lib/store";

export default function NotificationsPage() {
  const { notifications, markAllNotificationsRead } = useStore();
  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold">Notifications</h1>
        <button onClick={markAllNotificationsRead} className="btn-secondary text-xs">
          Tout marquer comme lu
        </button>
      </div>
      <div className="space-y-3">
        {notifications.map((n) => (
          <div key={n.id} className={`card p-4 ${!n.read ? "border-l-4 border-l-brand-700" : ""}`}>
            <div className="font-bold text-sm">{n.title}</div>
            <p className="text-xs text-[#5c7066] mt-1">{n.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
