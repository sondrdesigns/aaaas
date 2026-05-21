/**
 * Client-side demo data store backed by localStorage.
 *
 * This powers the demo mode of the AAAAS portal: logins, news, editable
 * site content, the member directory, and chat all persist in the browser.
 * There is no server — data is per-browser. Swap this module for real API
 * calls when a backend is added.
 */

import {
  siteContent,
  cofounders,
  inauguralFellows,
} from "./data";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type Role = "fellow" | "admin" | "guest";

export type MemberCategory =
  | "fellows"
  | "summer-alumni"
  | "congressional-alumni"
  | "supporters";

export interface StoredUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  onboardedAt: string;
}

export interface NewsPost {
  id: string;
  title: string;
  category: string;
  body: string;
  date: string; // ISO
  author: string;
}

export interface DirectoryMember {
  id: string;
  name: string;
  title: string;
  affiliation: string;
  category: MemberCategory;
}

export interface SiteContentState {
  missionStatement: string;
  aboutAAAAS: string;
  foundersIntro: string;
  founderBios: Record<string, string>;
}

export interface ChatMessage {
  id: string;
  channelId: string;
  authorId: string;
  authorName: string;
  text: string;
  time: string; // ISO
}

export const MEMBER_CATEGORIES: { id: MemberCategory; label: string }[] = [
  { id: "fellows", label: "Fellows" },
  { id: "summer-alumni", label: "Alumni of Summer Academies" },
  { id: "congressional-alumni", label: "Alumni of Congressional Fellows" },
  { id: "supporters", label: "Key Supporters" },
];

/* ------------------------------------------------------------------ */
/* Keys + low-level helpers                                             */
/* ------------------------------------------------------------------ */

const K = {
  users: "aaaas_users_v1",
  news: "aaaas_news_v1",
  content: "aaaas_content_v1",
  members: "aaaas_members_v1",
  chat: "aaaas_chat_v1",
};

const STORE_EVENT = "aaaas-store-change";

function isBrowser() {
  return typeof window !== "undefined";
}

function read<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (!isBrowser()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(STORE_EVENT));
}

export function uid(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

/* ------------------------------------------------------------------ */
/* Seed data                                                            */
/* ------------------------------------------------------------------ */

const SEED_USERS: StoredUser[] = [
  {
    id: "u_admin",
    name: "Academy Administrator",
    email: "admin@aaaas.org",
    password: "admin2026",
    role: "admin",
    onboardedAt: "2026-01-05",
  },
  {
    id: "u_fellow1",
    name: "Dr. Helen Chu",
    email: "helen.chu@aaaas.org",
    password: "fellow2026",
    role: "fellow",
    onboardedAt: "2026-01-12",
  },
  {
    id: "u_fellow2",
    name: "David Ahn",
    email: "david.ahn@aaaas.org",
    password: "fellow2026",
    role: "fellow",
    onboardedAt: "2026-01-12",
  },
  {
    id: "u_fellow3",
    name: "Grace Tanaka",
    email: "grace.tanaka@aaaas.org",
    password: "fellow2026",
    role: "fellow",
    onboardedAt: "2026-01-18",
  },
];

const SEED_NEWS: NewsPost[] = [
  {
    id: "n_1",
    title: "AAAAS Announces Inaugural Class of Fellows",
    category: "Announcement",
    body: "The Asian American Academy of Arts and Sciences is proud to announce its inaugural class of Fellows, recognizing extraordinary achievement across the arts, sciences, humanities, business, and public service. The Fellows will be formally inducted at the 2026 Annual Summit in Washington, D.C.",
    date: "2026-04-28",
    author: "Academy Administrator",
  },
  {
    id: "n_2",
    title: "Stanford Summer Academy for Entrepreneurship Now Accepting Applications",
    category: "Programs",
    body: "Applications are open for the Stanford Summer Academy for Entrepreneurship, a residential program for high-achieving high school students. Participants will learn directly from founders, investors, and AAAAS Fellows.",
    date: "2026-04-10",
    author: "Academy Administrator",
  },
  {
    id: "n_3",
    title: "Columbia High School Program for Leadership & Liberal Arts Announced",
    category: "Programs",
    body: "AAAAS is partnering with Columbia University on a forthcoming summer academy focused on leadership development and the liberal arts. Enrollment details will be announced in the coming weeks.",
    date: "2026-03-22",
    author: "Academy Administrator",
  },
];

const SEED_CONTENT: SiteContentState = {
  missionStatement: siteContent.missionStatement,
  aboutAAAAS: siteContent.aboutAAAAS,
  foundersIntro: siteContent.foundersIntro,
  founderBios: Object.fromEntries(
    cofounders.map((c) => [c.name, c.description])
  ),
};

const SEED_MEMBERS: DirectoryMember[] = [
  ...inauguralFellows.slice(0, 5).map((f, i) => ({
    id: `m_f${i}`,
    name: f.name,
    title: f.title,
    affiliation: f.discipline,
    category: "fellows" as MemberCategory,
  })),
  {
    id: "m_sa1",
    name: "Jasmine Park",
    title: "Summer Academy '25 — Stanford",
    affiliation: "Now at MIT",
    category: "summer-alumni",
  },
  {
    id: "m_sa2",
    name: "Kevin Wu",
    title: "Summer Academy '25 — Stanford",
    affiliation: "Now at UC Berkeley",
    category: "summer-alumni",
  },
  {
    id: "m_cf1",
    name: "Olivia Tran",
    title: "Congressional Fellow '25",
    affiliation: "Office of Rep. — Capitol Hill",
    category: "congressional-alumni",
  },
  {
    id: "m_cf2",
    name: "Daniel Hong",
    title: "Congressional Fellow '25",
    affiliation: "Senate Committee Staff",
    category: "congressional-alumni",
  },
  {
    id: "m_ks1",
    name: "Evergreen Foundation",
    title: "Founding Patron",
    affiliation: "Philanthropic Partner",
    category: "supporters",
  },
  {
    id: "m_ks2",
    name: "Pacific Bridge Partners",
    title: "Corporate Supporter",
    affiliation: "Corporate Partner",
    category: "supporters",
  },
];

const SEED_CHAT: ChatMessage[] = [
  {
    id: "c_1",
    channelId: "general",
    authorId: "u_admin",
    authorName: "Academy Administrator",
    text: "Welcome to the AAAAS member channel. Use this space to coordinate ahead of the Annual Summit.",
    time: "2026-05-18T15:00:00.000Z",
  },
  {
    id: "c_2",
    channelId: "general",
    authorId: "u_fellow1",
    authorName: "Dr. Helen Chu",
    text: "Thank you — looking forward to the induction ceremony in D.C.",
    time: "2026-05-18T16:20:00.000Z",
  },
  {
    id: "c_3",
    channelId: "general",
    authorId: "u_fellow2",
    authorName: "David Ahn",
    text: "Happy to help with the Congressional Fellows panel if needed.",
    time: "2026-05-19T09:05:00.000Z",
  },
];

/* ------------------------------------------------------------------ */
/* Initialization                                                       */
/* ------------------------------------------------------------------ */

/** Seed any missing collections. Safe to call repeatedly. */
export function ensureSeeded() {
  if (!isBrowser()) return;
  if (!window.localStorage.getItem(K.users))
    window.localStorage.setItem(K.users, JSON.stringify(SEED_USERS));
  if (!window.localStorage.getItem(K.news))
    window.localStorage.setItem(K.news, JSON.stringify(SEED_NEWS));
  if (!window.localStorage.getItem(K.content))
    window.localStorage.setItem(K.content, JSON.stringify(SEED_CONTENT));
  if (!window.localStorage.getItem(K.members))
    window.localStorage.setItem(K.members, JSON.stringify(SEED_MEMBERS));
  if (!window.localStorage.getItem(K.chat))
    window.localStorage.setItem(K.chat, JSON.stringify(SEED_CHAT));
}

/** Wipe demo data and reseed. */
export function resetDemo() {
  if (!isBrowser()) return;
  Object.values(K).forEach((k) => window.localStorage.removeItem(k));
  ensureSeeded();
  window.dispatchEvent(new Event(STORE_EVENT));
}

/* ------------------------------------------------------------------ */
/* Users                                                                */
/* ------------------------------------------------------------------ */

export function getUsers(): StoredUser[] {
  return read<StoredUser[]>(K.users, SEED_USERS);
}

export function findUserByEmail(email: string): StoredUser | undefined {
  return getUsers().find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase()
  );
}

export function addUser(
  input: Omit<StoredUser, "id" | "onboardedAt">
): { ok: boolean; error?: string; user?: StoredUser } {
  const users = getUsers();
  if (users.some((u) => u.email.toLowerCase() === input.email.toLowerCase())) {
    return { ok: false, error: "An account with that email already exists." };
  }
  const user: StoredUser = {
    ...input,
    id: uid("u"),
    onboardedAt: new Date().toISOString().slice(0, 10),
  };
  write(K.users, [...users, user]);
  return { ok: true, user };
}

/* ------------------------------------------------------------------ */
/* News                                                                 */
/* ------------------------------------------------------------------ */

export function getNews(): NewsPost[] {
  return read<NewsPost[]>(K.news, SEED_NEWS).sort(
    (a, b) => +new Date(b.date) - +new Date(a.date)
  );
}

export function addNews(input: Omit<NewsPost, "id">) {
  write(K.news, [{ ...input, id: uid("n") }, ...getNews()]);
}

export function deleteNews(id: string) {
  write(
    K.news,
    getNews().filter((n) => n.id !== id)
  );
}

/* ------------------------------------------------------------------ */
/* Site content                                                         */
/* ------------------------------------------------------------------ */

export function getContent(): SiteContentState {
  return read<SiteContentState>(K.content, SEED_CONTENT);
}

export function saveContent(content: SiteContentState) {
  write(K.content, content);
}

/* ------------------------------------------------------------------ */
/* Member directory                                                     */
/* ------------------------------------------------------------------ */

export function getMembers(): DirectoryMember[] {
  return read<DirectoryMember[]>(K.members, SEED_MEMBERS);
}

export function getMembersByCategory(cat: MemberCategory): DirectoryMember[] {
  return getMembers().filter((m) => m.category === cat);
}

export function addMember(input: Omit<DirectoryMember, "id">) {
  write(K.members, [...getMembers(), { ...input, id: uid("m") }]);
}

export function deleteMember(id: string) {
  write(
    K.members,
    getMembers().filter((m) => m.id !== id)
  );
}

/* ------------------------------------------------------------------ */
/* Chat                                                                 */
/* ------------------------------------------------------------------ */

export interface ChatChannel {
  id: string;
  name: string;
  type: "group" | "dm";
}

/** Build the channel list visible to a given user: General + a DM per peer. */
export function getChannelsFor(userId: string): ChatChannel[] {
  const peers = getUsers().filter(
    (u) => u.id !== userId && u.role !== "guest"
  );
  return [
    { id: "general", name: "General — All Members", type: "group" },
    ...peers.map((p) => ({
      id: dmChannelId(userId, p.id),
      name: p.name,
      type: "dm" as const,
    })),
  ];
}

export function dmChannelId(a: string, b: string) {
  return "dm:" + [a, b].sort().join("__");
}

export function getMessages(channelId: string): ChatMessage[] {
  return read<ChatMessage[]>(K.chat, SEED_CHAT)
    .filter((m) => m.channelId === channelId)
    .sort((a, b) => +new Date(a.time) - +new Date(b.time));
}

export function sendMessage(
  input: Omit<ChatMessage, "id" | "time">
) {
  const all = read<ChatMessage[]>(K.chat, SEED_CHAT);
  write(K.chat, [
    ...all,
    { ...input, id: uid("c"), time: new Date().toISOString() },
  ]);
}

/* ------------------------------------------------------------------ */
/* Reactivity helper                                                    */
/* ------------------------------------------------------------------ */

export { STORE_EVENT };
