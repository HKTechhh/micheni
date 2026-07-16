import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Section from "@/components/ui/Section";
import { listPortfolioItems } from "@/lib/content";

export default async function PortfolioTeaser() {
  const items = (await listPortfolioItems()).slice(0, 3);
  if (items.length === 0) return null;

  return (
    <Section
      id="portfolio-teaser"
      eyebrow="Selected work"
      title="Recent case studies"
      intro="A snapshot of projects delivered end-to-end — from field data to deliverable."
      className="bg-slate-50"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((it) => (
          <Link
            key={it.slug}
            href={`/portfolio/${it.slug}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-brand-green/20 via-brand-blue/20 to-brand-amber/20">
              <div className="absolute inset-0 flex items-center justify-center font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
                {/* TODO(victor): case-study cover image */}
                Cover — {it.county}
              </div>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-brand-green">
                <span>{it.service}</span>
                <span className="opacity-40">·</span>
                <span>{it.county}</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold group-hover:text-brand-green">
                {it.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{it.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-green">
                Read case study
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
