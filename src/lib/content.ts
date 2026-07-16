import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";

const CONTENT_DIR = path.join(process.cwd(), "src", "content");

export type ContentType = "blog" | "portfolio";

export interface BlogMeta {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
}

export interface PortfolioMeta {
  slug: string;
  title: string;
  client: string;
  service: string;
  county: string;
  cover: string;
  summary: string;
}

export interface ContentDoc<M> {
  meta: M;
  html: string;
}

function readAll(type: ContentType): string[] {
  const dir = path.join(CONTENT_DIR, type);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

async function toHtml(md: string): Promise<string> {
  const file = await remark().use(remarkHtml).process(md);
  return String(file);
}

export function listBlogSlugs(): string[] {
  return readAll("blog");
}

export function listPortfolioSlugs(): string[] {
  return readAll("portfolio");
}

export async function getBlogPost(slug: string): Promise<ContentDoc<BlogMeta> | null> {
  const file = path.join(CONTENT_DIR, "blog", `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return {
    meta: {
      slug,
      title: data.title ?? slug,
      date: data.date ?? "",
      excerpt: data.excerpt ?? "",
      tags: data.tags ?? [],
    },
    html: await toHtml(content),
  };
}

export async function getPortfolioItem(slug: string): Promise<ContentDoc<PortfolioMeta> | null> {
  const file = path.join(CONTENT_DIR, "portfolio", `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return {
    meta: {
      slug,
      title: data.title ?? slug,
      client: data.client ?? "Confidential",
      service: data.service ?? "",
      county: data.county ?? "",
      cover: data.cover ?? "",
      summary: data.summary ?? "",
    },
    html: await toHtml(content),
  };
}

export async function listBlogPosts(): Promise<BlogMeta[]> {
  const slugs = listBlogSlugs();
  const posts = await Promise.all(slugs.map((s) => getBlogPost(s)));
  return posts
    .filter((p): p is ContentDoc<BlogMeta> => p !== null)
    .map((p) => p.meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function listPortfolioItems(): Promise<PortfolioMeta[]> {
  const slugs = listPortfolioSlugs();
  const items = await Promise.all(slugs.map((s) => getPortfolioItem(s)));
  return items
    .filter((p): p is ContentDoc<PortfolioMeta> => p !== null)
    .map((p) => p.meta);
}
