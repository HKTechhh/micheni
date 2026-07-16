import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import CTABanner from "@/components/CTABanner";
import { listBlogPosts } from "@/lib/content";

export const metadata: Metadata = { title: "Blog" };

export default async function BlogIndex() {
  const posts = await listBlogPosts();

  return (
    <>
      <section className="relative overflow-hidden bg-slate-900 pb-16 pt-32 text-white sm:pt-40">
        <div className="absolute inset-0 bg-topo-pattern opacity-30" />
        <Container className="relative">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-brand-amber">
            Blog
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Notes on land, mapping, and GIS
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70">
            Practical articles for anyone buying, subdividing, or working on land in Kenya.
          </p>
        </Container>
      </section>

      <Section>
        {posts.length === 0 ? (
          <p className="text-slate-600">No posts published yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-brand-green/40 hover:shadow-lg hover:shadow-brand-green/5"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  {p.date || "Draft"}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold group-hover:text-brand-green">
                  {p.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {p.excerpt}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.slice(0, 2).map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-brand-green/5 px-2 py-0.5 text-[10px] font-medium text-brand-green"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-green">
                    Read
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
