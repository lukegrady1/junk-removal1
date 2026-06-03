import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-green border-t-4 border-dark overflow-hidden">
      {/* Halftone overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #1f2937 1px, transparent 1px)",
          backgroundSize: "8px 8px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand */}
          <div>
            <h3 className="font-headline text-xl font-bold text-dark mb-3">
              Trash Pandas
            </h3>
            <p className="font-body text-sm text-dark leading-relaxed">
              Cleaning up Austin, one garage at a time. The friendliest junk
              removal in Central Texas.
            </p>
          </div>

          {/* Col 2: Locations */}
          <div>
            <h4 className="font-headline text-lg font-bold text-dark mb-3">
              Where We Work
            </h4>
            <ul className="space-y-1.5">
              {siteConfig.footerLocations.map((loc) => (
                <li
                  key={loc}
                  className="flex items-center gap-1.5 font-body text-sm text-dark"
                >
                  <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
                  {loc}
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div>
            <h4 className="font-headline text-lg font-bold text-dark mb-3">
              Quick Links
            </h4>
            <ul className="space-y-1.5">
              {siteConfig.footerCompany.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-sm text-dark hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h4 className="font-headline text-lg font-bold text-dark mb-3">
              Contact
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-1.5 font-body text-sm text-dark hover:underline"
                >
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-1.5 font-body text-sm text-dark hover:underline"
                >
                  <Mail className="h-4 w-4 flex-shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t-2 border-dark/20 py-4">
        <p className="text-center font-body text-xs text-dark">
          &copy; {year} {siteConfig.businessName}. {siteConfig.insurance}.
        </p>
      </div>
    </footer>
  );
}
