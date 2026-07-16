"use client";

import { motion } from "framer-motion";
import { Clock, Users, ArrowRight } from "lucide-react";
import type { Service } from "@/lib/services";
import { LinkButton } from "@/components/ui/Button";

export default function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  const Icon = service.icon;
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
      className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-brand-green/40 hover:shadow-lg hover:shadow-brand-green/5"
    >
      <div className="mb-4 flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
          <Icon className="h-5 w-5" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
          {service.category}
        </span>
      </div>

      <h3 className="font-display text-lg font-semibold group-hover:text-brand-green">
        {service.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        {service.short}
      </p>

      <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm">
        <p className="flex items-start gap-2 text-slate-700">
          <Users className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
          <span>{service.who}</span>
        </p>
        <p className="flex items-start gap-2 text-slate-700">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
          <span>Typical timeline: {service.timeline}</span>
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <LinkButton href="/contact" variant="ghost" size="md" className="px-0">
          Enquire <ArrowRight className="h-3.5 w-3.5" />
        </LinkButton>
      </div>
    </motion.article>
  );
}
