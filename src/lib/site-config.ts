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
  responseTime: "after reviewing your project notes",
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
    title: "Custom CRM systems",
    shortDesc:
      "Lead tracking, customer pipelines, follow-up reminders, activity history, and team dashboards built around how your business actually manages relationships.",
    service: "CRM development",
    pathways: [
      { label: "CRM development", service: "CRM development" },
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
  demonstrates: string;
  note: string;
  liveRoute?: string;
}

export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: "anagh-consultancy",
    index: "01",
    title: "Anagh Consultancy",
    category: "Business advisory website",
    status: "Concept",
    statusDetail: "Structural website concept",
    year: "2026",
    service: "Website development",
    summary:
      "An advisory website concept with a clear service presentation, practice areas and direct enquiry route.",
    functionality: [
      "Information hierarchy",
      "Clear service navigation",
      "Professional business presentation",
      "Direct enquiry journey",
    ],
    problem:
      "Consultancy websites frequently obscure what the firm actually handles beneath bloated menus and vague corporate slogans.",
    approach:
      "Drafted an asymmetric editorial layout combining measured serif headlines, indexed practice chapters, and a straightforward booking action.",
    stack: ["Next.js & TypeScript", "Tailwind CSS grid", "Accessible forms"],
    demonstrates:
      "How a service business can communicate expertise calmly and guide visitors straight to an enquiry without template clutter.",
    note: "Concept layout demonstrating consultancy site structure. Not presented as a delivered client website.",
    liveRoute: "/work-preview/anagh-consultancy",
  },
  {
    slug: "business-crm-call-desk",
    index: "02",
    title: "Sales CRM & call queue desk",
    category: "Business operations software",
    status: "Prototype",
    statusDetail: "Interactive sample workspace",
    year: "2026",
    service: "CRM development",
    summary:
      "A CRM concept designed to help sales teams manage incoming enquiries, track opportunities, and keep follow-up activity organized.",
    functionality: [
      "Lead queue with live stage tracking",
      "Customer details and editable follow-up notes",
      "Callback queue with built-in call timer",
      "Stage summary and agent activity view",
    ],
    problem:
      "Teams handling daily phone enquiries lose follow-ups when call logs, customer notes, and callback dates are split across sheets and chat apps.",
    approach:
      "Structured daily queues, record inspection, and note saving on a single split screen built for keyboard clarity and rapid scanning.",
    stack: ["React & TypeScript", "Interactive state workflow", "Database-ready structure"],
    demonstrates:
      "How custom CRM software replaces scattered spreadsheets with one calm workspace tailored to real follow-up steps.",
    note: "Interactive prototype populated strictly with clearly labeled sample records.",
  },
  {
    slug: "genchat",
    index: "03",
    title: "GenChat",
    category: "Custom web application",
    status: "Prototype",
    statusDetail: "Local interactive composer",
    year: "2026",
    service: "Custom applications",
    summary:
      "An interface concept for more focused, organized AI-assisted conversations.",
    functionality: [
      "Switchable conversation history and new threads",
      "Structured, readable prompt and reply layout",
      "Working composer with copy-reply and clear controls",
      "API-ready state for server-side model endpoints",
    ],
    problem:
      "Many chat tools pack settings, panels, and visual distractions around the conversation itself, breaking reading focus.",
    approach:
      "Prioritized message measure, crisp spacing, and a minimal composer ready to wire directly to any server LLM or support API.",
    stack: ["React & TypeScript", "Accessible form composer", "API-ready message state"],
    demonstrates:
      "How custom web applications can turn dense workflows into quiet, focused daily tools.",
    note: "Interactive prototype running local mock replies so it functions without external API credentials.",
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
    index: "01",
    area: "Websites & interfaces",
    entries: [
      { name: "Next.js & React", note: "Fast page loads and smooth navigation on phones and desktops." },
      { name: "TypeScript", note: "Reliable code that stays easier to extend as your needs grow." },
      { name: "Tailwind CSS", note: "Consistent layouts, readable spacing, and responsive styling." },
      { name: "Motion & interactions", note: "Subtle transitions that clarify state without slowing pages down." },
    ],
  },
  {
    index: "02",
    area: "Data & security",
    entries: [
      { name: "PostgreSQL & Supabase", note: "Structured customer records, permissions, and clean backups." },
      { name: "Server-side validation", note: "Every enquiry and form field is verified before being saved." },
      { name: "Secure admin sign-in", note: "Private management views kept strictly separate from public pages." },
      { name: "Spam protection", note: "Layered checks that keep fake submissions out of your inbox." },
    ],
  },
  {
    index: "03",
    area: "Communication & workflows",
    entries: [
      { name: "Email notifications", note: "Optional automated alerts when a new customer enquiry arrives." },
      { name: "WhatsApp integration", note: "Direct chat handoff for Indian and mobile-first customers." },
      { name: "Spreadsheet exports", note: "Clean CSV downloads formatted safely for sales follow-up." },
      { name: "Third-party integrations", note: "Connecting forms, CRMs, payments, and existing business tools." },
    ],
  },
  {
    index: "04",
    area: "Launch & handover",
    entries: [
      { name: "Preview deployments", note: "Working staging links so you can review progress before launch." },
      { name: "Search & metadata setup", note: "Clean page titles, descriptions, sitemaps, and social previews." },
      { name: "Accessibility checks", note: "Keyboard support, readable contrast, and reduced-motion respect." },
      { name: "Full source handover", note: "Complete ownership of your repository and deployment setup." },
    ],
  },
] as const;
