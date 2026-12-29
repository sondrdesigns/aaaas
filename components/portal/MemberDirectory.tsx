"use client";

/** Member directory grouped by the four AAAAS membership categories. */

import { useEffect, useState } from "react";
import { Trash2, Search } from "lucide-react";
import {
  MEMBER_CATEGORIES,
  deleteMember,
  getMembers,
  type DirectoryMember,
  type MemberCategory,
} from "@/lib/store";
import { useStore } from "@/lib/useStore";

export function MemberDirectory({ manageable = false }: { manageable?: boolean }) {
  const v = useStore();
  const [members, setMembers] = useState<DirectoryMember[]>([]);
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<MemberCategory | "all">("all");

  useEffect(() => {
    setMembers(getMembers());
  }, [v]);

  const q = query.trim().toLowerCase();
  const filtered = members.filter((m) => {
    const catOk = activeCat === "all" || m.category === activeCat;
    const qOk =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.title.toLowerCase().includes(q) ||
      m.affiliation.toLowerCase().includes(q);
    return catOk && qOk;
  });

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-grow">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <input
            type="search"
            aria-label="Search members"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search members…"
            className="w-full pl-9 pr-4 py-2 bg-surface-muted border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/40"
          />
        </div>
        <select
          aria-label="Filter by category"
          value={activeCat}
          onChange={(e) =>
            setActiveCat(e.target.value as MemberCategory | "all")
          }
          className="px-3 py-2 bg-surface-muted border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/40"
        >
          <option value="all">All categories</option>
          {MEMBER_CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      {/* Grouped list */}
      <div className="space-y-7">
        {MEMBER_CATEGORIES.filter(
          (c) => activeCat === "all" || c.id === activeCat
        ).map((cat) => {
          const rows = filtered.filter((m) => m.category === cat.id);
          return (
            <div key={cat.id}>
              <div className="flex items-center gap-2 mb-3">
                <h3 className="font-bold text-brand-primary">{cat.label}</h3>
                <span className="text-xs font-semibold text-text-muted bg-surface-tint px-2 py-0.5 rounded-full">
                  {rows.length}
                </span>
              </div>
              {rows.length === 0 ? (
                <p className="text-sm text-text-muted">No members listed.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {rows.map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between gap-3 p-3 border border-slate-200 rounded-lg bg-white"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-text-main text-sm truncate">
                          {m.name}
                        </p>
                        <p className="text-xs text-text-muted truncate">
                          {m.title}, {m.affiliation}
                        </p>
                      </div>
                      {manageable && (
                        <button
                          onClick={() => deleteMember(m.id)}
                          className="text-text-muted hover:text-red-600 transition-colors flex-shrink-0"
                          aria-label={`Remove ${m.name}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
