import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import CTABanner from "@/components/CTABanner";
import { getBlogPost, listBlogSlugs } from "@/lib/content";

interface Params {
  params: { slug: string };
}

export async function generateStaticParams() {
  return listBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = await getBlogPost(params.slug);
  return {
    title: post?.meta.title ?? "Post",
    description: post?.meta.excerpt,
  };
}

export default async function BlogPost({ params }: Params) {
  const post = await getBlogPost(params.slug);
  if (!post) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-slate-900 pb-16 pt-32 text-white sm:pt-40">
        <div className="absolute inset-0 bg-topo-pattern opacity-30" />
        <Container className="relative">
          <Link
            href="/blog"
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to blog
          </Link>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-amber">
            {post.meta.date || "Draft"}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            {post.meta.title}
          </h1>
          {post.meta.excerpt && (
            <p className="mt-6 max-w-2xl text-lg text-white/70">
              {post.meta.excerpt}
            </p>
          )}
        </Container>
      </section>

      <Section>
        <article
          className="prose prose-slate mx-auto max-w-3xl prose-headings:font-display prose-a:text-brand-green"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </Section>

      <CTABanner />
    </>
  );
}
