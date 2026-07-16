"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import CoordinateBadge from "@/components/ui/CoordinateBadge";
import { site } from "@/lib/site-config";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[92vh] items-center overflow-hidden bg-slate-900 text-white">
      {/* Gradient + subtle map imagery background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 20%, #047857 0%, transparent 50%), radial-gradient(circle at 70% 80%, #0284c7 0%, transparent 55%)",
          }}
        />
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.14]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id="grid"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M60 0H0V60"
                fill="none"
                stroke="white"
                strokeOpacity="0.35"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="1200" height="800" fill="url(#grid)" />
          <g stroke="white" strokeOpacity="0.3" fill="none" strokeWidth="0.8">
            <path d="M0 200 Q300 100 600 200 T1200 200" />
            <path d="M0 300 Q300 200 600 300 T1200 300" />
            <path d="M0 400 Q300 300 600 400 T1200 400" />
            <path d="M0 500 Q300 400 600 500 T1200 500" />
            <path d="M0 600 Q300 500 600 600 T1200 600" />
          </g>
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/50 to-slate-900/80" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-white/70 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-amber" />
            {site.role}
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.05] sm:text-6xl">
            {site.hero.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70 sm:text-xl">
            {site.hero.sub}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <LinkButton href="/contact" variant="amber" size="lg">
              {site.cta.primary} <ArrowRight className="h-4 w-4" />
            </LinkButton>
            <LinkButton href="/portfolio" variant="secondary" size="lg" className="border-white/20 bg-white/5 text-white hover:border-white hover:text-white">
              <PlayCircle className="h-4 w-4" /> {site.cta.secondary}
            </LinkButton>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6 text-sm text-white/60">
            <div>
              <p className="font-display text-2xl font-semibold text-white">14+</p>
              <p className="font-mono text-xs uppercase tracking-[0.15em]">
                Services offered
              </p>
            </div>
            <div className="h-8 w-px bg-white/15" />
            <div>
              <p className="font-display text-2xl font-semibold text-white">47</p>
              <p className="font-mono text-xs uppercase tracking-[0.15em]">
                Counties reachable
              </p>
            </div>
            <div className="h-8 w-px bg-white/15" />
            <div>
              <p className="font-display text-2xl font-semibold text-white">100%</p>
              <p className="font-mono text-xs uppercase tracking-[0.15em]">
                Certified equipment
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mt-16 flex items-center justify-between">
          <CoordinateBadge
            lat={site.hqCoords.lat}
            lng={site.hqCoords.lng}
            label="Base"
          />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">
            Scroll ↓
          </span>
        </div>
      </div>
    </section>
  );
}
