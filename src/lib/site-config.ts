export type CurrencyCode = "INR" | "USD";

export const STUDIO_CONFIG = {
  name: "Lirox Studio",
  brandLine1: "LIROX",
  brandLine2: "STUDIO",
  atelierTag: "Independent Software Development",
  label: "Independent Software Development · India & worldwide",
  positioning:
    "Thoughtfully designed websites and software, built around the way businesses work.",
  legalName: "Lirox Studio",
  founderName: "Kunal Sabale",
  founderRole: "Founder & software developer",
  email: process.env.NEXT_PUBLIC_STUDIO_EMAIL || "workk.1026@gmail.com",
  whatsappNumber: (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919137426363"
  ).replace(/[^\d]/g, ""),
  whatsappDisplay: "+91 9137426363",
  defaultWhatsAppMessage:
    "Hello Lirox Studio, I'm interested in discussing a project.",
  githubUsername: "Kunal-sabale10",
  githubUrl:
    process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/Kunal-sabale10",
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  location: "India · Working across time zones",
  responseTime: "within one working day",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://liroxstudio.dev",
} as const;

export function buildWhatsAppUrl(
  message: string = STUDIO_CONFIG.defaultWhatsAppMessage
): string {
  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SERVICE_OPTIONS = [
  "Website development",
  "Website redesign",
  "CRM development",
  "Call center software",
  "Custom applications",
  "SaaS products",
  "Business automation",
  "SaaS development",
  "Other requirements",
  "Business Website",
  "Website Redesign",
  "CRM Software",
  "Call Center Software",
  "Custom Web Application",
  "SaaS Product",
  "Business Automation",
  "Other",
] as const;

export const PRIMARY_SERVICE_OPTIONS = [
  "Website development",
  "Website redesign",
  "CRM development",
  "Call center software",
  "Custom applications",
  "SaaS products",
  "Business automation",
  "Other requirements",
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export const FEATURE_CATALOG = [
  "Enquiry form & alerts",
  "Lead pipeline & follow-ups",
  "Call queue & notes",
  "Online booking or orders",
  "Client status portal",
  "Email / WhatsApp reminders",
  "Payments & invoicing",
  "Reports & CSV export",
  "Team roles & permissions",
  "API & webhook sync",
] as const;

export const BUDGET_OPTIONS_BY_CURRENCY: Record<
  CurrencyCode,
  Array<{ value: string; label: string; hint: string }>
> = {
  INR: [
    { value: "Under ₹20,000", label: "Under ₹20,000", hint: "Focused page or targeted redesign" },
    { value: "₹20,000–₹50,000", label: "₹20,000 – ₹50,000", hint: "Business website, redesign, or ordering flow" },
    { value: "₹50,000–₹1,25,000", label: "₹50,000 – ₹1,25,000", hint: "Custom CRM, dashboard, or internal tool" },
    { value: "₹1,25,000+", label: "₹1,25,000+", hint: "Call center software, web app, or SaaS product" },
    { value: "Open to discussing", label: "Not sure yet", hint: "Describe the requirement and I'll scope a range" },
  ],
  USD: [
    { value: "Under $1,000", label: "Under $1,000", hint: "Focused page or targeted redesign" },
    { value: "$1,000–$3,500", label: "$1,000 – $3,500", hint: "Business website, redesign, or booking flow" },
    { value: "$3,500–$8,500", label: "$3,500 – $8,500", hint: "Custom CRM, dashboard, or operations tool" },
    { value: "$8,500+", label: "$8,500+", hint: "Call center software, web app, or SaaS product" },
    { value: "Open to discussing", label: "Not sure yet", hint: "Describe the requirement and I'll scope a range" },
  ],
};

export const ALL_ALLOWED_BUDGETS = [
  ...BUDGET_OPTIONS_BY_CURRENCY.INR.map((b) => b.value),
  ...BUDGET_OPTIONS_BY_CURRENCY.USD.map((b) => b.value),
  "Not sure yet — let's discuss",
  "Under ₹15,000",
  "₹15,000–₹50,000",
  "₹50,000–₹1,00,000",
  "₹1,00,000+",
  "Need a consultation",
] as const;

export const TIMELINE_OPTIONS = [
  { value: "urgent", label: "Soon (2–4 weeks)" },
  { value: "1_month", label: "1–2 months" },
  { value: "2_3_months", label: "2–4 months" },
  { value: "flexible", label: "Flexible / planning" },
] as const;

export const LEAD_STATUS_META = {
  new: {
    label: "Received",
    shortLabel: "New",
    description: "Logged and waiting for review.",
    badgeClass: "bg-[#e8eef3] text-[#27445d] border-[#27445d]/20",
    dotClass: "bg-[#27445d]",
    stepIndex: 0,
  },
  reviewing: {
    label: "In review",
    shortLabel: "Reviewing",
    description: "Reading through requirements and questions.",
    badgeClass: "bg-[#f4e9e4] text-[#8c4527] border-[#8c4527]/25",
    dotClass: "bg-[#8c4527]",
    stepIndex: 1,
  },
  proposal_sent: {
    label: "Quote sent",
    shortLabel: "Quoted",
    description: "Written scope, schedule, and quote shared.",
    badgeClass: "bg-[#edeae3] text-[#161614] border-[#161614]/20",
    dotClass: "bg-[#161614]",
    stepIndex: 2,
  },
  in_progress: {
    label: "In development",
    shortLabel: "Building",
    description: "Active build with staging links shared regularly.",
    badgeClass: "bg-[#182d26] text-[#f7f5f0] border-[#182d26]",
    dotClass: "bg-[#f7f5f0]",
    stepIndex: 3,
  },
  won: {
    label: "Delivered",
    shortLabel: "Delivered",
    description: "Launched and handed over with source code.",
    badgeClass: "bg-[#e5eee9] text-[#1f533c] border-[#1f533c]/25",
    dotClass: "bg-[#1f533c]",
    stepIndex: 4,
  },
  closed: {
    label: "Closed",
    shortLabel: "Closed",
    description: "Archived. Reach out anytime to reopen.",
    badgeClass: "bg-[#edeae3] text-[#5e5c57] border-[#161614]/15",
    dotClass: "bg-[#66645e]",
    stepIndex: 4,
  },
} as const;

export type LeadStatus = keyof typeof LEAD_STATUS_META;

export interface ServiceIndexItem {
  id: "websites" | "crm" | "applications";
  index: string;
  discipline: string;
  title: string;
  shortDesc: string;
  service: ServiceOption;
  pathways: Array<{ label: string; service: ServiceOption }>;
}

export const SERVICE_INDEX: ServiceIndexItem[] = [
  {
    id: "websites",
    index: "01",
    discipline: "Web architecture",
    title: "Websites and redesigns",
    shortDesc:
      "Editorial business websites, focused landing pages, and redesigns built to read clearly, load quickly on mobile networks, and bring in genuine enquiries.",
    service: "Website development",
    pathways: [
      { label: "Website projects", service: "Website development" },
      { label: "Website redesign", service: "Website redesign" },
    ],
  },
  {
    id: "crm",
    index: "02",
    discipline: "Operations systems",
    title: "CRM and call center software",
    shortDesc:
      "Custom lead pipelines, follow-up queues, callback desks, and team dashboards organized around how your staff actually manage enquiries and phone calls.",
    service: "CRM development",
    pathways: [
      { label: "CRM development", service: "CRM development" },
      { label: "Call center software", service: "Call center software" },
    ],
  },
  {
    id: "applications",
    index: "03",
    discipline: "Product engineering",
    title: "Custom software, SaaS and automation",
    shortDesc:
      "Internal web applications, customer portals, SaaS products, and workflow automation that replace manual spreadsheet copying and scattered chat updates.",
    service: "Custom applications",
    pathways: [
      { label: "Custom applications", service: "Custom applications" },
      { label: "SaaS products", service: "SaaS products" },
      { label: "Business automation", service: "Business automation" },
    ],
  },
];

export interface WorkProject {
  slug: string;
  index: string;
  title: string;
  category: string;
  status: "Live" | "Prototype" | "Concept";
  statusDetail: string;
  year: string;
  service: ServiceOption;
  summary: string;
  functionality: string[];
  problem: string;
  approach: string;
  stack: string[];
  note: string;
  liveRoute?: string;
}

export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: "enquiry-pipeline-system",
    index: "01",
    title: "Enquiry pipeline and tracking desk",
    category: "CRM & web software",
    status: "Live",
    statusDetail: "Running inside this site",
    year: "2026",
    service: "CRM development",
    summary:
      "The complete intake wizard, Supabase PostgreSQL database layer, client status portal (/track), and protected admin console (/admin) powering this studio site.",
    functionality: [
      "Multi-step enquiry form with Zod validation",
      "Rate limiting, timing check, and honeypot trap",
      "Client self-serve status lookup with reference ID",
      "Authenticated admin desk with CSV export & notes",
    ],
    problem:
      "Service website enquiries usually disappear into an inbox where messages get buried and prospects have no visibility into whether anyone read their brief.",
    approach:
      "Wired validated server routes over PostgreSQL Row Level Security with unique reference IDs, audit events, HMAC-signed HttpOnly admin cookies, and optional email notifications.",
    stack: [
      "Next.js App Router & TypeScript",
      "Supabase PostgreSQL (RLS)",
      "Zod & sliding-window rate limiter",
      "HMAC-signed HttpOnly session",
    ],
    note: "Live working code inside this repository. Submit a brief below or inspect /track directly.",
    liveRoute: "/track",
  },
  {
    slug: "anagh-consultancy",
    index: "02",
    title: "Anagh Consultancy",
    category: "Advisory website",
    status: "Concept",
    statusDetail: "Structural website concept",
    year: "2026",
    service: "Website development",
    summary:
      "An editorial advisory website organized around plain practice descriptions, calm typographic hierarchy, and a direct route to schedule a consultation.",
    functionality: [
      "Practice-area index with clear reading rhythm",
      "Desktop and mobile-first responsive layouts",
      "Direct enquiry pathway without pop-up clutter",
    ],
    problem:
      "Consultancy websites frequently obscure what the firm actually handles beneath bloated menus and vague corporate slogans.",
    approach:
      "Drafted an asymmetric editorial layout combining measured serif headlines, indexed practice chapters, and a straightforward booking action.",
    stack: ["Next.js & TypeScript", "Tailwind CSS grid", "Accessible forms"],
    note: "Concept layout demonstrating consultancy site structure. No fabricated client outcomes or testimonials are attached.",
  },
  {
    slug: "business-crm-call-desk",
    index: "03",
    title: "Sales CRM & call queue desk",
    category: "Operations software",
    status: "Prototype",
    statusDetail: "Interactive sample workspace",
    year: "2026",
    service: "Call center software",
    summary:
      "A focused operations desk bringing lead stages, follow-up notes, a live call timer, and a callback queue together in one calm interface.",
    functionality: [
      "Filterable leads, follow-ups, and call queue tabs",
      "Inline stage updates with live summary counts",
      "Editable follow-up notes stored per record",
      "Working call timer toggle for callback tracking",
    ],
    problem:
      "Teams handling daily phone enquiries lose follow-ups when call logs, customer notes, and callback dates are split across sheets and chat apps.",
    approach:
      "Structured daily queues, record inspection, and note saving on a single split screen built for keyboard clarity and rapid scanning.",
    stack: ["React & TypeScript", "State-driven split workbench", "Supabase-ready schema"],
    note: "Interactive prototype populated strictly with clearly labeled sample records. Try it directly in § 03 below.",
  },
  {
    slug: "genchat",
    index: "04",
    title: "GenChat",
    category: "Custom web application",
    status: "Prototype",
    statusDetail: "Local interactive composer",
    year: "2026",
    service: "Custom applications",
    summary:
      "A restrained conversational web interface designed for structured prompt threads and readable replies, free from noisy overlapping toolbars.",
    functionality: [
      "Keyboard-friendly message composer",
      "Clear visual separation between prompts and replies",
      "Streaming-ready thread state structure",
    ],
    problem:
      "Many chat tools pack settings, panels, and visual distractions around the conversation itself, breaking reading focus.",
    approach:
      "Prioritized message measure, crisp spacing, and a minimal composer ready to wire directly to any server LLM or support API.",
    stack: ["React & TypeScript", "Accessible form composer", "Streaming-ready API layer"],
    note: "Interactive prototype running local mock replies so it functions without external API credentials.",
  },
  {
    slug: "student-os",
    index: "05",
    title: "Student OS",
    category: "Workspace application",
    status: "Prototype",
    statusDetail: "Academic workflow concept",
    year: "2026",
    service: "SaaS products",
    summary:
      "A quiet personal workspace for students combining course schedules, assignment deadlines, lecture notes, and weekly focus blocks without gamified clutter.",
    functionality: [
      "Weekly timetable paired with upcoming deadlines",
      "Course-tagged task checkoffs & priority cues",
      "Distraction-free note capture panel",
    ],
    problem:
      "Students typically juggle timetables, submission portals, PDF folders, and note apps across four or five disconnected tools.",
    approach:
      "Grouped daily classes, pending coursework, and quick capture onto one printable-calm workspace built around real semester rhythm.",
    stack: ["Next.js & TypeScript", "Structured relational layout", "Keyboard-first interactions"],
    note: "Interactive prototype populated with sample course items to demonstrate workflow layout and hierarchy.",
  },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discovery note or call",
    detail: "Share what isn't working or what you want to launch — via the brief form, email, WhatsApp, or a short call.",
    output: "Brief & open questions",
  },
  {
    num: "02",
    title: "Scope & written quote",
    detail: "Before coding starts, I send an itemized list of pages or features, realistic dates, and a clear quote in INR or USD.",
    output: "Fixed scope & quote",
  },
  {
    num: "03",
    title: "Interface & layout",
    detail: "Key screens are built directly in the browser early so you inspect real typography, spacing, and mobile flow.",
    output: "Clickable preview",
  },
  {
    num: "04",
    title: "Build & integration",
    detail: "Database schema, security rules, forms, automations, and weekly staging links you can test on your own devices.",
    output: "Staging deployment",
  },
  {
    num: "05",
    title: "Launch & handover",
    detail: "Production deployment, domain & SEO checks, full repository ownership, and optional support afterward.",
    output: "Live site & source",
  },
] as const;

export const TECHNOLOGY_GROUPS = [
  {
    index: "T1",
    area: "Interface & web",
    entries: [
      { name: "Next.js & React", note: "Fast server-rendered pages and clean app routing." },
      { name: "TypeScript", note: "Fewer runtime bugs across growing codebases." },
      { name: "Tailwind CSS", note: "Consistent spacing, responsive grids, zero bloat." },
      { name: "Framer Motion & GSAP", note: "Restrained transitions and scroll-linked clarity." },
    ],
  },
  {
    index: "T2",
    area: "Backend & data",
    entries: [
      { name: "Supabase / PostgreSQL", note: "Structured tables, Row Level Security, clean exports." },
      { name: "Next.js Route Handlers", note: "Typed API endpoints with strict input schemas." },
      { name: "Zod validation", note: "Consistent client and server field checks." },
      { name: "HMAC HttpOnly sessions", note: "Simple, tamper-resistant admin authentication." },
    ],
  },
  {
    index: "T3",
    area: "Workflows & alerts",
    entries: [
      { name: "Resend email hooks", note: "Immediate lead notifications with zero inbox lag." },
      { name: "WhatsApp deep links", note: "Frictionless handoff for Indian & mobile-first clients." },
      { name: "CSV export hygiene", note: "Formula-safe spreadsheets ready for sales teams." },
      { name: "Webhooks & REST APIs", note: "Connecting forms, CRMs, billing, and internal tools." },
    ],
  },
  {
    index: "T4",
    area: "Delivery & care",
    entries: [
      { name: "Vercel deployment", note: "Automatic preview links on every build milestone." },
      { name: "SEO & sitemaps", note: "Metadata, Open Graph, robots, and structured routes." },
      { name: "Accessibility basics", note: "Keyboard navigation, contrast checks, reduced motion." },
      { name: "Git source handover", note: "You own the repository and environment setup." },
    ],
  },
] as const;
