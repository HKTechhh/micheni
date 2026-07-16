"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Section from "@/components/ui/Section";
import { testimonials } from "@/lib/testimonials";

export default function Testimonials() {
  return (
    <Section
      eyebrow="Testimonials"
      title="What clients say"
      className="bg-brand-green/[0.03]"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.author}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="relative rounded-2xl border border-slate-200 bg-white p-7"
          >
            <Quote className="mb-4 h-6 w-6 text-brand-green/40" />
            <blockquote className="text-base leading-relaxed text-slate-800">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 border-t border-slate-100 pt-4">
              <p className="font-semibold text-slate-900">{t.author}</p>
              <p className="mt-0.5 font-mono text-xs uppercase tracking-[0.15em] text-slate-500">
                {t.role} · {t.location}
              </p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}
