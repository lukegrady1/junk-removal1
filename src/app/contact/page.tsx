import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/motion/FadeIn";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.businessName}. Request a free quote for junk removal in ${siteConfig.serviceArea}.`,
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <Section bg="cream" className="pt-32 md:pt-40 pb-0 md:pb-0">
        <Container className="text-center">
          <FadeIn>
            <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl text-dark mb-4">
              Let&rsquo;s Get Messy (Then Clean It Up)
            </h1>
            <p className="font-body text-lg md:text-xl text-dark/80 max-w-2xl mx-auto">
              Ready to reclaim your space? Drop us a line and Rocky&rsquo;s crew
              will be there with the truck before you can say &ldquo;dumpster
              dive.&rdquo;
            </p>
          </FadeIn>
        </Container>
      </Section>

      {/* Two-column layout */}
      <Section bg="cream">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
            {/* Left column — Form */}
            <FadeIn direction="left" className="lg:col-span-3">
              <div className="bg-white border-comic rounded-[var(--radius-comic)] shadow-comic p-6 md:p-8">
                <ContactForm />
              </div>
            </FadeIn>

            {/* Right column — Info */}
            <FadeIn direction="right" delay={0.15} className="lg:col-span-2 flex flex-col gap-8">
              {/* Rocky Speech Bubble */}
              <div className="flex items-end gap-4">
                {/* Speech bubble */}
                <div className="relative bg-white border-comic rounded-[var(--radius-comic)] p-4 flex-1">
                  <p className="font-body font-bold text-dark text-sm">
                    Fill this out and I&rsquo;ll personally check the schedule!
                  </p>
                  {/* Tail pointing right toward Rocky */}
                  <div
                    className="absolute -right-3 bottom-4 w-0 h-0"
                    style={{
                      borderTop: "8px solid transparent",
                      borderBottom: "8px solid transparent",
                      borderLeft: "12px solid #1f2937",
                    }}
                  />
                  <div
                    className="absolute -right-[9px] bottom-[17px] w-0 h-0"
                    style={{
                      borderTop: "6px solid transparent",
                      borderBottom: "6px solid transparent",
                      borderLeft: "10px solid white",
                    }}
                  />
                </div>
                {/* Rocky image */}
                <div className="relative w-28 h-36 flex-shrink-0">
                  <Image
                    src="/images/contact/rocky-pointing.webp"
                    alt="Rocky Raccoon Mascot pointing at form"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Info Card */}
              <Card className="bg-cream">
                <h3 className="font-headline text-xl text-dark mb-4">
                  The Panda HQ
                </h3>
                <ul className="flex flex-col gap-3 font-body text-dark">
                  <li className="flex items-start gap-3">
                    <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <a
                      href={siteConfig.phoneHref}
                      className="hover:text-green transition-colors"
                    >
                      {siteConfig.phone}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="hover:text-green transition-colors"
                    >
                      {siteConfig.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <span>{siteConfig.address.full}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <span>{siteConfig.hours.weekday}</span>
                  </li>
                </ul>
              </Card>

              {/* Map Block */}
              <div>
                <div className="relative w-full aspect-[4/3] border-comic rounded-[var(--radius-comic)] overflow-hidden">
                  <Image
                    src="/images/contact/austin-map.webp"
                    alt="Austin service area map"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="font-body text-sm text-dark/70 mt-2 text-center">
                  Service Area: {siteConfig.serviceArea}
                </p>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>
    </>
  );
}
