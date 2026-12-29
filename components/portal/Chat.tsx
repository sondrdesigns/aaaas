"use client";

/** Demo messaging center — group channel + direct messages, localStorage-backed. */

import { useEffect, useRef, useState } from "react";
import { Send, Hash, User } from "lucide-react";
import {
  getChannelsFor,
  getMessages,
  sendMessage,
  type ChatChannel,
  type ChatMessage,
} from "@/lib/store";
import { useStore } from "@/lib/useStore";
import type { SessionUser } from "@/lib/auth";

function timeLabel(iso: string) {
  const d = new Date(iso);
  if (isNaN(+d)) return "";
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function Chat({ user }: { user: SessionUser }) {
  const v = useStore();
  const [channels, setChannels] = useState<ChatChannel[]>([]);
  const [activeId, setActiveId] = useState("general");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setChannels(getChannelsFor(user.id));
  }, [v, user.id]);

  useEffect(() => {
    setMessages(getMessages(activeId));
  }, [v, activeId]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages]);

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    sendMessage({
      channelId: activeId,
      authorId: user.id,
      authorName: user.name,
      text,
    });
    setDraft("");
  }

  const activeChannel = channels.find((c) => c.id === activeId);

  return (
    <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] border border-slate-200 rounded-xl overflow-hidden bg-white min-h-[460px]">
      {/* Channel list */}
      <aside className="border-b md:border-b-0 md:border-r border-slate-200 bg-surface-muted">
        <p className="px-4 pt-4 pb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
          Channels
        </p>
        <div className="flex md:block overflow-x-auto pb-2 md:pb-0">
          {channels.map((c) => {
            const active = c.id === activeId;
            return (
              <button
                key={c.id}
                onClick={() => setActiveId(c.id)}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm w-full text-left whitespace-nowrap transition-colors ${
                  active
                    ? "bg-brand-primary text-white"
                    : "text-text-main hover:bg-surface-tint"
                }`}
              >
                {c.type === "group" ? (
                  <Hash size={15} className="flex-shrink-0" />
                ) : (
                  <User size={15} className="flex-shrink-0" />
                )}
                <span className="truncate">{c.name}</span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Conversation */}
      <div className="flex flex-col">
        <div className="px-5 py-3 border-b border-slate-200 bg-white">
          <p className="font-semibold text-text-main text-sm">
            {activeChannel?.type === "group"
              ? activeChannel?.name
              : `Direct message with ${activeChannel?.name ?? ""}`}
          </p>
        </div>

        <div
          ref={scrollRef}
          className="flex-grow p-5 space-y-3 overflow-y-auto max-h-[360px] bg-surface-muted/40"
        >
          {messages.length === 0 ? (
            <p className="text-sm text-text-muted text-center py-10">
              No messages yet. Start the conversation below.
            </p>
          ) : (
            messages.map((m) => {
              const mine = m.authorId === user.id;
              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${
                    mine ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                      mine
                        ? "bg-brand-primary text-white rounded-br-sm"
                        : "bg-white border border-slate-200 text-text-main rounded-bl-sm"
                    }`}
                  >
                    {!mine && (
                      <p className="text-xs font-semibold text-brand-primary mb-0.5">
                        {m.authorName}
                      </p>
                    )}
                    <p className="leading-relaxed whitespace-pre-line">
                      {m.text}
                    </p>
                  </div>
                  <span className="text-[11px] text-text-muted mt-1 px-1">
                    {timeLabel(m.time)}
                  </span>
                </div>
              );
            })
          )}
        </div>

        <form
          onSubmit={handleSend}
          className="flex items-center gap-2 p-3 border-t border-slate-200 bg-white"
        >
          <input
            aria-label="Message"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Write a message…"
            className="flex-grow px-4 py-2 bg-surface-muted border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/40"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-brand-primary text-white hover:bg-brand-dark transition-colors flex-shrink-0"
            aria-label="Send message"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
