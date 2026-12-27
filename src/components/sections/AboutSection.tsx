import React from "react";
import { Github } from "lucide-react";
import { STUDIO_CONFIG } from "@/lib/site-config";
import { SectionHeader } from "@/components/ui/AtelierMarks";

const REPO_ROUTES = [
  { path: "/", role: "Studio index & interactive showcases" },
  { path: "/work/[slug]", role: "5 SSG project dossiers" },
  { path: "/track", role: "Client self-serve enquiry lookup" },
  { path: "/admin", role: "HMAC-protected lead desk & CSV" },
  { path: "/api/leads", role: "Zod-validated intake & spam checks" },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#161614]/12 bg-[#edeae3]/65 py-20 lg:py-28"
    >
      <div className="wrap">
        <SectionHeader
          section="06"
          label="Studio & founder"
          meta={STUDIO_CONFIG.location}
          headingId="about-heading"
          title="One studio, direct with the person designing and building it."
        />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Authentic engineering artifact based on actual repository schema & routes */}
          <figure className="atelier-grid-frame border border-[#161614]/14 bg-white p-2.5 lg:col-span-5">
            <div className="flex aspect-[4/3] flex-col justify-between border border-[#161614]/10 bg-[#f7f5f0] p-4 sm:p-5">
              <div>
                <div className="flex items-center justify-between border-b border-[#161614]/12 pb-2.5">
                  <span className="font-mono text-[10px] text-[#161614]">
                    architecture / live-repo
                  </span>
                  <span className="bg-[#e5eee9] px-1.5 py-0.5 font-mono text-[9.5px] text-[#1f533c]">
                    Verified routes
                  </span>
                </div>

                <ul className="mt-3 divide-y divide-[#161614]/8 text-[11.5px]">
                  {REPO_ROUTES.map((r) => (
                    <li
                      key={r.path}
                      className="flex items-baseline justify-between gap-3 py-1.5"
                    >
                      <span className="shrink-0 font-mono text-[10.5px] text-[#182d26]">
                        {r.path}
                      </span>
                      <span className="truncate text-right text-[11px] text-[#4d4c47]">
                        {r.role}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-3 border-t border-[#161614]/12 pt-3">
                <p className="font-mono text-[9.5px] text-[#9c4a2d]">
                  supabase/schema.sql
                </p>
                <pre className="mt-1 overflow-x-auto bg-[#182d26] px-3 py-2 font-mono text-[9.5px] leading-[1.55] text-[#e5ece9]">
{`table leads (reference_id, service_type, status)
table lead_events (lead_id, status, note)
rls: anon & authenticated revoked`}
                </pre>
              </div>
            </div>
            <figcaption className="flex items-center justify-between px-1 pt-2.5 font-mono text-[10.5px] text-[#66645e]">
              <span>Actual schema & routes running this site</span>
              <span>Fig. 02</span>
            </figcaption>
          </figure>

          <div className="lg:col-span-7">
            <p className="max-w-[54ch] text-[19px] font-normal leading-[1.52] tracking-[-0.012em] text-[#161614]">
              {STUDIO_CONFIG.name} is a founder-led independent software
              development studio run by {STUDIO_CONFIG.founderName}.
            </p>
            <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.66] text-[#4d4c47]">
              You speak directly with the founder and developer building your
              website, CRM system, or custom web application. We agree on a
              written scope and quote before starting, and deliver clean code
              you own outright.
            </p>

            <div className="mt-6">
              <a
                href={STUDIO_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-rule-link inline-flex items-center gap-2 font-mono text-[11.5px] text-[#182d26]"
              >
                <Github className="h-3.5 w-3.5" />
                github.com/{STUDIO_CONFIG.githubUsername}
              </a>
            </div>

            <div className="mt-9 grid gap-6 border-t border-[#161614]/14 pt-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[10.5px] text-[#9c4a2d]">
                  Indian businesses
                </p>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#4d4c47]">
                  Direct WhatsApp coordination, INR quotes, and practical setup
                  for service websites, ordering flows, and lead/call CRMs.
                </p>
              </div>
              <div>
                <p className="font-mono text-[10.5px] text-[#9c4a2d]">
                  International teams
                </p>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#4d4c47]">
                  Structured email and async preview links, fixed USD quotes,
                  and scheduled overlap calls across time zones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
