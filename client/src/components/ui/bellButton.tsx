"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { clientApi } from "@/src/lib/client-api";
import type { AppNotification } from "@/src/types/api";

export function BellButton() {
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const [items, setItems] = useState<AppNotification[]>([]);
  const ref = useRef<HTMLDivElement>(null);

  const loadCount = useCallback(async () => {
    try {
      // ASSUMPTION: GET /notifications/unread-count -> { count: number }
      const data = await clientApi<{ count: number }>("/notifications/unread-count");
      setUnread(data.count);
    } catch {
      /* keep previous count */
    }
  }, []);

  const loadFeed = useCallback(async () => {
    try {
      // ASSUMPTION: GET /notifications -> { items: AppNotification[] }
      const data = await clientApi<{ items: AppNotification[] }>("/notifications?limit=20");
      setItems(data.items);
    } catch {
      setItems([]);
    }
  }, []);

  useEffect(() => {
    void loadCount();
    const timer = setInterval(() => void loadCount(), 60_000);
    return () => clearInterval(timer);
  }, [loadCount]);

  useEffect(() => {
    if (!open) return;
    void loadFeed();
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open, loadFeed]);

  async function markAllRead() {
    try {
      await clientApi<void>("/notifications/read-all", { method: "PATCH" });
      setUnread(0);
      setItems((prev) => prev.map((n) => ({ ...n, readAt: n.readAt ?? new Date().toISOString() })));
    } catch { }
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
        onClick={() => setOpen((o) => !o)}
        className="relative w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.7 21a2 2 0 0 1-3.4 0" />
        </svg>
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-4.5 h-4.5 px-1 rounded-full bg-[#08a05c] text-white text-[10px] font-bold flex items-center justify-center">
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 max-h-96 overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-lg">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-100">
            <span className="text-sm font-semibold">Notifications</span>
            {unread > 0 && (
              <button type="button" onClick={() => void markAllRead()} className="text-xs text-[#08a05c] font-semibold">
                Mark all read
              </button>
            )}
          </div>
          {items.length === 0 ? (
            <p className="px-4 py-6 text-sm text-gray-500 text-center">No notifications yet</p>
          ) : (
            <ul>
              {items.map((n) => (
                <li key={n.id} className={`px-4 py-3 border-b border-gray-50 text-sm ${n.readAt ? "" : "bg-green-50/50"}`}>
                  <p className="font-semibold text-gray-900">{n.title}</p>
                  <p className="text-gray-600">{n.message}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}