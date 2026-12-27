import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { WORK_PROJECTS } from "@/lib/site-config";
import { CurrencyProvider } from "@/components/providers/CurrencyProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StatusTag } from "@/components/ui/AtelierMarks";

export function generateStaticParams() {
  return WORK_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const currentIdx = WORK_PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject = WORK_PROJECTS[(currentIdx + 1) % WORK_PROJECTS.length];

  return (
    <CurrencyProvider>
      <Navbar />
      <main id="main-content" className="bg-[#f7f5f0]">
        <article className="wrap py-14 md:py-20 lg:py-24">
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#4d4c47] hover:text-[#161614]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to selected work
          </Link>

          <div className="mt-8 grid gap-10 border-b border-[#161614]/12 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] text-[#9c4a2d]">
                  № {project.index}
                </span>
                <span className="font-mono text-[11px] text-[#66645e]">
                  {project.category} · {project.year}
                </span>
                <StatusTag status={project.status} />
              </div>
              <h1 className="mt-4 max-w-[22ch] text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.12] tracking-[-0.026em] text-[#161614]">
                {project.title}
              </h1>
              <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.64] text-[#4d4c47]">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              {project.liveRoute && (
                <Link
                  href={project.liveRoute}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[2px] border border-[#161614]/22 bg-white px-4 text-[13.5px] text-[#161614] hover:border-[#182d26]"
                >
                  Open concept preview
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
              <Link
                href={`/?service=${encodeURIComponent(project.service)}#inquire`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#182d26] px-5 text-[13.5px] font-medium text-[#f7f5f0] hover:bg-[#0f1f1a]"
              >
                Discuss similar work
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {project.slug === "anagh-consultancy" && (
            <div className="mt-10 overflow-hidden border border-[#161614]/14 bg-[#faf8f4]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/work/anagh-consultancy.png"
                  alt="Anagh Consultancy business advisory website concept preview"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1320px) 92vw, 1232px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          )}

          <div className="grid gap-12 py-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-7">
              <div>
                <h2 className="font-mono text-[11px] text-[#9c4a2d]">Problem</h2>
                <p className="mt-3 text-[15.5px] leading-[1.68] text-[#161614]">
                  {project.problem}
                </p>
              </div>
              <div>
                <h2 className="font-mono text-[11px] text-[#9c4a2d]">Approach</h2>
                <p className="mt-3 text-[15.5px] leading-[1.68] text-[#4d4c47]">
                  {project.approach}
                </p>
              </div>
              <div>
                <h2 className="font-mono text-[11px] text-[#9c4a2d]">
                  Main functionality
                </h2>
                <ul className="mt-3 space-y-2 text-[14.5px] text-[#161614]">
                  {project.functionality.map((fn) => (
                    <li key={fn} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-[#9c4a2d]">—</span>
                      <span>{fn}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-mono text-[11px] text-[#9c4a2d]">
                  What this demonstrates
                </h2>
                <p className="mt-3 text-[15px] leading-[1.68] text-[#484742]">
                  {project.demonstrates}
                </p>
              </div>
              <div className="border-l-2 border-[#182d26] bg-[#edeae3] p-5 text-[13.5px] leading-relaxed text-[#4d4c47]">
                <span className="font-medium text-[#161614]">Status note: </span>
                {project.note}
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="atelier-grid-frame border border-[#161614]/14 bg-white p-6">
                <h2 className="font-mono text-[11px] text-[#66645e]">
                  Technical details
                </h2>
                <ul className="mt-4 divide-y divide-[#161614]/10 text-[14px] text-[#161614]">
                  {project.stack.map((tech) => (
                    <li key={tech} className="py-2.5">
                      {tech}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-[#161614]/10 pt-3 font-mono text-[10.5px] text-[#66645e]">
                  Maturity: {project.statusDetail}
                </p>
              </div>
            </aside>
          </div>

          <div className="border-t border-[#161614]/12 pt-8">
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex flex-wrap items-baseline justify-between gap-4"
            >
              <span className="font-mono text-[11px] text-[#66645e]">
                Next dossier · № {nextProject.index}
              </span>
              <span className="inline-flex items-center gap-2 text-[20px] font-medium text-[#161614] group-hover:text-[#182d26]">
                {nextProject.title}
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </CurrencyProvider>
  );
}
