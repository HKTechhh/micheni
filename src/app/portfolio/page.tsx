import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import CTABanner from "@/components/CTABanner";
import { listPortfolioItems } from "@/lib/content";

export const metadata: Metadata = { title: "Portfolio" };

export default async function PortfolioPage() {
  const items = await listPortfolioItems();

  return (
    <>
      <section className="relative overflow-hidden bg-slate-900 pb-16 pt-32 text-white sm:pt-40">
        <div className="absolute inset-0 bg-topo-pattern opacity-30" />
        <Container className="relative">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-brand-amber">
            Portfolio
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Selected case studies
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70">
            Real projects across surveying, GIS, mapping, and design — with the problem, the approach, and the outcome for each.
          </p>
        </Container>
      </section>

      <Section>
        {items.length === 0 ? (
          <p className="text-slate-600">No case studies published yet.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {items.map((it) => (
              <Link
                key={it.slug}
                href={`/portfolio/${it.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div className="relative aspect-[16/9] bg-gradient-to-br from-brand-green/20 via-brand-blue/20 to-brand-amber/20">
                  <div className="absolute inset-0 flex items-center justify-center font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
                    {/* TODO(victor): case-study cover image */}
                    Cover — {it.county}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-brand-green">
                    <span>{it.service}</span>
                    <span className="opacity-40">·</span>
                    <span>{it.county}</span>
                    <span className="opacity-40">·</span>
                    <span>{it.client}</span>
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
        )}
      </Section>

      <CTABanner />
    </>
  );
}
