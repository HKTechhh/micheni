import type { Metadata } from "next";
import { GraduationCap, Target, Wrench, MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import CTABanner from "@/components/CTABanner";
import { site } from "@/lib/site-config";
import { skills } from "@/lib/skills";
import { formatCoords } from "@/lib/utils";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-slate-900 pb-16 pt-32 text-white sm:pt-40">
        <div className="absolute inset-0 bg-topo-pattern opacity-30" />
        <Container className="relative">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-brand-amber">
            About
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Land, mapped with precision. Data, made useful.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70">
            {site.intro}
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.3fr,1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-green">
              My story
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold">
              Who I am
            </h2>
            <div className="mt-6 space-y-4 text-slate-700">
              {/* TODO(victor): replace with your real bio */}
              <p>
                I&apos;m Victor Mwirigi, a Geospatial Information Science professional based in {site.officeLocation}. I help landowners, engineers, developers, and county governments turn land into decisions they can defend — with accurate surveys and clear GIS analysis.
              </p>
              <p>
                My work bridges the field and the office: rigorous data collection with GPS/GNSS equipment, followed by careful analysis in ArcGIS Pro, QGIS, and Civil 3D. The end product is always something a client can act on — a mutation plan, a suitability report, an alignment design, or a printable map.
              </p>
              <p>
                I care about doing the job right the first time, communicating clearly, and delivering when I say I will.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <GraduationCap className="mb-3 h-5 w-5 text-brand-green" />
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  Education
                </p>
                <p className="mt-1 font-display text-lg font-semibold">
                  BSc Geospatial Information Science
                </p>
                {/* TODO(victor): institution + year */}
                <p className="mt-1 text-sm text-slate-600">
                  Institution, Year
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <Target className="mb-3 h-5 w-5 text-brand-green" />
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  Mission
                </p>
                <p className="mt-1 font-display text-lg font-semibold">
                  Accurate data, honest work.
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Empower Kenyans to make confident land decisions.
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="sticky top-28 space-y-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-brand-green/30 via-brand-blue/20 to-brand-amber/20 p-8">
                <div className="aspect-square rounded-2xl bg-white/70 backdrop-blur">
                  <div className="flex h-full items-center justify-center font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
                    {/* TODO(victor): portrait photo */}
                    Portrait
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="mb-3 flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-brand-green" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    Based in
                  </p>
                </div>
                <p className="font-display text-lg font-semibold">
                  {site.officeLocation}
                </p>
                <p className="mt-1 font-mono text-xs text-slate-500">
                  {formatCoords(site.hqCoords.lat, site.hqCoords.lng)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        className="bg-slate-50"
        eyebrow="Toolbox"
        title="Software & equipment"
        intro="Every project draws on modern GIS, CAD, and field-survey tools."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <div
              key={s.name}
              className="rounded-2xl border border-slate-200 bg-white p-5"
            >
              <Wrench className="mb-3 h-4 w-4 text-brand-blue" />
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                {s.category}
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold">
                {s.name}
              </h3>
              <p className="mt-1 text-sm text-slate-600">{s.caption}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTABanner />
    </>
  );
}
