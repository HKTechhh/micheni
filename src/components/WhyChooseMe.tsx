"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Section from "@/components/ui/Section";
import { whyChooseMe } from "@/lib/skills";

export default function WhyChooseMe() {
  return (
    <Section
      eyebrow="Why work with me"
      title="What clients get, every job"
      intro="Six commitments that show up in every deliverable — from a boundary re-check to a nationwide GIS map."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {whyChooseMe.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="rounded-2xl border border-slate-200 bg-white p-6"
          >
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-brand-green/10 text-brand-green">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {item.body}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
