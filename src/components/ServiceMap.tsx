"use client";

import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import Section from "@/components/ui/Section";
import { counties } from "@/lib/counties";

export default function ServiceMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: {
        version: 8,
        sources: {
          osm: {
            type: "raster",
            tiles: [
              "https://a.tile.openstreetmap.org/{z}/{x}/{y}.png",
              "https://b.tile.openstreetmap.org/{z}/{x}/{y}.png",
              "https://c.tile.openstreetmap.org/{z}/{x}/{y}.png",
            ],
            tileSize: 256,
            attribution: "© OpenStreetMap contributors",
          },
        },
        layers: [
          {
            id: "osm-layer",
            type: "raster",
            source: "osm",
          },
        ],
      },
      center: [37.9062, 0.0236], // Kenya centre
      zoom: 5.4,
      attributionControl: true,
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");

    counties.forEach((c) => {
      const el = document.createElement("div");
      el.className =
        "flex items-center justify-center rounded-full border-2 border-white bg-brand-green shadow-lg shadow-brand-green/40 transition hover:scale-110 cursor-pointer";
      el.style.width = "16px";
      el.style.height = "16px";
      el.title = `${c.name} — ${c.project ?? "Project"}`;

      const popup = new maplibregl.Popup({
        offset: 14,
        closeButton: false,
        className: "micheni-popup",
      }).setHTML(
        `<div style="font-family: 'Space Grotesk', sans-serif; padding: 4px 2px;">
          <div style="font-size:10px;letter-spacing:0.15em;color:#047857;text-transform:uppercase;font-family:'JetBrains Mono',monospace;">${c.name}</div>
          <div style="font-size:14px;color:#0f172a;margin-top:2px;font-weight:500;">${c.project ?? "Project"}</div>
        </div>`,
      );

      new maplibregl.Marker({ element: el })
        .setLngLat([c.lng, c.lat])
        .setPopup(popup)
        .addTo(map);

      el.addEventListener("click", () => setActive(c.name));
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <Section
      id="coverage"
      eyebrow="Coverage"
      title="Projects across Kenya"
      intro="Click a green pin to see a sample project from that county. Serving nationwide on request."
      className="bg-white"
    >
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
        <div ref={containerRef} className="h-[520px] w-full" />
        <div className="pointer-events-none absolute left-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.15em] text-slate-700 backdrop-blur">
          Live map · {counties.length} pinned locations
        </div>
        {active && (
          <div className="pointer-events-none absolute bottom-4 right-4 z-10 rounded-lg bg-slate-900 px-4 py-2 text-sm text-white shadow-lg">
            Selected: <span className="font-mono">{active}</span>
          </div>
        )}
      </div>
    </Section>
  );
}
