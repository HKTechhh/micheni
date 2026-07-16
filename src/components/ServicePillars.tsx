"use client";

import { motion } from "framer-motion";
import { ArrowRight, Ruler, Map, Plane, Compass } from "lucide-react";
import Link from "next/link";
import Section from "@/components/ui/Section";
import { servicePillars, services } from "@/lib/services";

const iconFor = {
  Surveying: Ruler,
  GIS: Map,
  Mapping: Plane,
  Consulting: Compass,
} as const;

export default function ServicePillars() {
  return (
    <Section
      eyebrow="What I offer"
      title="Four pillars, fourteen services"
      intro="Every project draws on a stack of certified surveying, modern GIS, and clean design deliverables — tailored to what you need."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {servicePillars.map((pillar, i) => {
          const Icon = iconFor[pillar.category];
          const count = services.filter((s) => s.category === pillar.category).length;
          return (
            <motion.div
              key={pillar.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-brand-green/40 hover:shadow-lg hover:shadow-brand-green/5"
            >
              <div className="absolute inset-0 bg-topo-pattern opacity-0 transition group-hover:opacity-100" />
              <div className="relative">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  {count} service{count === 1 ? "" : "s"}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{pillar.blurb}</p>
                <Link
                  href={`/services#${pillar.category.toLowerCase()}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-green"
                >
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
