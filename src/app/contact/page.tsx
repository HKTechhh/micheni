import type { Metadata } from "next";
import { Phone, Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site-config";
import { waLink } from "@/lib/utils";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const waMessage = `Hi Victor, I'd like to enquire about your services.`;

  return (
    <>
      <section className="relative overflow-hidden bg-slate-900 pb-16 pt-32 text-white sm:pt-40">
        <div className="absolute inset-0 bg-topo-pattern opacity-30" />
        <Container className="relative">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-brand-amber">
            Contact
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Let&apos;s talk about your project
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70">
            Send a message, ring, or WhatsApp — whichever works. Free consultation for every new enquiry.
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.2fr,1fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
            <h2 className="font-display text-2xl font-semibold">
              Send a message
            </h2>
            <p className="mt-2 text-slate-600">
              I reply within one working day.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <div className="space-y-4">
            <a
              href={waLink(site.whatsapp, waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#25D366]/40 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366]/10 text-[#25D366]">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  Fastest
                </p>
                <p className="font-display text-lg font-semibold">WhatsApp</p>
                <p className="text-sm text-slate-600">{site.phone}</p>
              </div>
            </a>

            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand-green/40 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  Call directly
                </p>
                <p className="font-display text-lg font-semibold">
                  {site.phone}
                </p>
                <p className="text-sm text-slate-600">Mon–Sat 8am – 6pm EAT</p>
              </div>
            </a>

            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand-blue/40 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  Email
                </p>
                <p className="font-display text-lg font-semibold">
                  {site.email}
                </p>
              </div>
            </a>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-900">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    Office
                  </p>
                  <p className="font-display text-lg font-semibold">
                    {site.officeLocation}
                  </p>
                  <p className="text-sm text-slate-600">
                    Serving {site.serviceArea}
                  </p>
                </div>
              </div>
              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                {/* Google Maps embed — replace src with your exact address query if you want a pin */}
                <iframe
                  title="Location map"
                  src={`https://www.google.com/maps?q=${site.hqCoords.lat},${site.hqCoords.lng}&z=11&output=embed`}
                  className="h-56 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-brand-amber/30 bg-brand-amber/10 p-5">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-brand-amberDark" />
                <p className="font-display text-sm font-semibold text-brand-amberDark">
                  Response time
                </p>
              </div>
              <p className="mt-2 text-sm text-slate-700">
                I aim to reply within a few hours during working days.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
