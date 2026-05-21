/**
 * Static reference content for the AAAAS site.
 * Content the Admin can edit at runtime (mission text, founder bios, news,
 * fellows, members) is seeded from here into the localStorage store — see
 * lib/store.ts. These objects are the defaults / fallbacks.
 */

/* ------------------------------------------------------------------ */
/* Site copy (mission / about) — editable by Admin                     */
/* ------------------------------------------------------------------ */

export const siteContent = {
  tagline: "Where Excellence Is Recognized. Where Legacy Is Established.",
  missionStatement:
    "The Asian American Academy of Arts and Sciences (AAAAS) is the premier honoring society dedicated to celebrating the excellence of Asian Americans and Pacific Islanders across the arts, sciences, humanities, professions, and public service. We unite distinguished leaders, rising scholars, and emerging innovators into a national leadership nexus through recognition, mentorship, and civic engagement.",
  aboutAAAAS:
    "AAAAS exists to honor achievement at the highest levels and to build a durable pipeline of leadership for the next generation. We connect accomplished Fellows with high school students and early-career professionals, creating direct mentorship between those who have shaped American institutions and those who will. Through our Annual Summit, Summer Academies, and Congressional Fellows program, we advance the visibility, influence, and leadership of Asian Americans in American society.",
  foundersIntro:
    "AAAAS was founded by a coalition of leaders from academia, finance, law, and public service who share a commitment to recognizing AAPI excellence and investing in the next generation. Together they set the academic standards, governance, and mission of the Academy.",
};

/* ------------------------------------------------------------------ */
/* Founders & advisor                                                  */
/* ------------------------------------------------------------------ */

export interface Person {
  name: string;
  role: string;
  affiliation: string;
  image?: string;
  description: string;
}

export const cofounders: Person[] = [
  {
    name: "X. Edward Guo",
    role: "Co-Founder",
    affiliation: "Columbia University",
    description:
      "Honoring excellence and championing Asian American leadership across academic and public spheres.",
  },
  {
    name: "Mei Gao",
    role: "Co-Founder",
    affiliation: "IDG Capital",
    description:
      "Driving strategic growth and supporting the next generation of Asian American innovators and leaders.",
  },
  {
    name: "Kam Leong",
    role: "Co-Founder",
    affiliation: "Columbia University",
    description:
      "Advancing the visibility and influence of Asian Americans in the sciences and national institutions.",
  },
  {
    name: "Jay Liang",
    role: "Co-Founder",
    affiliation: "UCA PAC",
    description:
      "Elevating Asian American representation in civic engagement, public service, and national governance.",
  },
  {
    name: "Lei Carol Liang",
    role: "Co-Founder",
    affiliation: "JPM Chase",
    description:
      "Connecting distinguished leaders and fortifying the financial sustainability of the Asian American community.",
  },
  {
    name: "Catherine Pan",
    role: "Co-Founder",
    affiliation: "Dorsey & Whitney LLP",
    description:
      "Establishing a premier platform for Asian American public leadership and professional excellence.",
  },
  {
    name: "Sally Shi",
    role: "Co-Founder",
    affiliation: "ScalableVision Capital",
    description:
      "Perpetuating AAPI leadership and mentorship through strategic alliances and youth development.",
  },
];

export const advisors: Person[] = [
  {
    name: "Advisory Council",
    role: "Senior Advisor",
    affiliation: "AAAAS",
    description:
      "Our Advisory Council brings senior counsel from higher education, public policy, and industry to guide the Academy's standards and long-term strategy. (Placeholder — replace with advisor profiles.)",
  },
];

/* ------------------------------------------------------------------ */
/* Inaugural Fellows — placeholder roster, editable by Admin            */
/* ------------------------------------------------------------------ */

export interface Fellow {
  name: string;
  discipline: string;
  title: string;
  year: string;
}

export const inauguralFellows: Fellow[] = [
  { name: "Dr. Helen Chu", discipline: "Sciences", title: "Professor of Medicine", year: "2026" },
  { name: "David Ahn", discipline: "Public Service", title: "Former Deputy Assistant Secretary", year: "2026" },
  { name: "Grace Tanaka", discipline: "Arts", title: "Composer & Conductor", year: "2026" },
  { name: "Dr. Raymond Park", discipline: "Sciences", title: "Director, Materials Research Lab", year: "2026" },
  { name: "Lillian Vo", discipline: "Business", title: "Founder & Chief Executive", year: "2026" },
  { name: "Hon. Michael Sato", discipline: "Public Service", title: "State Supreme Court Justice", year: "2026" },
  { name: "Dr. Priya Nair", discipline: "Humanities", title: "Chair of American Studies", year: "2026" },
  { name: "Anthony Lim", discipline: "Arts", title: "Documentary Filmmaker", year: "2026" },
];

/* ------------------------------------------------------------------ */
/* Programs                                                             */
/* ------------------------------------------------------------------ */

export interface SummerProgram {
  title: string;
  partner: string;
  status: "Open" | "Upcoming";
  audience: string;
  focus: string[];
  description: string;
}

export const summerPrograms: SummerProgram[] = [
  {
    title: "Stanford Summer Academy for Entrepreneurship",
    partner: "Stanford University",
    status: "Open",
    audience: "High School Students",
    focus: ["Entrepreneurship", "Venture & Innovation", "Founder Mentorship"],
    description:
      "An immersive residential program hosted in partnership with Stanford University, introducing high-achieving high school students to entrepreneurship, venture building, and innovation. Students learn directly from founders, investors, and AAAAS Fellows, and complete a capstone venture project.",
  },
  {
    title: "Columbia High School Program for Leadership & Liberal Arts",
    partner: "Columbia University",
    status: "Upcoming",
    audience: "High School Students",
    focus: ["Leadership Development", "Liberal Arts", "Civic & Cultural Education"],
    description:
      "A forthcoming summer academy in partnership with Columbia University, centered on leadership development and the liberal arts. The program combines seminars in history, writing, and the humanities with leadership training and mentorship from distinguished Fellows. Enrollment details to be announced.",
  },
];

export interface Program {
  title: string;
  audience: string;
  description: string;
  outcomes: string[];
}

export const congressionalFellows: Program = {
  title: "Congressional Fellows Program",
  audience: "Young Professionals & Early-Career Leaders",
  description:
    "A direct pipeline connecting rising Asian American leaders with established political leaders. The program provides the mentorship, network, and platform necessary to strengthen Asian American representation in public service and national governance.",
  outcomes: [
    "Civic Engagement",
    "Public Policy Mentorship",
    "Direct Governance Experience",
  ],
};

/* ------------------------------------------------------------------ */
/* Annual Summit                                                        */
/* ------------------------------------------------------------------ */

export const summit = {
  name: "AAAAS Annual Summit",
  edition: "Inaugural Summit — 2026",
  location: "Washington, D.C.",
  summary:
    "The Annual Summit is the centerpiece of the AAAAS calendar — a national convening where the year's class of Fellows is formally inducted. The Summit unites distinguished leaders, Summer Academy and Congressional Fellows alumni, and key supporters for two days of recognition, dialogue, and connection.",
  highlights: [
    {
      title: "Induction of Fellows",
      detail:
        "The formal induction ceremony recognizing the incoming class of Fellows for extraordinary achievement and leadership.",
    },
    {
      title: "Leadership Dialogues",
      detail:
        "Plenary conversations on the arts, sciences, public service, and the future of AAPI leadership in America.",
    },
    {
      title: "Cross-Generational Connection",
      detail:
        "Programming that connects Fellows directly with Summer Academy students and Congressional Fellows alumni.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* FAQ                                                                  */
/* ------------------------------------------------------------------ */

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "What is the mission of AAAAS?",
    answer:
      "To honor excellence, unite leadership, and elevate Asian American public impact across the arts, sciences, humanities, business, and public life.",
  },
  {
    question: "Who is eligible to become a Fellow?",
    answer:
      "Fellows are high-profile Asian American leaders—prominent scholars, artists, public servants, and innovators—recognized for extraordinary achievements and a commitment to shaping the future of the United States.",
  },
  {
    question: "How does the Academy support younger generations?",
    answer:
      "Through a feeder system of mentorship — the Summer Academies for high school students and the Congressional Fellows program for young professionals — connecting them directly with visionary leaders.",
  },
];
