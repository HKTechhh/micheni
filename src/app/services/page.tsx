"use client";

import { useMemo, useState } from "react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import ServiceCard from "@/components/ServiceCard";
import CTABanner from "@/components/CTABanner";
import { services, serviceCategories, type ServiceCategory } from "@/lib/services";
import { cn } from "@/lib/utils";

export default function ServicesPage() {
  const [filter, setFilter] = useState<ServiceCategory | "All">("All");

  const filtered = useMemo(
    () =>
      filter === "All" ? services : services.filter((s) => s.category === filter),
    [filter],
  );

  return (
    <>
      <section className="relative overflow-hidden bg-slate-900 pb-16 pt-32 text-white sm:pt-40">
        <div className="absolute inset-0 bg-topo-pattern opacity-30" />
        <Container className="relative">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-brand-amber">
            Services
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Fourteen services, one professional standard.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70">
            From boundary surveys to remote-sensing analysis — every service delivered with certified equipment, transparent pricing, and clear timelines.
          </p>
        </Container>
      </section>

      <Section>
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setFilter("All")}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition",
              filter === "All"
                ? "border-brand-green bg-brand-green text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-brand-green",
            )}
          >
            All ({services.length})
          </button>
          {serviceCategories.map((c) => {
            const count = services.filter((s) => s.category === c).length;
            return (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition",
                  filter === c
                    ? "border-brand-green bg-brand-green text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-brand-green",
                )}
                id={c.toLowerCase()}
              >
                {c} ({count})
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </Section>

      <CTABanner />
    </>
  );
}
