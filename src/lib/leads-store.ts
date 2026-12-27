import { promises as fs } from "fs";
import path from "path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { LeadStatus } from "./site-config";
import { generateReferenceId, type CreateLeadInput } from "./validation";

export interface LeadEventRecord {
  id: string;
  leadId: string;
  status: LeadStatus;
  note: string;
  createdAt: string;
}

export interface LeadRecord {
  id: string;
  referenceId: string;
  serviceType: string;
  businessName: string;
  businessType: string;
  projectDetails: string;
  timeline: string;
  budgetRange: string;
  contactName: string;
  email: string;
  phone: string;
  preferredChannel: string;
  status: LeadStatus;
  publicNote: string;
  internalNote: string;
  source: string;
  createdAt: string;
  updatedAt: string;
  events?: LeadEventRecord[];
}

export type StorageBackend = "supabase" | "local-dev-preview";

interface LocalStoreFile {
  leads: LeadRecord[];
}

const LOCAL_STORE_DIR = path.join(process.cwd(), ".data");
const LOCAL_STORE_PATH = path.join(LOCAL_STORE_DIR, "leads.json");

function getSupabaseAdminClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey || url.includes("your-project-ref")) {
    return null;
  }
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function getSupabaseAnonClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey || url.includes("your-project-ref")) {
    return null;
  }
  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function getActiveStorageMode(): {
  configured: boolean;
  mode: StorageBackend | "unconfigured";
} {
  if (getSupabaseAdminClient()) {
    return { configured: true, mode: "supabase" };
  }
  if (process.env.NODE_ENV !== "production") {
    return { configured: true, mode: "local-dev-preview" };
  }
  return { configured: false, mode: "unconfigured" };
}

function mapSupabaseRow(row: Record<string, unknown>): LeadRecord {
  return {
    id: String(row.id),
    referenceId: String(row.reference_id),
    serviceType: String(row.service_type),
    businessName: String(row.business_name),
    businessType: String(row.business_type ?? ""),
    projectDetails: String(row.project_details),
    timeline: String(row.timeline ?? "flexible"),
    budgetRange: String(row.budget_range),
    contactName: String(row.contact_name),
    email: String(row.email),
    phone: String(row.phone),
    preferredChannel: String(row.preferred_channel ?? "whatsapp"),
    status: (String(row.status) as LeadStatus) || "new",
    publicNote: String(row.public_note ?? ""),
    internalNote: String(row.internal_note ?? ""),
    source: String(row.source ?? "website"),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

async function readLocalStore(): Promise<LocalStoreFile> {
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as LocalStoreFile;
    return { leads: Array.isArray(parsed.leads) ? parsed.leads : [] };
  } catch {
    return { leads: [] };
  }
}

async function writeLocalStore(data: LocalStoreFile): Promise<void> {
  await fs.mkdir(LOCAL_STORE_DIR, { recursive: true });
  await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(data, null, 2), "utf8");
}

export async function createLead(
  input: CreateLeadInput
): Promise<{ lead: LeadRecord; storage: StorageBackend }> {
  const referenceId = generateReferenceId();
  const defaultPublicNote =
    "Enquiry received. I will read through your notes and reply within one working day.";
  const kindPrefix =
    input.projectKind === "existing"
      ? "[Existing improvement]\n"
      : "[New project]\n";
  const composedDetails =
    input.features && input.features.length > 0
      ? `${kindPrefix}${input.projectDetails}\n\nRequested capabilities:\n- ${input.features.join("\n- ")}`
      : `${kindPrefix}${input.projectDetails}`;
  const now = new Date().toISOString();

  const supabase = getSupabaseAdminClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("leads")
      .insert({
        reference_id: referenceId,
        service_type: input.serviceType,
        business_name: input.businessName,
        business_type: input.businessType,
        project_details: composedDetails,
        timeline: input.timeline,
        budget_range: input.budgetRange,
        contact_name: input.contactName,
        email: input.email.toLowerCase(),
        phone: input.phone,
        preferred_channel: input.preferredChannel,
        status: "new",
        public_note: defaultPublicNote,
        internal_note: "",
        source: input.source,
      })
      .select("*")
      .single();

    if (error || !data) {
      throw new Error(error?.message || "Failed to save lead in Supabase.");
    }

    const lead = mapSupabaseRow(data as Record<string, unknown>);
    await supabase.from("lead_events").insert({
      lead_id: lead.id,
      status: "new",
      note: defaultPublicNote,
    });

    return { lead, storage: "supabase" };
  }

  // Fallback for anon insert-only if user configured anon key without service role
  const anon = getSupabaseAnonClient();
  if (anon && process.env.NODE_ENV === "production") {
    const { error } = await anon.from("leads").insert({
      reference_id: referenceId,
      service_type: input.serviceType,
      business_name: input.businessName,
      business_type: input.businessType,
      project_details: composedDetails,
      timeline: input.timeline,
      budget_range: input.budgetRange,
      contact_name: input.contactName,
      email: input.email.toLowerCase(),
      phone: input.phone,
      preferred_channel: input.preferredChannel,
      status: "new",
      public_note: defaultPublicNote,
      source: input.source,
    });
    if (error) {
      throw new Error("Unable to store inquiry in database.");
    }
    return {
      lead: {
        id: crypto.randomUUID(),
        referenceId,
        serviceType: input.serviceType,
        businessName: input.businessName,
        businessType: input.businessType,
        projectDetails: composedDetails,
        timeline: input.timeline,
        budgetRange: input.budgetRange,
        contactName: input.contactName,
        email: input.email.toLowerCase(),
        phone: input.phone,
        preferredChannel: input.preferredChannel,
        status: "new",
        publicNote: defaultPublicNote,
        internalNote: "",
        source: input.source,
        createdAt: now,
        updatedAt: now,
      },
      storage: "supabase",
    };
  }

  // Production must never silently drop leads to ephemeral disk
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "SUPABASE_UNCONFIGURED: Configure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY."
    );
  }

  const store = await readLocalStore();
  const id = crypto.randomUUID();
  const lead: LeadRecord = {
    id,
    referenceId,
    serviceType: input.serviceType,
    businessName: input.businessName,
    businessType: input.businessType,
    projectDetails: composedDetails,
    timeline: input.timeline,
    budgetRange: input.budgetRange,
    contactName: input.contactName,
    email: input.email.toLowerCase(),
    phone: input.phone,
    preferredChannel: input.preferredChannel,
    status: "new",
    publicNote: defaultPublicNote,
    internalNote: "",
    source: input.source,
    createdAt: now,
    updatedAt: now,
    events: [
      {
        id: crypto.randomUUID(),
        leadId: id,
        status: "new",
        note: defaultPublicNote,
        createdAt: now,
      },
    ],
  };

  store.leads.unshift(lead);
  await writeLocalStore(store);
  return { lead, storage: "local-dev-preview" };
}

export async function findLeadForTracking(
  referenceId: string,
  email: string
): Promise<{
  lead: Omit<LeadRecord, "internalNote" | "phone"> | null;
  storage: StorageBackend;
}> {
  const normalizedRef = referenceId.trim().toUpperCase();
  const normalizedEmail = email.trim().toLowerCase();

  const supabase = getSupabaseAdminClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("leads")
      .select(
        "id, reference_id, service_type, business_name, business_type, project_details, timeline, budget_range, contact_name, email, preferred_channel, status, public_note, source, created_at, updated_at"
      )
      .eq("reference_id", normalizedRef)
      .ilike("email", normalizedEmail)
      .maybeSingle();

    if (error || !data) {
      return { lead: null, storage: "supabase" };
    }

    const row = data as Record<string, unknown>;
    const { data: eventsData } = await supabase
      .from("lead_events")
      .select("id, lead_id, status, note, created_at")
      .eq("lead_id", String(row.id))
      .order("created_at", { ascending: false });

    const events: LeadEventRecord[] = (eventsData || []).map((ev) => ({
      id: String(ev.id),
      leadId: String(ev.lead_id),
      status: String(ev.status) as LeadStatus,
      note: String(ev.note ?? ""),
      createdAt: String(ev.created_at),
    }));

    return {
      lead: {
        id: String(row.id),
        referenceId: String(row.reference_id),
        serviceType: String(row.service_type),
        businessName: String(row.business_name),
        businessType: String(row.business_type ?? ""),
        projectDetails: String(row.project_details),
        timeline: String(row.timeline ?? "flexible"),
        budgetRange: String(row.budget_range),
        contactName: String(row.contact_name),
        email: String(row.email),
        preferredChannel: String(row.preferred_channel ?? "whatsapp"),
        status: (String(row.status) as LeadStatus) || "new",
        publicNote: String(row.public_note ?? ""),
        source: String(row.source ?? "website"),
        createdAt: String(row.created_at),
        updatedAt: String(row.updated_at),
        events,
      },
      storage: "supabase",
    };
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("SUPABASE_UNCONFIGURED");
  }

  const store = await readLocalStore();
  const match = store.leads.find(
    (l) =>
      l.referenceId.toUpperCase() === normalizedRef &&
      l.email.toLowerCase() === normalizedEmail
  );
  if (!match) {
    return { lead: null, storage: "local-dev-preview" };
  }

  const { internalNote: _internal, phone: _phone, ...publicLead } = match;
  return { lead: publicLead, storage: "local-dev-preview" };
}

export async function listAllLeads(): Promise<{
  leads: LeadRecord[];
  storage: StorageBackend;
}> {
  const supabase = getSupabaseAdminClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);

    if (error) {
      throw new Error(error.message);
    }

    return {
      leads: (data || []).map((row) =>
        mapSupabaseRow(row as Record<string, unknown>)
      ),
      storage: "supabase",
    };
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("SUPABASE_UNCONFIGURED");
  }

  const store = await readLocalStore();
  return { leads: store.leads, storage: "local-dev-preview" };
}

export async function updateLeadById(
  id: string,
  updates: { status?: LeadStatus; publicNote?: string; internalNote?: string }
): Promise<{ lead: LeadRecord | null; storage: StorageBackend }> {
  const supabase = getSupabaseAdminClient();
  if (supabase) {
    const patch: Record<string, unknown> = {};
    if (updates.status !== undefined) patch.status = updates.status;
    if (updates.publicNote !== undefined) patch.public_note = updates.publicNote;
    if (updates.internalNote !== undefined)
      patch.internal_note = updates.internalNote;

    const { data, error } = await supabase
      .from("leads")
      .update(patch)
      .eq("id", id)
      .select("*")
      .maybeSingle();

    if (error || !data) {
      return { lead: null, storage: "supabase" };
    }

    const updated = mapSupabaseRow(data as Record<string, unknown>);
    if (updates.status || updates.publicNote) {
      await supabase.from("lead_events").insert({
        lead_id: updated.id,
        status: updated.status,
        note: updates.publicNote ?? `Status updated to ${updated.status}.`,
      });
    }

    return { lead: updated, storage: "supabase" };
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("SUPABASE_UNCONFIGURED");
  }

  const store = await readLocalStore();
  const idx = store.leads.findIndex((l) => l.id === id);
  if (idx === -1) return { lead: null, storage: "local-dev-preview" };

  const current = store.leads[idx];
  const now = new Date().toISOString();
  const nextStatus = updates.status ?? current.status;
  const nextPublicNote = updates.publicNote ?? current.publicNote;
  const nextInternalNote = updates.internalNote ?? current.internalNote;
  const nextEvents = [...(current.events || [])];

  if (updates.status || updates.publicNote) {
    nextEvents.unshift({
      id: crypto.randomUUID(),
      leadId: current.id,
      status: nextStatus,
      note: updates.publicNote ?? `Status moved to ${nextStatus.replace("_", " ")}.`,
      createdAt: now,
    });
  }

  const updated: LeadRecord = {
    ...current,
    status: nextStatus,
    publicNote: nextPublicNote,
    internalNote: nextInternalNote,
    updatedAt: now,
    events: nextEvents,
  };

  store.leads[idx] = updated;
  await writeLocalStore(store);
  return { lead: updated, storage: "local-dev-preview" };
}
