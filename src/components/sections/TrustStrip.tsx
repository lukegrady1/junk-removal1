import { Star, MapPin, Shield, Clock, Recycle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const items = [
  { icon: Star, label: "4.9 STARS" },
  { icon: MapPin, label: `Serving Austin since ${siteConfig.servingSince}` },
  { icon: Shield, label: "Licensed and insured" },
  { icon: Clock, label: "Same-day pickups" },
  { icon: Recycle, label: "We donate and recycle" },
];

export function TrustStrip() {
  return (
    <div className="bg-dark text-cream py-4 overflow-x-auto">
      <div className="mx-auto flex items-center justify-start md:justify-center gap-8 px-5 md:px-16 min-w-max">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-2 text-sm font-bold whitespace-nowrap"
          >
            <item.icon className="w-5 h-5 text-green shrink-0" />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
