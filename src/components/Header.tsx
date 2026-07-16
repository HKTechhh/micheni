"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { site } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-white/85 backdrop-blur-lg shadow-sm"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} — home`}>
          {/* White tile keeps the navy in the mark legible over the dark hero */}
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1 shadow-sm ring-1 ring-black/5 sm:h-14 sm:w-14">
            <Image
              src="/logo-mark.png"
              alt=""
              width={314}
              height={256}
              priority
              className="h-full w-full object-contain"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                "font-display text-base font-semibold transition-colors",
                scrolled ? "text-brand-ink" : "text-white",
              )}
            >
              {site.name}
            </span>
            <span
              className={cn(
                "mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors",
                scrolled ? "text-slate-500" : "text-white/70",
              )}
            >
              Geospatial · Surveying
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm transition",
                scrolled
                  ? "text-slate-700 hover:text-brand-green"
                  : "text-white/80 hover:text-white",
              )}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <LinkButton href="/contact" variant="amber">
            {site.cta.primary}
          </LinkButton>
        </div>

        <button
          className={cn(
            "rounded-lg p-2 transition-colors lg:hidden",
            scrolled || open ? "text-brand-ink" : "text-white",
          )}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white lg:hidden">
          <div className="mx-auto max-w-7xl px-5 py-4">
            <nav className="flex flex-col gap-1">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-base text-slate-700 hover:bg-brand-green/5 hover:text-brand-green"
                >
                  {n.label}
                </Link>
              ))}
              <LinkButton href="/contact" variant="amber" className="mt-3">
                {site.cta.primary}
              </LinkButton>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
