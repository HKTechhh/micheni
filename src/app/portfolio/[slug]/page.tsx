import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import CTABanner from "@/components/CTABanner";
import { getPortfolioItem, listPortfolioSlugs } from "@/lib/content";

interface Params {
  params: { slug: string };
}

export async function generateStaticParams() {
  return listPortfolioSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const item = await getPortfolioItem(params.slug);
  return { title: item?.meta.title ?? "Case study" };
}

export default async function PortfolioDetail({ params }: Params) {
  const item = await getPortfolioItem(params.slug);
  if (!item) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-slate-900 pb-16 pt-32 text-white sm:pt-40">
        <div className="absolute inset-0 bg-topo-pattern opacity-30" />
        <Container className="relative">
          <Link
            href="/portfolio"
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to portfolio
          </Link>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-brand-amber">
            <span>{item.meta.service}</span>
            <span className="opacity-40">·</span>
            <span>{item.meta.county}</span>
            <span className="opacity-40">·</span>
            <span>{item.meta.client}</span>
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            {item.meta.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70">
            {item.meta.summary}
          </p>
        </Container>
      </section>

      <Section>
        <article
          className="prose prose-slate mx-auto max-w-3xl prose-headings:font-display prose-a:text-brand-green"
          dangerouslySetInnerHTML={{ __html: item.html }}
        />
      </Section>

      <CTABanner />
    </>
  );
}
