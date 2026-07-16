"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import { skills } from "@/lib/skills";
import { cn } from "@/lib/utils";

const catStyles: Record<string, string> = {
  GIS: "bg-brand-green/10 text-brand-green",
  CAD: "bg-brand-blue/10 text-brand-blue",
  Field: "bg-brand-amber/15 text-brand-amberDark",
  Imagery: "bg-slate-900/10 text-slate-900",
};

export default function SkillsGrid() {
  return (
    <Section
      id="skills"
      eyebrow="Tools & software"
      title="The stack behind the work"
      intro="Every service is delivered with modern, industry-standard tools — combined with fieldwork that grounds every dataset in reality."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-lg hover:shadow-brand-blue/5"
          >
            <div className="flex items-start justify-between">
              <h3 className="font-display text-lg font-semibold">{s.name}</h3>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em]",
                  catStyles[s.category],
                )}
              >
                {s.category}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {s.caption}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
