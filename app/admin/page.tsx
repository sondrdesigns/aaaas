"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Chat } from "@/components/portal/Chat";
import { MemberDirectory } from "@/components/portal/MemberDirectory";
import { useStore } from "@/lib/useStore";
import { cofounders, siteContent } from "@/lib/data";
import {
  MEMBER_CATEGORIES,
  addMember,
  addNews,
  addUser,
  deleteNews,
  getContent,
  getNews,
  getUsers,
  saveContent,
  type MemberCategory,
  type NewsPost,
  type SiteContentState,
  type StoredUser,
} from "@/lib/store";
import {
  Megaphone,
  FileEdit,
  UserPlus,
  MessageSquare,
  Trash2,
  CheckCircle2,
  Plus,
} from "lucide-react";

type Tab = "news" | "content" | "members" | "messages";

const NEWS_CATEGORIES = ["Announcement", "Programs", "Summit", "General"];

function randomPassword() {
  return "aaaas" + Math.random().toString(36).slice(2, 7);
}

export default function AdminPage() {
  const { user, ready } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("news");

  useEffect(() => {
    if (!ready) return;
    if (!user) router.replace("/login");
    else if (user.role !== "admin") router.replace("/portal");
  }, [ready, user, router]);

  if (!ready || !user || user.role !== "admin") {
    return (
      <div className="pt-40 pb-40 text-center text-text-muted">Loading…</div>
    );
  }

  const tabs: { id: Tab; label: string; icon: typeof Megaphone }[] = [
    { id: "news", label: "Announcements", icon: Megaphone },
    { id: "content", label: "Site Content", icon: FileEdit },
    { id: "members", label: "Members & Onboarding", icon: UserPlus },
    { id: "messages", label: "Messages", icon: MessageSquare },
  ];

  return (
    <div className="bg-surface-muted min-h-screen">
      {/* Header */}
      <section className="pt-32 md:pt-36 pb-10 bg-brand-dark">
        <div className="container mx-auto px-4 md:px-6">
          <span className="inline-block mb-2 text-xs font-semibold uppercase tracking-widest text-brand-accent">
            Admin Console
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-white">
            Academy Administration
          </h1>
          <p className="text-blue-100 mt-1 text-sm">
            Manage announcements, website content, member onboarding, and
            communication.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <div className="bg-white border-b border-slate-200 sticky top-[60px] z-30">
        <div className="container mx-auto px-4 md:px-6 flex gap-1 overflow-x-auto">
          {tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-4 py-3.5 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors ${
                  active
                    ? "border-brand-primary text-brand-primary"
                    : "border-transparent text-text-muted hover:text-brand-primary"
                }`}
              >
                <t.icon size={16} />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-10 max-w-4xl">
        {tab === "news" && <NewsManager authorName={user.name} />}
        {tab === "content" && <ContentEditor />}
        {tab === "members" && <MembersManager />}
        {tab === "messages" && (
          <Card className="p-6 border-slate-200">
            <h2 className="text-xl font-bold text-text-main mb-1">
              Messaging Center
            </h2>
            <p className="text-sm text-text-muted mb-5">
              Direct and group messaging with onboarded Fellows.
            </p>
            <Chat user={user} />
          </Card>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Announcements                                                        */
/* ------------------------------------------------------------------ */

function NewsManager({ authorName }: { authorName: string }) {
  const v = useStore();
  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(NEWS_CATEGORIES[0]);
  const [body, setBody] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setPosts(getNews());
  }, [v]);

  function handlePost(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    addNews({
      title: title.trim(),
      category,
      body: body.trim(),
      date: new Date().toISOString().slice(0, 10),
      author: authorName,
    });
    setTitle("");
    setBody("");
    setCategory(NEWS_CATEGORIES[0]);
    setDone(true);
    setTimeout(() => setDone(false), 2500);
  }

  return (
    <div className="space-y-8">
      <Card className="p-6 border-slate-200">
        <h2 className="text-xl font-bold text-text-main mb-4">
          Post an Announcement
        </h2>
        <form onSubmit={handlePost} className="space-y-4">
          <Field label="Headline">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="input"
              placeholder="Announcement headline"
            />
          </Field>
          <Field label="Category">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input"
            >
              {NEWS_CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
          <Field label="Body">
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
              rows={4}
              className="input"
              placeholder="Write the announcement…"
            />
          </Field>
          <div className="flex items-center gap-3">
            <Button type="submit">
              <Plus size={16} className="mr-1.5" />
              Publish to Newsroom
            </Button>
            {done && (
              <span className="flex items-center gap-1.5 text-sm font-semibold text-green-700">
                <CheckCircle2 size={16} /> Published
              </span>
            )}
          </div>
        </form>
      </Card>

      <Card className="p-6 border-slate-200">
        <h2 className="text-xl font-bold text-text-main mb-4">
          Published Announcements ({posts.length})
        </h2>
        <div className="space-y-3">
          {posts.map((p) => (
            <div
              key={p.id}
              className="flex items-start justify-between gap-3 p-3 border border-slate-200 rounded-lg"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
                  {p.category} · {p.date}
                </p>
                <p className="font-semibold text-text-main">{p.title}</p>
              </div>
              <button
                onClick={() => deleteNews(p.id)}
                className="text-text-muted hover:text-red-600 transition-colors flex-shrink-0"
                aria-label="Delete announcement"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Content editor                                                       */
/* ------------------------------------------------------------------ */

function ContentEditor() {
  const v = useStore();
  const [content, setContent] = useState<SiteContentState>({
    missionStatement: siteContent.missionStatement,
    aboutAAAAS: siteContent.aboutAAAAS,
    foundersIntro: siteContent.foundersIntro,
    founderBios: Object.fromEntries(
      cofounders.map((c) => [c.name, c.description])
    ),
  });
  const [done, setDone] = useState(false);

  useEffect(() => {
    setContent(getContent());
  }, [v]);

  function update<K extends keyof SiteContentState>(
    key: K,
    value: SiteContentState[K]
  ) {
    setContent((c) => ({ ...c, [key]: value }));
  }

  function handleSave() {
    saveContent(content);
    setDone(true);
    setTimeout(() => setDone(false), 2500);
  }

  return (
    <Card className="p-6 border-slate-200 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text-main mb-1">
          Edit Website Content
        </h2>
        <p className="text-sm text-text-muted">
          Changes appear instantly on the Home and Founders pages.
        </p>
      </div>

      <Field label="Mission Statement (Home page)">
        <textarea
          rows={4}
          className="input"
          value={content.missionStatement}
          onChange={(e) => update("missionStatement", e.target.value)}
        />
      </Field>
      <Field label="About AAAAS (Home page)">
        <textarea
          rows={4}
          className="input"
          value={content.aboutAAAAS}
          onChange={(e) => update("aboutAAAAS", e.target.value)}
        />
      </Field>
      <Field label="Founders Page Introduction">
        <textarea
          rows={3}
          className="input"
          value={content.foundersIntro}
          onChange={(e) => update("foundersIntro", e.target.value)}
        />
      </Field>

      <div>
        <p className="font-semibold text-text-main mb-3">
          Founder Descriptions
        </p>
        <div className="space-y-4">
          {cofounders.map((c) => (
            <Field key={c.name} label={c.name}>
              <textarea
                rows={2}
                className="input"
                value={content.founderBios[c.name] ?? c.description}
                onChange={(e) =>
                  update("founderBios", {
                    ...content.founderBios,
                    [c.name]: e.target.value,
                  })
                }
              />
            </Field>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <Button onClick={handleSave}>Save Changes</Button>
        {done && (
          <span className="flex items-center gap-1.5 text-sm font-semibold text-green-700">
            <CheckCircle2 size={16} /> Saved &amp; published
          </span>
        )}
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Members & onboarding                                                 */
/* ------------------------------------------------------------------ */

function MembersManager() {
  const v = useStore();
  const [users, setUsers] = useState<StoredUser[]>([]);

  // Onboard fellow
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(randomPassword());
  const [created, setCreated] = useState<{ email: string; password: string } | null>(
    null
  );
  const [error, setError] = useState("");

  // Add directory member
  const [mName, setMName] = useState("");
  const [mTitle, setMTitle] = useState("");
  const [mAff, setMAff] = useState("");
  const [mCat, setMCat] = useState<MemberCategory>("fellows");
  const [mDone, setMDone] = useState(false);

  useEffect(() => {
    setUsers(getUsers());
  }, [v]);

  function handleOnboard(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setCreated(null);
    const result = addUser({
      name: name.trim(),
      email: email.trim(),
      password,
      role: "fellow",
    });
    if (!result.ok) {
      setError(result.error || "Could not create account.");
      return;
    }
    // Also list the new Fellow in the member directory.
    addMember({
      name: name.trim(),
      title: "Fellow",
      affiliation: "AAAAS",
      category: "fellows",
    });
    setCreated({ email: email.trim(), password });
    setName("");
    setEmail("");
    setPassword(randomPassword());
  }

  function handleAddMember(e: React.FormEvent) {
    e.preventDefault();
    if (!mName.trim()) return;
    addMember({
      name: mName.trim(),
      title: mTitle.trim() || "Member",
      affiliation: mAff.trim() || "—",
      category: mCat,
    });
    setMName("");
    setMTitle("");
    setMAff("");
    setMDone(true);
    setTimeout(() => setMDone(false), 2500);
  }

  return (
    <div className="space-y-8">
      {/* Onboard fellow */}
      <Card className="p-6 border-slate-200">
        <h2 className="text-xl font-bold text-text-main mb-1">
          Onboard a New Fellow
        </h2>
        <p className="text-sm text-text-muted mb-4">
          Create login credentials for a Fellow. They will be added to the
          member directory and can sign in through the Fellow portal.
        </p>
        <form onSubmit={handleOnboard} className="space-y-4">
          <Field label="Full Name">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="input"
              placeholder="Dr. Jane Lee"
            />
          </Field>
          <Field label="Email Address">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="input"
              placeholder="jane.lee@aaaas.org"
            />
          </Field>
          <Field label="Temporary Password">
            <div className="flex gap-2">
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="input"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => setPassword(randomPassword())}
              >
                Regenerate
              </Button>
            </div>
          </Field>
          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-md px-3 py-2">
              {error}
            </p>
          )}
          <Button type="submit">
            <UserPlus size={16} className="mr-1.5" />
            Create Credentials &amp; Onboard
          </Button>
        </form>

        {created && (
          <div className="mt-4 rounded-lg bg-green-50 border border-green-100 p-4">
            <p className="flex items-center gap-2 font-semibold text-green-800 mb-1">
              <CheckCircle2 size={16} /> Fellow onboarded
            </p>
            <p className="text-sm text-green-800">
              Share these credentials with the new Fellow:
            </p>
            <p className="text-sm font-mono text-green-900 mt-1">
              {created.email} / {created.password}
            </p>
          </div>
        )}
      </Card>

      {/* Onboarded accounts */}
      <Card className="p-6 border-slate-200">
        <h2 className="text-xl font-bold text-text-main mb-4">
          Onboarded Accounts ({users.length})
        </h2>
        <div className="space-y-2">
          {users.map((u) => (
            <div
              key={u.id}
              className="flex items-center justify-between gap-3 p-3 border border-slate-200 rounded-lg"
            >
              <div>
                <p className="font-semibold text-text-main text-sm">
                  {u.name}
                </p>
                <p className="text-xs text-text-muted">{u.email}</p>
              </div>
              <span
                className={`text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                  u.role === "admin"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-surface-tint text-brand-primary"
                }`}
              >
                {u.role}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Add directory member */}
      <Card className="p-6 border-slate-200">
        <h2 className="text-xl font-bold text-text-main mb-1">
          Add a Directory Member
        </h2>
        <p className="text-sm text-text-muted mb-4">
          Add an entry to any membership category — Fellows, Summer Academy
          alumni, Congressional Fellows alumni, or key supporters.
        </p>
        <form onSubmit={handleAddMember} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Name">
              <input
                value={mName}
                onChange={(e) => setMName(e.target.value)}
                required
                className="input"
              />
            </Field>
            <Field label="Category">
              <select
                value={mCat}
                onChange={(e) => setMCat(e.target.value as MemberCategory)}
                className="input"
              >
                {MEMBER_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Title / Role">
              <input
                value={mTitle}
                onChange={(e) => setMTitle(e.target.value)}
                className="input"
                placeholder="e.g. Congressional Fellow '25"
              />
            </Field>
            <Field label="Affiliation">
              <input
                value={mAff}
                onChange={(e) => setMAff(e.target.value)}
                className="input"
                placeholder="e.g. Now at Stanford"
              />
            </Field>
          </div>
          <div className="flex items-center gap-3">
            <Button type="submit">
              <Plus size={16} className="mr-1.5" /> Add Member
            </Button>
            {mDone && (
              <span className="flex items-center gap-1.5 text-sm font-semibold text-green-700">
                <CheckCircle2 size={16} /> Added
              </span>
            )}
          </div>
        </form>
      </Card>

      {/* Manage directory */}
      <Card className="p-6 border-slate-200">
        <h2 className="text-xl font-bold text-text-main mb-4">
          Manage Member Directory
        </h2>
        <MemberDirectory manageable />
      </Card>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shared field wrapper                                                 */
/* ------------------------------------------------------------------ */

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-text-main mb-1">
        {label}
      </span>
      {children}
    </label>
  );
}
