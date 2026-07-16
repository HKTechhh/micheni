import { cn } from "@/lib/utils";
import { formatCoords } from "@/lib/utils";
import { MapPin } from "lucide-react";

export default function CoordinateBadge({
  lat,
  lng,
  label = "Base",
  className,
}: {
  lat: number;
  lng: number;
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-xs text-white backdrop-blur-md",
        className,
      )}
    >
      <MapPin className="h-3.5 w-3.5 text-brand-amber" />
      <span className="uppercase tracking-[0.15em] opacity-70">{label}</span>
      <span className="opacity-60">·</span>
      <span>{formatCoords(lat, lng)}</span>
    </div>
  );
}
