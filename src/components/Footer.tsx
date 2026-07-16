import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MessageCircle, MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import { site } from "@/lib/site-config";
import { formatCoords, waLink } from "@/lib/utils";

const columns = [
  {
    title: "Services",
    links: [
      { href: "/services", label: "All services" },
      { href: "/services#surveying", label: "Land surveys" },
      { href: "/services#gis", label: "GIS mapping" },
      { href: "/services#mapping", label: "Drone mapping" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Victor" },
      { href: "/portfolio", label: "Portfolio" },
      { href: "/blog", label: "Blog" },
      { href: "/faq", label: "FAQ" },
    ],
  },
];

export default function Footer() {
  const waMessage = `Hi Victor, I'd like to enquire about your services.`;
  return (
    <footer className="mt-24 border-t border-slate-200 bg-white">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" aria-label={`${site.name} — home`} className="inline-block">
              <Image
                src="/logo-full.png"
                alt={`${site.name} logo`}
                width={573}
                height={480}
                className="h-24 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600">
              {site.intro}
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 hover:border-brand-green hover:text-brand-green"
              >
                <Phone className="h-4 w-4" /> {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 hover:border-brand-green hover:text-brand-green"
              >
                <Mail className="h-4 w-4" /> {site.email}
              </a>
              <a
                href={waLink(site.whatsapp, waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 hover:border-brand-green hover:text-brand-green"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 rounded-md bg-slate-900 px-3 py-1.5 font-mono text-xs text-white">
              <MapPin className="h-3.5 w-3.5 text-brand-amber" />
              <span className="opacity-70">HQ</span>
              <span className="opacity-60">·</span>
              <span>{formatCoords(site.hqCoords.lat, site.hqCoords.lng)}</span>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
                {col.title}
              </h4>
              <ul className="space-y-2 text-sm text-slate-700">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="hover:text-brand-green"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-[0.15em]">
            Serving {site.serviceArea}
          </p>
        </div>
      </Container>
    </footer>
  );
}
