import { ArrowRight, MessageCircle } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { site } from "@/lib/site-config";
import { waLink } from "@/lib/utils";

export default function CTABanner() {
  const message = `Hi Victor, I'd like a free consultation.`;
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-green via-brand-greenDark to-slate-900 px-8 py-14 shadow-2xl shadow-brand-green/20 sm:px-14 sm:py-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-amber/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-blue/20 blur-3xl" />
          <div className="relative grid gap-8 md:grid-cols-[2fr,1fr] md:items-center">
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-brand-amber">
                Free consultation
              </p>
              <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Need a professional survey?
                <br />
                Contact me today for a free consultation.
              </h2>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <LinkButton href="/contact" variant="amber" size="lg">
                {site.cta.primary} <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton
                href={waLink(site.whatsapp, message)}
                variant="secondary"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
                className="border-white/25 bg-white/10 text-white hover:border-white hover:text-white"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </LinkButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
