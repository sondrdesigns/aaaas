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
    "AAAAS exists to honor achievement at the highest levels and to build a durable pipeline of leadership for the next generation. We connect accomplished Fellows with high school students and early-career professionals, creating direct mentorship between those who have shaped American institutions and those who will. Through our Annual Summit, Summer Academy, and Congressional Fellows D.C. internship program, we advance the visibility, influence, and leadership of Asian Americans in American society.",
  foundersIntro:
    "AAAAS was founded by a coalition of leaders from academia, finance, law, and public service who share a commitment to recognizing AAPI excellence and investing in the next generation. Together they set the academic standards, governance, and mission of the Academy.",
};

/* ------------------------------------------------------------------ */
/* Founders & advisor                                                  */
/* ------------------------------------------------------------------ */

export interface Person {
  name: string;
  role: string;
  credentials?: string;
  affiliation: string;
  image?: string;
  description: string;
}

/**
 * Founders and advisor, in display order. Bios come from the founders' email
 * review (Dec 2026). A blank description renders "Biography coming soon".
 * Add `image: "/founders/<file>.jpg"` once a headshot is in /public.
 */
export const cofounders: Person[] = [
  {
    name: "X. Edward Guo",
    credentials: "PhD",
    role: "Founder",
    affiliation: "Columbia University",
    description:
      "X. Edward Guo is the Founder of AAAAS and the Stanley Dicker Professor of Biomedical Engineering and Professor of Medical Sciences (in Medicine) at Columbia University, where he has directed the Bone Bioengineering Laboratory since 1997. He served as Chair of Columbia's Department of Biomedical Engineering from 2017 to 2023, and was the founding President of the Columbia University Asian Faculty Association. His research in bone biomechanics, mechanobiology, and bone imaging has earned him election as a Fellow of AIMBE, ASME, BMES, ASBMR, and ORS. A builder of professional communities, he co-founded the journal Cellular and Molecular Bioengineering and has served as President of the International Chinese Musculoskeletal Research Society, the World Association for Chinese Biomedical Engineers, and the Asian American Academy of Science and Engineering. As Founder of AAAAS, he guides the Academy's mission, founding structure, and long-term vision of honoring Asian American excellence and cultivating the next generation of AAPI leaders.",
  },
  {
    name: "Kam Leong",
    credentials: "PhD",
    role: "Co-Founder",
    affiliation: "Columbia University",
    description:
      "Kam W. Leong is a Co-Founder of AAAAS and the Samuel Y. Sheng Professor of Biomedical Engineering in Systems Biology at Columbia University. His research explores how cell-biomaterial interactions can be harnessed for therapeutic applications. Over more than three decades, his work has advanced biomaterials, drug delivery, gene therapy, gene editing, and nanomedicine. He is an elected member of the National Academy of Engineering, National Academy of Medicine, and National Academy of Inventors. At AAAAS, Dr. Leong brings distinguished scientific leadership and a commitment to advancing Asian American excellence in science, engineering, and innovation.",
  },
  {
    name: "Mei Gao",
    credentials: "CFA",
    role: "Co-Founder",
    affiliation: "IDG Capital",
    description:
      "Mei Gao is a Co-Founder of AAAAS and a global investment leader. She is a Partner and Portfolio Manager at IDG Capital, where she focuses on cross-border investments. She serves on the CFA Institute Board of Governors and brings extensive experience in portfolio management, governance, and institutional leadership. Her background includes senior leadership roles in investment management, hedge funds, alternative assets, and global markets. At AAAAS, Mei helps strengthen the Academy's platform for recognizing excellence, connecting cross-sector leaders, and mentoring future AAPI leaders.",
  },
  {
    name: "Sally Shi",
    credentials: "",
    role: "Co-Founder",
    affiliation: "ScalableVision Capital",
    description:
      "Sally Shi is a Co-Founder of AAAAS and a financial leader with deep engagement in education, philanthropy, and community service. She co-founded ScalableVision Capital and serves as its Chief Investment Officer, and she was previously a Managing Director of Investments with Oppenheimer & Co. She has been honored by China Institute as one of 12 Outstanding Asian American Women for her impact on the Bay Area AAPI community. Sally brings a strong commitment to youth leadership and educational programming, including work connected to the Stanford/Silicon Valley Summer Academy. At AAAAS, she helps advance mentorship and next-generation leadership initiatives that support the Academy's long-term mission.",
  },
  {
    name: "Catherine Pan",
    credentials: "",
    role: "Co-Founder",
    affiliation: "Dorsey & Whitney LLP",
    description:
      "Catherine Pan is a Co-Founder of AAAAS and a senior legal and business leader. Professionally, Catherine X. Pan-Giordano is a Partner and Corporate Group Head in Dorsey & Whitney's New York office. She chairs the firm's U.S.-China Practice and serves on the firm's Management Committee. At AAAAS, she brings legal, governance, and civic leadership experience to the Academy's effort to elevate Asian American excellence across sectors. She helps strengthen AAAAS's national reach, public credibility, and capacity to connect leaders in business, law, public service, and culture.",
  },
  {
    name: "Jay Liang",
    credentials: "",
    role: "Co-Founder",
    affiliation: "GSR Matrix Fund",
    description:
      "Jay Liang is a Co-Founder of AAAAS and an early contributor to the Academy's leadership outreach and inaugural fellow strategy. He is a financial professional and entrepreneur whose work spans private equity, venture capital, hedge funds, and cross-border investment. Public materials identify him as Founder and Managing Partner of GSR Matrix Fund, Partner of GSR Capital Group, and founder of OES Capital Group. For AAAAS, Jay helps cultivate relationships with leaders in business, philanthropy, and public life. His role supports the Academy's effort to build a national platform for recognition, mentorship, and intergenerational AAPI leadership.",
  },
  {
    name: "Lei Carol Liang",
    credentials: "",
    role: "Co-Founder",
    affiliation: "JPM Chase",
    description:
      "",
  },
  {
    name: "Lan Cai",
    credentials: "CFA",
    role: "Advisor",
    affiliation: "The Pension Boards-United Church of Christ",
    description:
      "Lan Cai serves as an Advisor to AAAAS and brings deep institutional investment expertise to the Academy. She is Chief Investment Officer for The Pension Boards-United Church of Christ, Inc., and her team also serves as outsourced Chief Investment Officer for United Church Funds. She joined the Pension Boards in 2015 from Millennium, where she was Managing Director and Portfolio Manager, and previously served as Partner and Head Portfolio Manager at PineBridge Investments. Her background in asset allocation, portfolio management, governance, and nonprofit leadership helps inform AAAAS's long-term strategy and stewardship. As an advisor, Lan supports the Academy's growth as a credible national platform for Asian American excellence and leadership.",
  },
];

export const advisors: Person[] = [];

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

/**
 * Link to the Columbia program page. Fill this in once the URL is final;
 * while it is "#" the button is a placeholder that stays on the page. Set to "" to show "Coming soon" instead.
 */
export const columbiaProgramUrl = "#"; // PLACEHOLDER: replace with the real Columbia program URL

export interface SummerProgram {
  title: string;
  partner: string;
  audience: string;
  focus: string[];
  description: string;
  /** Facts not yet confirmed. Rendered as "Coming soon". */
  details: { label: string; value?: string }[];
}

export const summerPrograms: SummerProgram[] = [
  {
    title: "Columbia High School Program for Leadership & Liberal Arts",
    partner: "Columbia University",
    audience: "High school students",
    focus: ["Leadership development", "Liberal arts", "Civic and cultural education"],
    description:
      "A summer academy with Columbia University, centered on leadership development and the liberal arts. The program pairs seminars in history, writing, and the humanities with leadership training and mentorship from AAAAS Fellows.",
    details: [
      { label: "Dates" },
      { label: "Format" },
      { label: "Eligibility" },
      { label: "Tuition and aid" },
      { label: "Application deadline" },
    ],
  },
];

export interface Program {
  title: string;
  audience: string;
  description: string;
  outcomes: string[];
  details: { label: string; value?: string }[];
}

export const congressionalFellows: Program = {
  title: "Congressional Fellows: D.C. Internship Program",
  audience: "Young professionals and early-career leaders",
  description:
    "A D.C. internship program that places rising Asian American leaders alongside established political leaders. Fellows gain the mentorship, network, and firsthand experience of public service in the nation's capital.",
  outcomes: [
    "Civic engagement",
    "Public policy mentorship",
    "Direct governance experience",
  ],
  details: [
    { label: "Dates" },
    { label: "Placements" },
    { label: "Eligibility" },
    { label: "Stipend and housing" },
    { label: "Application deadline" },
  ],
};

/* ------------------------------------------------------------------ */
/* Annual Summit                                                        */
/* ------------------------------------------------------------------ */

export const summit = {
  name: "AAAAS Annual Summit",
  edition: "Inaugural Summit",
  location: "Washington, D.C.",
  /** Date not confirmed; shown as "Coming soon". */
  date: "",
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
      "Through a feeder system of mentorship — the Summer Academy for high school students and the Congressional Fellows D.C. internship program for young professionals — connecting them directly with visionary leaders.",
  },
];
