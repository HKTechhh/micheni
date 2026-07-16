"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import CTABanner from "@/components/CTABanner";
import { faqs } from "@/lib/faqs";
import { cn } from "@/lib/utils";

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <section className="relative overflow-hidden bg-slate-900 pb-16 pt-32 text-white sm:pt-40">
        <div className="absolute inset-0 bg-topo-pattern opacity-30" />
        <Container className="relative">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-brand-amber">
            FAQ
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Frequently asked questions
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70">
            Common questions from clients. Don&apos;t see yours? Send a message.
          </p>
        </Container>
      </section>

      <Section>
        <div className="mx-auto max-w-3xl divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-medium text-slate-900 sm:text-lg">
                    {f.q}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-brand-green transition",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-slate-600">{f.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      <CTABanner />
    </>
  );
}
